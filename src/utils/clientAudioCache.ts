import {
  buildTtsCanonicalHashInput,
  GeminiTtsVoiceName,
  normalizeGeminiTtsVoice
} from './geminiTtsConfig';

const BROWSER_TTS_CACHE_NAME = 'cerrahi-tts-audio-files-v1';

function fallbackFnv1aHash(input: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

async function computeBrowserAudioCacheUrl(
  text: string,
  voice: GeminiTtsVoiceName
): Promise<string> {
  const normalizedVoice = normalizeGeminiTtsVoice(voice);
  const canonical = buildTtsCanonicalHashInput(text, normalizedVoice);

  let hex = '';
  if (
    typeof crypto !== 'undefined' &&
    crypto.subtle &&
    typeof TextEncoder !== 'undefined'
  ) {
    try {
      const encoded = new TextEncoder().encode(canonical);
      const digest = await crypto.subtle.digest('SHA-256', encoded);
      hex = Array.from(new Uint8Array(digest))
        .slice(0, 16)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    } catch {
      hex = fallbackFnv1aHash(canonical);
    }
  } else {
    hex = fallbackFnv1aHash(canonical);
  }

  return `/__tts_audio_cache__/${normalizedVoice.toLowerCase()}/${hex}.wav`;
}

function isCacheStorageAvailable(): boolean {
  return typeof window !== 'undefined' && 'caches' in window && Boolean(window.caches);
}

/**
 * Retrieves a previously persisted WAV audio file from browser Cache Storage (survives reloads).
 */
export async function getPersistedBrowserAudio(
  text: string,
  voice: GeminiTtsVoiceName
): Promise<Blob | null> {
  if (!isCacheStorageAvailable()) return null;
  try {
    const cache = await window.caches.open(BROWSER_TTS_CACHE_NAME);
    const keyUrl = await computeBrowserAudioCacheUrl(text, voice);
    const match = await cache.match(keyUrl);
    if (!match) return null;
    const blob = await match.blob();
    return blob && blob.size >= 44 ? blob : null;
  } catch {
    return null;
  }
}

/**
 * Persists a generated or fetched WAV audio file into browser Cache Storage so repeat listens
 * require zero API calls and zero network bandwidth.
 */
export async function savePersistedBrowserAudio(
  text: string,
  voice: GeminiTtsVoiceName,
  blob: Blob
): Promise<void> {
  if (!isCacheStorageAvailable() || !blob || blob.size < 44) return;
  try {
    const cache = await window.caches.open(BROWSER_TTS_CACHE_NAME);
    const keyUrl = await computeBrowserAudioCacheUrl(text, voice);
    const response = new Response(blob, {
      status: 200,
      headers: {
        'Content-Type': blob.type || 'audio/wav',
        'X-Saved-At': String(Date.now())
      }
    });
    await cache.put(keyUrl, response);
  } catch {
    // Gracefully ignore storage quota or private-mode restrictions
  }
}

export async function hasPersistedBrowserAudio(
  text: string,
  voice: GeminiTtsVoiceName
): Promise<boolean> {
  if (!isCacheStorageAvailable()) return false;
  try {
    const cache = await window.caches.open(BROWSER_TTS_CACHE_NAME);
    const keyUrl = await computeBrowserAudioCacheUrl(text, voice);
    const match = await cache.match(keyUrl);
    return Boolean(match);
  } catch {
    return false;
  }
}
