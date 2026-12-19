import crypto from 'crypto';
import fs from 'fs';
import fsp from 'fs/promises';
import path from 'path';
import {
  buildTtsCanonicalHashInput,
  type GeminiTtsVoiceName,
  normalizeGeminiTtsVoice
} from './geminiTtsConfig.ts';

export interface TtsCacheHit {
  buffer: Buffer;
  mimeType: string;
  source: 'memory' | 'disk';
  fileName: string;
}

export interface TtsDiskCacheStats {
  memoryEntries: number;
  diskFiles: number;
  totalBytes: number;
}

export interface TtsFileCacheOptions {
  cacheDir: string;
  maxMemoryEntries?: number;
  maxDiskEntries?: number;
  maxDiskBytes?: number;
}

const SAFE_WAV_FILENAME_REGEX = /^[a-z0-9_-]{8,96}\.wav$/;

export function computeTtsAudioFileName(
  text: string,
  voice: GeminiTtsVoiceName
): string {
  const normalizedVoice = normalizeGeminiTtsVoice(voice);
  const canonical = buildTtsCanonicalHashInput(text, normalizedVoice);
  const digest = crypto.createHash('sha256').update(canonical, 'utf8').digest('hex');
  return `${normalizedVoice.toLowerCase()}_${digest.slice(0, 32)}.wav`;
}

/**
 * Persistent two-tier (RAM LRU + atomic disk .wav files) server cache for Gemini TTS.
 * Enforces strict filename validation and path confinement inside `cacheDir`.
 */
export function createTtsFileCache(options: TtsFileCacheOptions) {
  const resolvedBaseDir = path.resolve(options.cacheDir);
  const maxMemoryEntries = options.maxMemoryEntries ?? 120;
  const maxDiskEntries = options.maxDiskEntries ?? 2000;
  const maxDiskBytes = options.maxDiskBytes ?? 400 * 1024 * 1024; // 400 MB cap

  const memoryCache = new Map<string, { buffer: Buffer; mimeType: string }>();

  // Ensure persistent audio cache directory exists
  fs.mkdirSync(resolvedBaseDir, { recursive: true });

  function resolveSafeFilePath(fileName: string): string {
    if (!SAFE_WAV_FILENAME_REGEX.test(fileName)) {
      throw new Error('Invalid TTS audio cache filename');
    }
    const resolvedPath = path.resolve(resolvedBaseDir, fileName);
    if (!resolvedPath.startsWith(resolvedBaseDir + path.sep)) {
      throw new Error('Path traversal rejected in TTS audio cache');
    }
    return resolvedPath;
  }

  function rememberInMemory(fileName: string, buffer: Buffer, mimeType: string): void {
    if (memoryCache.has(fileName)) {
      memoryCache.delete(fileName);
    }
    memoryCache.set(fileName, { buffer, mimeType });
    if (memoryCache.size > maxMemoryEntries) {
      const oldestKey = memoryCache.keys().next().value;
      if (oldestKey) {
        memoryCache.delete(oldestKey);
      }
    }
  }

  async function pruneDiskCacheIfNeeded(): Promise<void> {
    try {
      const entries = await fsp.readdir(resolvedBaseDir);
      const wavFiles = entries.filter((name) => SAFE_WAV_FILENAME_REGEX.test(name));
      if (wavFiles.length === 0) return;

      const fileMetas = await Promise.all(
        wavFiles.map(async (name) => {
          const fullPath = resolveSafeFilePath(name);
          try {
            const st = await fsp.stat(fullPath);
            return { name, fullPath, size: st.size, mtimeMs: st.mtimeMs };
          } catch {
            return null;
          }
        })
      );

      const valid = fileMetas.filter(
        (m): m is { name: string; fullPath: string; size: number; mtimeMs: number } => m !== null
      );

      let totalBytes = valid.reduce((sum, f) => sum + f.size, 0);
      if (valid.length <= maxDiskEntries && totalBytes <= maxDiskBytes) {
        return;
      }

      // Evict least-recently-used files first
      valid.sort((a, b) => a.mtimeMs - b.mtimeMs);
      let remainingCount = valid.length;
      for (const file of valid) {
        if (remainingCount <= maxDiskEntries && totalBytes <= maxDiskBytes) break;
        try {
          await fsp.unlink(file.fullPath);
          memoryCache.delete(file.name);
          remainingCount -= 1;
          totalBytes -= file.size;
        } catch {
          // Ignore already removed files
        }
      }
    } catch {
      // Ignore non-critical background prune errors
    }
  }

  async function get(text: string, voice: GeminiTtsVoiceName): Promise<TtsCacheHit | null> {
    const fileName = computeTtsAudioFileName(text, voice);

    const memHit = memoryCache.get(fileName);
    if (memHit) {
      rememberInMemory(fileName, memHit.buffer, memHit.mimeType);
      return {
        buffer: memHit.buffer,
        mimeType: memHit.mimeType,
        source: 'memory',
        fileName
      };
    }

    const filePath = resolveSafeFilePath(fileName);
    try {
      const diskBuffer = await fsp.readFile(filePath);
      if (!diskBuffer || diskBuffer.length < 44) {
        return null;
      }
      rememberInMemory(fileName, diskBuffer, 'audio/wav');
      // Refresh mtime asynchronously for LRU accuracy
      const now = new Date();
      fsp.utimes(filePath, now, now).catch(() => {});
      return {
        buffer: diskBuffer,
        mimeType: 'audio/wav',
        source: 'disk',
        fileName
      };
    } catch {
      return null;
    }
  }

  async function has(text: string, voice: GeminiTtsVoiceName): Promise<boolean> {
    const fileName = computeTtsAudioFileName(text, voice);
    if (memoryCache.has(fileName)) return true;
    const filePath = resolveSafeFilePath(fileName);
    try {
      const st = await fsp.stat(filePath);
      return st.isFile() && st.size >= 44;
    } catch {
      return false;
    }
  }

  async function set(
    text: string,
    voice: GeminiTtsVoiceName,
    buffer: Buffer,
    mimeType = 'audio/wav'
  ): Promise<string> {
    const fileName = computeTtsAudioFileName(text, voice);
    rememberInMemory(fileName, buffer, mimeType);

    const finalPath = resolveSafeFilePath(fileName);
    const tempPath = `${finalPath}.${process.pid}.${Date.now()}.tmp`;

    try {
      await fsp.mkdir(resolvedBaseDir, { recursive: true });
      await fsp.writeFile(tempPath, buffer);
      await fsp.rename(tempPath, finalPath);
      void pruneDiskCacheIfNeeded();
    } catch (err) {
      // Clean up orphan temp file if atomic rename failed
      fsp.unlink(tempPath).catch(() => {});
      throw err;
    }

    return fileName;
  }

  async function getStats(): Promise<TtsDiskCacheStats> {
    try {
      const entries = await fsp.readdir(resolvedBaseDir);
      const wavFiles = entries.filter((name) => SAFE_WAV_FILENAME_REGEX.test(name));
      let totalBytes = 0;
      await Promise.all(
        wavFiles.map(async (name) => {
          try {
            const st = await fsp.stat(resolveSafeFilePath(name));
            if (st.isFile()) totalBytes += st.size;
          } catch {
            // Ignore transient file states
          }
        })
      );
      return {
        memoryEntries: memoryCache.size,
        diskFiles: wavFiles.length,
        totalBytes
      };
    } catch {
      return {
        memoryEntries: memoryCache.size,
        diskFiles: 0,
        totalBytes: 0
      };
    }
  }

  return {
    cacheDir: resolvedBaseDir,
    get,
    has,
    set,
    getStats
  };
}
