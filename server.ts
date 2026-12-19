import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  buildTtsCacheKey,
  GEMINI_TTS_MODEL,
  GEMINI_TTS_STYLE_PROMPT,
  type GeminiTtsVoiceName,
  normalizeGeminiTtsVoice,
  sanitizeTtsInputText
} from './src/utils/geminiTtsConfig.ts';
import { createTtsFileCache } from './src/utils/ttsFileCache.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type TtsCacheStatus = 'MEMORY-HIT' | 'DISK-HIT' | 'MISS';

interface TtsSynthesisResult {
  buffer: Buffer;
  mimeType: string;
  cacheStatus: TtsCacheStatus;
}

const ttsFileCache = createTtsFileCache({
  cacheDir: path.join(__dirname, 'data', 'tts-cache'),
  maxMemoryEntries: 150,
  maxDiskEntries: 2000,
  maxDiskBytes: 400 * 1024 * 1024
});

// Deduplicate concurrent synthesis requests for identical (model + voice + text)
const inFlightSynthesis = new Map<string, Promise<TtsSynthesisResult>>();

// Short cooldown after upstream 429 so prefetches never hammer a rate-limited quota;
// already-saved .wav files on disk/RAM continue serving with zero delay!
let rateLimitUntilMs = 0;

let cachedGeminiClient: GoogleGenAI | null = null;
let cachedApiKey: string | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  if (!cachedGeminiClient || cachedApiKey !== apiKey) {
    cachedApiKey = apiKey;
    cachedGeminiClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return cachedGeminiClient;
}

function classifyGeminiTtsError(err: unknown): {
  status: number;
  message: string;
  retryable: boolean;
  isRateLimit?: boolean;
} {
  const rawMessage = err instanceof Error ? err.message : String(err ?? '');
  const upper = rawMessage.toUpperCase();
  const statusMatch = rawMessage.match(/\b(400|401|403|404|429|500|502|503|504)\b/);
  const statusCode = statusMatch ? Number(statusMatch[1]) : 0;

  if (
    statusCode === 403 ||
    statusCode === 401 ||
    upper.includes('PERMISSION_DENIED') ||
    upper.includes('API_KEY_INVALID') ||
    upper.includes('API KEY NOT VALID')
  ) {
    return {
      status: 403,
      message:
        'Gemini API anahtarı geçersiz veya yetkisiz. Lütfen Settings > Secrets panelinden kontrol edin.',
      retryable: false
    };
  }

  if (statusCode === 429 || upper.includes('RESOURCE_EXHAUSTED') || upper.includes('QUOTA')) {
    return {
      status: 429,
      message:
        'Gemini 3.8 TTS anlık kullanım limiti doldu. Daha önce kaydedilmiş ses dosyaları çalmaya devam eder; yeni metin için kısa süre sonra tekrar deneyin veya Cihaz Sesine geçin.',
      retryable: false,
      isRateLimit: true
    };
  }

  if (statusCode === 404 || upper.includes('NOT_FOUND')) {
    return {
      status: 502,
      message: 'Gemini 3.8 Flash Lite TTS modeline şu anda erişilemiyor.',
      retryable: false
    };
  }

  if (statusCode === 400) {
    return {
      status: 400,
      message: 'Seslendirme isteği geçersiz parametre içeriyor.',
      retryable: false
    };
  }

  return {
    status: 502,
    message:
      'Gemini 3.8 TTS ses üretimi sırasında geçici bir bağlantı hatası oluştu. Tekrar deneyin.',
    retryable: true
  };
}

async function synthesizeGeminiSpeech(
  text: string,
  voice: GeminiTtsVoiceName,
  cacheOnly = false
): Promise<TtsSynthesisResult> {
  // 1. Always check persistent RAM + Disk WAV cache first (works even during rate-limit cooldown!)
  const cached = await ttsFileCache.get(text, voice);
  if (cached) {
    return {
      buffer: cached.buffer,
      mimeType: cached.mimeType,
      cacheStatus: cached.source === 'memory' ? 'MEMORY-HIT' : 'DISK-HIT'
    };
  }

  if (cacheOnly) {
    const missErr = new Error('TTS_CACHE_MISS');
    (missErr as Error & { httpStatus?: number }).httpStatus = 404;
    throw missErr;
  }

  const dedupeKey = buildTtsCacheKey(text, voice);
  const existingFlight = inFlightSynthesis.get(dedupeKey);
  if (existingFlight) {
    return existingFlight;
  }

  // Respect brief rate-limit cooldown for brand-new uncached synthesis
  const now = Date.now();
  if (rateLimitUntilMs > now) {
    const waitSeconds = Math.max(1, Math.ceil((rateLimitUntilMs - now) / 1000));
    const cooldownErr = new Error(`TTS_RATE_LIMIT_COOLDOWN:${waitSeconds}`);
    (cooldownErr as Error & { httpStatus?: number; retryAfterSeconds?: number }).httpStatus = 429;
    (cooldownErr as Error & { retryAfterSeconds?: number }).retryAfterSeconds = waitSeconds;
    throw cooldownErr;
  }

  const ai = getGeminiClient();
  if (!ai) {
    const missingErr = new Error('GEMINI_API_KEY_MISSING');
    (missingErr as Error & { httpStatus?: number }).httpStatus = 503;
    throw missingErr;
  }

  const synthesisPromise = (async (): Promise<TtsSynthesisResult> => {
    const attemptSynthesis = async () => {
      const response = await ai.models.generateContent({
        model: GEMINI_TTS_MODEL,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text,
                speechMetadata: {
                  style: GEMINI_TTS_STYLE_PROMPT
                }
              }
            ]
          }
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: voice
              }
            }
          }
        }
      });

      const parts = response.candidates?.[0]?.content?.parts ?? [];
      const audioPart = parts.find((part) => Boolean(part.inlineData?.data));
      const base64Audio = audioPart?.inlineData?.data;

      if (!base64Audio) {
        throw new Error('Gemini 3.8 TTS did not return audio data');
      }

      // Unary Gemini 3.8 TTS returns a complete WAV file (RIFF header, 24kHz mono 16-bit).
      const buffer = Buffer.from(base64Audio, 'base64');
      const mimeType = audioPart?.inlineData?.mimeType || 'audio/wav';
      return { buffer, mimeType };
    };

    let lastError: unknown;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const result = await attemptSynthesis();
        // Persist WAV file atomically to disk + RAM so future listens never hit the API again
        try {
          await ttsFileCache.set(text, voice, result.buffer, result.mimeType);
        } catch (diskErr) {
          console.warn('TTS disk cache write skipped:', diskErr);
        }
        return { ...result, cacheStatus: 'MISS' };
      } catch (err) {
        lastError = err;
        const classified = classifyGeminiTtsError(err);
        if (classified.isRateLimit) {
          rateLimitUntilMs = Date.now() + 20_000;
          throw err;
        }
        if (!classified.retryable || attempt === 1) {
          throw err;
        }
        await new Promise((resolve) => setTimeout(resolve, 350));
      }
    }

    throw lastError;
  })();

  inFlightSynthesis.set(dedupeKey, synthesisPromise);
  try {
    return await synthesisPromise;
  } finally {
    inFlightSynthesis.delete(dedupeKey);
  }
}

async function handleTtsRequest(
  rawText: unknown,
  rawVoice: unknown,
  cacheOnly: boolean,
  res: express.Response
): Promise<void> {
  const text = sanitizeTtsInputText(rawText);
  if (!text) {
    res.status(400).json({ error: 'Seslendirilecek metin boş olamaz.' });
    return;
  }

  const voice = normalizeGeminiTtsVoice(rawVoice);

  try {
    const { buffer, mimeType, cacheStatus } = await synthesizeGeminiSpeech(
      text,
      voice,
      cacheOnly
    );
    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Length', String(buffer.length));
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('X-TTS-Model', GEMINI_TTS_MODEL);
    res.setHeader('X-TTS-Voice', voice);
    res.setHeader('X-TTS-Cache', cacheStatus);
    res.send(buffer);
  } catch (err) {
    if (err instanceof Error && err.message === 'TTS_CACHE_MISS') {
      res.status(404).json({ error: 'Bu cümle için kayıtlı ses dosyası bulunamadı.' });
      return;
    }

    if (err instanceof Error && err.message.startsWith('TTS_RATE_LIMIT_COOLDOWN:')) {
      const waitSeconds =
        (err as Error & { retryAfterSeconds?: number }).retryAfterSeconds ?? 15;
      res.setHeader('Retry-After', String(waitSeconds));
      res.status(429).json({
        error: `Gemini 3.8 TTS anlık limiti nedeniyle yeni ses üretimi ${waitSeconds} sn bekletiliyor. Kaydedilmiş sesler normal çalmaya devam eder.`
      });
      return;
    }

    if (err instanceof Error && err.message === 'GEMINI_API_KEY_MISSING') {
      res.status(503).json({
        error:
          'Gemini API anahtarı yapılandırılmamış. Lütfen Settings > Secrets panelinden kontrol edin.'
      });
      return;
    }

    console.error('Gemini 3.8 TTS error:', err);
    const classified = classifyGeminiTtsError(err);
    if (classified.status === 429) {
      res.setHeader('Retry-After', '20');
    }
    res.status(classified.status).json({ error: classified.message });
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '128kb' }));

  // Server-side Turkish Text-to-Speech powered by Gemini 3.8 Flash Lite TTS + persistent disk .wav cache
  app.post('/api/tts', async (req, res) => {
    const cacheOnly = Boolean(req.body?.cacheOnly === true);
    await handleTtsRequest(req.body?.text, req.body?.voice, cacheOnly, res);
  });

  app.get('/api/tts', async (req, res) => {
    const cacheOnly = req.query.cacheOnly === '1' || req.query.cacheOnly === 'true';
    await handleTtsRequest(req.query.q, req.query.voice, cacheOnly, res);
  });

  // Check which text segments already have saved .wav files on disk (0 Gemini API calls)
  app.post('/api/tts/check', async (req, res) => {
    const rawTexts = Array.isArray(req.body?.texts) ? req.body.texts.slice(0, 80) : [];
    const voice = normalizeGeminiTtsVoice(req.body?.voice);

    const cachedIndices: number[] = [];
    await Promise.all(
      rawTexts.map(async (item: unknown, idx: number) => {
        const clean = sanitizeTtsInputText(item);
        if (!clean) return;
        const exists = await ttsFileCache.has(clean, voice);
        if (exists) cachedIndices.push(idx);
      })
    );
    cachedIndices.sort((a, b) => a - b);

    res.json({ voice, cachedIndices });
  });

  // Aggregate cache statistics (no raw text or internal paths exposed)
  app.get('/api/tts/cache-stats', async (_req, res) => {
    const stats = await ttsFileCache.getStats();
    res.json({
      diskFiles: stats.diskFiles,
      totalBytes: stats.totalBytes
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    const publicPath = path.join(__dirname, 'public');
    app.use(express.static(distPath));
    app.use(express.static(publicPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
