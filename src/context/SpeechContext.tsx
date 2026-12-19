import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback
} from 'react';
import { SpeechTrack, splitSpeechIntoChunks } from '../utils/speechUtils';
import {
  DEFAULT_GEMINI_TTS_VOICE,
  GeminiTtsVoiceName,
  normalizeGeminiTtsVoice,
  packChunksForGeminiTts,
  sanitizeTtsInputText
} from '../utils/geminiTtsConfig';
import {
  getPersistedBrowserAudio,
  hasPersistedBrowserAudio,
  savePersistedBrowserAudio
} from '../utils/clientAudioCache';
import { buildDownloadWavFilename, concatWavBuffers } from '../utils/wavUtils';

export type SpeechEngineMode = 'gemini_tts' | 'browser_tts';
export type AudioCacheSource = 'browser_cache' | 'disk_cache' | 'memory_cache' | 'generated';

interface CachedAudioResult {
  blobUrl: string;
  blob: Blob;
  source: AudioCacheSource;
}

interface SpeechContextValue {
  activeTrack: SpeechTrack | null;
  isPlaying: boolean;
  isPaused: boolean;
  isLoadingAudio: boolean;
  isExportingWav: boolean;
  currentChunkIndex: number;
  cachedChunkIndices: number[];
  currentAudioSource: AudioCacheSource | null;
  rate: number;
  voiceName: GeminiTtsVoiceName;
  autoReadOnNavigate: boolean;
  turkishVoiceName: string | null;
  engineMode: SpeechEngineMode;
  audioStatusMessage: string | null;
  audioError: string | null;
  playTrack: (track: SpeechTrack, startChunkIndex?: number) => void;
  togglePlayPause: () => void;
  stopSpeech: () => void;
  retryCurrentChunk: () => void;
  nextChunk: () => void;
  prevChunk: () => void;
  setRate: (newRate: number) => void;
  setVoiceName: (newVoice: GeminiTtsVoiceName) => void;
  setAutoReadOnNavigate: (enabled: boolean) => void;
  setEngineMode: (mode: SpeechEngineMode) => void;
  testAudioSound: () => void;
  downloadCachedTrackWav: () => Promise<void>;
}

const SpeechContext = createContext<SpeechContextValue | null>(null);

const SPEECH_RATE_STORAGE_KEY = 'cerrahi_speech_rate_v1';
const SPEECH_AUTOREAD_STORAGE_KEY = 'cerrahi_speech_autoread_v1';
const SPEECH_ENGINE_STORAGE_KEY = 'cerrahi_speech_engine_v2';
const SPEECH_VOICE_STORAGE_KEY = 'cerrahi_speech_gemini_voice_v1';

const MAX_CLIENT_MEMORY_CACHE = 80;

function prepareTrackForEngine(track: SpeechTrack, mode: SpeechEngineMode): SpeechTrack {
  if (mode === 'gemini_tts') {
    const packed = packChunksForGeminiTts(track.chunks, 580);
    return {
      ...track,
      chunks: packed.length > 0 ? packed : track.chunks
    };
  }
  return track;
}

export const SpeechProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTrack, setActiveTrack] = useState<SpeechTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isExportingWav, setIsExportingWav] = useState(false);
  const [currentChunkIndex, setCurrentChunkIndex] = useState(0);
  const [cachedChunkIndices, setCachedChunkIndices] = useState<number[]>([]);
  const [currentAudioSource, setCurrentAudioSource] = useState<AudioCacheSource | null>(null);
  const [turkishVoiceName, setTurkishVoiceName] = useState<string | null>(null);
  const [audioStatusMessage, setAudioStatusMessage] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);

  const [engineMode, setEngineModeState] = useState<SpeechEngineMode>(() => {
    try {
      const saved = localStorage.getItem(SPEECH_ENGINE_STORAGE_KEY);
      return saved === 'browser_tts' ? 'browser_tts' : 'gemini_tts';
    } catch {
      return 'gemini_tts';
    }
  });

  const [voiceName, setVoiceNameState] = useState<GeminiTtsVoiceName>(() => {
    try {
      return normalizeGeminiTtsVoice(localStorage.getItem(SPEECH_VOICE_STORAGE_KEY));
    } catch {
      return DEFAULT_GEMINI_TTS_VOICE;
    }
  });

  const [rate, setRateState] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(SPEECH_RATE_STORAGE_KEY);
      const parsed = saved ? parseFloat(saved) : 1.0;
      return Number.isFinite(parsed) && parsed >= 0.5 && parsed <= 2.0 ? parsed : 1.0;
    } catch {
      return 1.0;
    }
  });

  const [autoReadOnNavigate, setAutoReadState] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SPEECH_AUTOREAD_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const rawTrackRef = useRef<SpeechTrack | null>(null);
  const activeTrackRef = useRef<SpeechTrack | null>(null);
  const chunkIndexRef = useRef<number>(0);
  const rateRef = useRef<number>(rate);
  const voiceNameRef = useRef<GeminiTtsVoiceName>(voiceName);
  const engineModeRef = useRef<SpeechEngineMode>(engineMode);
  const isPlayingRef = useRef<boolean>(false);
  const isPausedRef = useRef<boolean>(false);
  const utteranceSessionRef = useRef<number>(0);
  const fallbackTimerRef = useRef<number | null>(null);
  const bestVoiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fetchAbortRef = useRef<AbortController | null>(null);
  const prefetchAbortRef = useRef<AbortController | null>(null);
  const rateLimitedUntilRef = useRef<number>(0);
  const memoryAudioCacheRef = useRef<Map<string, { blobUrl: string; blob: Blob }>>(new Map());
  const inFlightCacheRef = useRef<Map<string, Promise<CachedAudioResult>>>(new Map());

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const abortPendingRequests = useCallback(() => {
    if (fetchAbortRef.current) {
      fetchAbortRef.current.abort();
      fetchAbortRef.current = null;
    }
    if (prefetchAbortRef.current) {
      prefetchAbortRef.current.abort();
      prefetchAbortRef.current = null;
    }
  }, []);

  const stopActiveAudioEngines = useCallback(() => {
    clearFallbackTimer();
    abortPendingRequests();
    setIsLoadingAudio(false);
    if (audioRef.current) {
      try {
        audioRef.current.onloadedmetadata = null;
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current.load();
      } catch {
        // Ignore audio reset errors
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
  }, [abortPendingRequests, clearFallbackTimer]);

  const selectBestTurkishVoice = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return;

    const trVoices = voices.filter(
      (v) =>
        v.lang.toLowerCase().startsWith('tr') ||
        v.name.toLowerCase().includes('turk') ||
        v.name.toLowerCase().includes('türk') ||
        v.name.toLowerCase().includes('yelda') ||
        v.name.toLowerCase().includes('emel') ||
        v.name.toLowerCase().includes('tolga')
    );

    if (trVoices.length > 0) {
      const preferred =
        trVoices.find(
          (v) =>
            v.name.toLowerCase().includes('natural') ||
            v.name.toLowerCase().includes('google') ||
            v.name.toLowerCase().includes('emel') ||
            v.name.toLowerCase().includes('yelda')
        ) ?? trVoices[0];
      bestVoiceRef.current = preferred;
      setTurkishVoiceName(`${preferred.name} (${preferred.lang})`);
    } else {
      bestVoiceRef.current = null;
      setTurkishVoiceName('Türkçe sistem sesi bulunamadı (Gemini 3.8 TTS Aktif)');
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && typeof Audio !== 'undefined') {
      const el = new Audio();
      el.preload = 'auto';
      audioRef.current = el;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      selectBestTurkishVoice();
      window.speechSynthesis.onvoiceschanged = () => {
        selectBestTurkishVoice();
      };
    }
    return () => {
      stopActiveAudioEngines();
      for (const entry of memoryAudioCacheRef.current.values()) {
        URL.revokeObjectURL(entry.blobUrl);
      }
      memoryAudioCacheRef.current.clear();
    };
  }, [selectBestTurkishVoice, stopActiveAudioEngines]);

  const storeInMemoryCache = useCallback((cacheKey: string, blob: Blob): string => {
    const cache = memoryAudioCacheRef.current;
    const existing = cache.get(cacheKey);
    if (existing) {
      cache.delete(cacheKey);
      cache.set(cacheKey, existing);
      return existing.blobUrl;
    }
    const blobUrl = URL.createObjectURL(blob);
    cache.set(cacheKey, { blobUrl, blob });
    if (cache.size > MAX_CLIENT_MEMORY_CACHE) {
      const oldestKey = cache.keys().next().value;
      if (oldestKey) {
        const oldestEntry = cache.get(oldestKey);
        if (oldestEntry) URL.revokeObjectURL(oldestEntry.blobUrl);
        cache.delete(oldestKey);
      }
    }
    return blobUrl;
  }, []);

  const refreshTrackCachedIndices = useCallback(
    async (track: SpeechTrack, voice: GeminiTtsVoiceName) => {
      if (!track || track.chunks.length === 0) {
        setCachedChunkIndices([]);
        return;
      }

      const found = new Set<number>();

      // 1. Check in-memory & browser Cache Storage first
      await Promise.all(
        track.chunks.map(async (chunk, idx) => {
          const clean = sanitizeTtsInputText(chunk);
          if (!clean) return;
          const memKey = `${voice}::${clean}`;
          if (memoryAudioCacheRef.current.has(memKey)) {
            found.add(idx);
            return;
          }
          if (await hasPersistedBrowserAudio(clean, voice)) {
            found.add(idx);
          }
        })
      );

      // 2. Ask server which remaining segments are already saved as .wav files on disk (0 API calls)
      try {
        const resp = await fetch('/api/tts/check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ texts: track.chunks, voice })
        });
        if (resp.ok) {
          const data = (await resp.json()) as { cachedIndices?: number[] };
          if (Array.isArray(data.cachedIndices)) {
            data.cachedIndices.forEach((idx) => found.add(idx));
          }
        }
      } catch {
        // Ignore offline/network check errors
      }

      if (activeTrackRef.current?.id === track.id && voiceNameRef.current === voice) {
        setCachedChunkIndices(Array.from(found).sort((a, b) => a - b));
      }
    },
    []
  );

  const fetchGeminiAudio = useCallback(
    async (
      chunkText: string,
      voice: GeminiTtsVoiceName,
      signal?: AbortSignal,
      cacheOnly = false
    ): Promise<CachedAudioResult> => {
      const cleanText = sanitizeTtsInputText(chunkText);
      const cacheKey = `${voice}::${cleanText}`;

      // Layer 1: Instant RAM blob cache
      const memCached = memoryAudioCacheRef.current.get(cacheKey);
      if (memCached) {
        memoryAudioCacheRef.current.delete(cacheKey);
        memoryAudioCacheRef.current.set(cacheKey, memCached);
        return {
          blobUrl: memCached.blobUrl,
          blob: memCached.blob,
          source: 'browser_cache'
        };
      }

      // Layer 2: Persistent Browser Cache Storage (survives reloads & restarts, 0 API calls)
      const persistedBlob = await getPersistedBrowserAudio(cleanText, voice);
      if (persistedBlob) {
        const blobUrl = storeInMemoryCache(cacheKey, persistedBlob);
        return {
          blobUrl,
          blob: persistedBlob,
          source: 'browser_cache'
        };
      }

      const existingFlight = inFlightCacheRef.current.get(cacheKey);
      if (existingFlight) {
        return existingFlight;
      }

      // Layer 3: Server persistent disk .wav cache -> Gemini 3.8 TTS only on true first-time miss
      const promise = (async (): Promise<CachedAudioResult> => {
        const response = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: cleanText, voice, cacheOnly }),
          signal
        });

        if (!response.ok) {
          if (response.status === 429) {
            const retryAfter = Number(response.headers.get('Retry-After') || '20');
            rateLimitedUntilRef.current =
              Date.now() + Math.max(10, Number.isFinite(retryAfter) ? retryAfter : 20) * 1000;
          }
          let errMsg = `Gemini 3.8 TTS hatası (HTTP ${response.status})`;
          try {
            const data = (await response.json()) as { error?: string };
            if (data?.error) errMsg = data.error;
          } catch {
            // Keep default HTTP message
          }
          throw new Error(errMsg);
        }

        const serverCacheHeader = (response.headers.get('X-TTS-Cache') || '').toUpperCase();
        const blob = await response.blob();
        if (!blob || blob.size === 0) {
          throw new Error('Sunucudan boş ses verisi döndü.');
        }

        // Persist permanently into browser Cache Storage too
        void savePersistedBrowserAudio(cleanText, voice, blob);
        const blobUrl = storeInMemoryCache(cacheKey, blob);

        const source: AudioCacheSource =
          serverCacheHeader === 'DISK-HIT'
            ? 'disk_cache'
            : serverCacheHeader === 'MEMORY-HIT'
              ? 'memory_cache'
              : 'generated';

        return { blobUrl, blob, source };
      })();

      inFlightCacheRef.current.set(cacheKey, promise);
      try {
        return await promise;
      } finally {
        inFlightCacheRef.current.delete(cacheKey);
      }
    },
    [storeInMemoryCache]
  );

  const prefetchNextChunk = useCallback(
    (track: SpeechTrack, nextIdx: number, voice: GeminiTtsVoiceName) => {
      if (nextIdx >= track.chunks.length) return;
      // Never prefetch if we recently hit an upstream 429 rate limit
      if (Date.now() < rateLimitedUntilRef.current) return;

      const nextText = sanitizeTtsInputText(track.chunks[nextIdx]);
      if (!nextText) return;
      const cacheKey = `${voice}::${nextText}`;
      if (memoryAudioCacheRef.current.has(cacheKey) || inFlightCacheRef.current.has(cacheKey)) {
        return;
      }

      if (prefetchAbortRef.current) {
        prefetchAbortRef.current.abort();
      }
      const controller = new AbortController();
      prefetchAbortRef.current = controller;

      fetchGeminiAudio(nextText, voice, controller.signal)
        .then(() => {
          setCachedChunkIndices((prev) =>
            prev.includes(nextIdx) ? prev : [...prev, nextIdx].sort((a, b) => a - b)
          );
        })
        .catch(() => {
          // Silent ignore for background prefetch; active playback surfaces any real error
        });
    },
    [fetchGeminiAudio]
  );

  const speakWithBrowserTts = useCallback(
    (
      chunkText: string,
      currentRate: number,
      sessionId: number,
      estimatedMs: number,
      advanceToNext: () => void
    ) => {
      if (typeof window === 'undefined') return;
      if (typeof window.speechSynthesis === 'undefined') {
        fallbackTimerRef.current = window.setTimeout(advanceToNext, estimatedMs);
        return;
      }

      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.resume();

        window.setTimeout(() => {
          if (utteranceSessionRef.current !== sessionId) return;

          const startTime = Date.now();
          const utterance = new SpeechSynthesisUtterance(chunkText);
          utterance.lang = 'tr-TR';
          utterance.rate = currentRate;
          utterance.pitch = 1.0;
          utterance.volume = 1.0;

          if (bestVoiceRef.current) {
            utterance.voice = bestVoiceRef.current;
          }

          (
            window as unknown as { __activeUtterance?: SpeechSynthesisUtterance }
          ).__activeUtterance = utterance;

          let nativeEnded = false;

          utterance.onend = () => {
            const elapsed = Date.now() - startTime;
            if (elapsed < 400) return;
            nativeEnded = true;
            clearFallbackTimer();
            advanceToNext();
          };

          utterance.onerror = (ev) => {
            if (ev.error === 'canceled' || ev.error === 'interrupted') return;
            const elapsed = Date.now() - startTime;
            if (elapsed < 400) return;
            nativeEnded = true;
            clearFallbackTimer();
            advanceToNext();
          };

          window.speechSynthesis.resume();
          window.speechSynthesis.speak(utterance);

          fallbackTimerRef.current = window.setTimeout(() => {
            if (!nativeEnded && utteranceSessionRef.current === sessionId) {
              advanceToNext();
            }
          }, estimatedMs);
        }, 35);
      } catch {
        fallbackTimerRef.current = window.setTimeout(advanceToNext, estimatedMs);
      }
    },
    [clearFallbackTimer]
  );

  const speakChunkAt = useCallback(
    (
      track: SpeechTrack,
      index: number,
      currentRate: number,
      modeOverride?: SpeechEngineMode,
      voiceOverride?: GeminiTtsVoiceName
    ) => {
      stopActiveAudioEngines();
      setAudioError(null);

      if (index < 0 || index >= track.chunks.length) {
        isPlayingRef.current = false;
        isPausedRef.current = false;
        setIsPlaying(false);
        setIsPaused(false);
        setIsLoadingAudio(false);
        setCurrentChunkIndex(0);
        chunkIndexRef.current = 0;
        return;
      }

      const sessionId = ++utteranceSessionRef.current;
      chunkIndexRef.current = index;
      setCurrentChunkIndex(index);
      isPlayingRef.current = true;
      isPausedRef.current = false;
      setIsPlaying(true);
      setIsPaused(false);

      const chunkText = track.chunks[index];
      const wordCount = Math.max(4, chunkText.split(/\s+/).length);
      const estimatedMs = Math.min(
        45000,
        Math.max(3000, Math.round((wordCount / (2.3 * currentRate)) * 1000) + 1800)
      );

      const advanceToNext = () => {
        if (utteranceSessionRef.current !== sessionId) return;
        if (!isPlayingRef.current || isPausedRef.current) return;
        const nextIdx = index + 1;
        if (nextIdx < track.chunks.length) {
          speakChunkAt(
            track,
            nextIdx,
            rateRef.current,
            engineModeRef.current,
            voiceNameRef.current
          );
        } else {
          isPlayingRef.current = false;
          isPausedRef.current = false;
          setIsPlaying(false);
          setIsPaused(false);
          setIsLoadingAudio(false);
        }
      };

      const activeEngine = modeOverride ?? engineModeRef.current;
      const activeVoice = voiceOverride ?? voiceNameRef.current;

      if (activeEngine === 'gemini_tts' && audioRef.current) {
        const controller = new AbortController();
        fetchAbortRef.current = controller;
        setIsLoadingAudio(true);
        setAudioStatusMessage(`Ses dosyası kontrol ediliyor (${activeVoice})...`);

        fetchGeminiAudio(chunkText, activeVoice, controller.signal)
          .then(({ blobUrl, source }) => {
            if (utteranceSessionRef.current !== sessionId) return;
            const audio = audioRef.current;
            if (!audio) return;

            setIsLoadingAudio(false);
            setCurrentAudioSource(source);
            setCachedChunkIndices((prev) =>
              prev.includes(index) ? prev : [...prev, index].sort((a, b) => a - b)
            );

            audio.src = blobUrl;
            audio.volume = 1.0;
            audio.playbackRate = rateRef.current;
            audio.defaultPlaybackRate = rateRef.current;

            audio.onloadedmetadata = () => {
              if (utteranceSessionRef.current !== sessionId) return;
              try {
                audio.playbackRate = rateRef.current;
              } catch {
                // Ignore
              }
            };

            audio.onended = () => {
              if (utteranceSessionRef.current !== sessionId) return;
              clearFallbackTimer();
              advanceToNext();
            };

            audio.onerror = () => {
              if (utteranceSessionRef.current !== sessionId) return;
              clearFallbackTimer();
              isPlayingRef.current = false;
              isPausedRef.current = true;
              setIsPlaying(false);
              setIsPaused(true);
              setAudioStatusMessage(null);
              setAudioError(
                'Ses dosyası tarayıcıda oynatılamadı. Tekrar deneyin veya Cihaz Sesi moduna geçin.'
              );
            };

            const sourceLabel =
              source === 'browser_cache' || source === 'disk_cache' || source === 'memory_cache'
                ? `Kayıtlı Ses · ${activeVoice}`
                : `Oluşturuldu & Kaydedildi · ${activeVoice}`;

            const playPromise = audio.play();
            if (playPromise && typeof playPromise.then === 'function') {
              playPromise
                .then(() => {
                  if (utteranceSessionRef.current === sessionId) {
                    audio.playbackRate = rateRef.current;
                    setAudioStatusMessage(sourceLabel);
                    // Only warm up next segment after playback succeeds & if not rate-limited
                    prefetchNextChunk(track, index + 1, activeVoice);
                  }
                })
                .catch(() => {
                  if (utteranceSessionRef.current !== sessionId) return;
                  isPlayingRef.current = false;
                  isPausedRef.current = true;
                  setIsPlaying(false);
                  setIsPaused(true);
                  setAudioStatusMessage(`${sourceLabel} (Hazır)`);
                  setAudioError(
                    'Tarayıcı otomatik oynatmayı engelledi. Devam etmek için "Devam Et" butonuna basın.'
                  );
                });
            }
          })
          .catch((err: unknown) => {
            if (utteranceSessionRef.current !== sessionId) return;
            if (err instanceof DOMException && err.name === 'AbortError') return;
            setIsLoadingAudio(false);
            isPlayingRef.current = false;
            isPausedRef.current = true;
            setIsPlaying(false);
            setIsPaused(true);
            setAudioStatusMessage(null);
            setAudioError(
              err instanceof Error
                ? err.message
                : 'Gemini 3.8 TTS seslendirmesi başlatılamadı.'
            );
          });
        return;
      }

      setCurrentAudioSource(null);
      setAudioStatusMessage('Cihaz Sesi Aktif');
      speakWithBrowserTts(chunkText, currentRate, sessionId, estimatedMs, advanceToNext);
    },
    [
      clearFallbackTimer,
      fetchGeminiAudio,
      prefetchNextChunk,
      speakWithBrowserTts,
      stopActiveAudioEngines
    ]
  );

  const playTrack = useCallback(
    (track: SpeechTrack, startChunkIndex = 0) => {
      if (!track || track.chunks.length === 0) return;

      if (
        rawTrackRef.current &&
        rawTrackRef.current.id === track.id &&
        startChunkIndex === 0 &&
        (isPlayingRef.current || isPausedRef.current)
      ) {
        if (isPausedRef.current && activeTrackRef.current) {
          isPausedRef.current = false;
          isPlayingRef.current = true;
          setIsPaused(false);
          setIsPlaying(true);
          speakChunkAt(activeTrackRef.current, chunkIndexRef.current, rateRef.current);
        } else {
          utteranceSessionRef.current += 1;
          stopActiveAudioEngines();
          isPausedRef.current = true;
          isPlayingRef.current = false;
          setIsPaused(true);
          setIsPlaying(false);
        }
        return;
      }

      rawTrackRef.current = track;
      const prepared = prepareTrackForEngine(track, engineModeRef.current);
      const clampedStart = Math.min(startChunkIndex, Math.max(0, prepared.chunks.length - 1));
      activeTrackRef.current = prepared;
      setActiveTrack(prepared);
      if (engineModeRef.current === 'gemini_tts') {
        void refreshTrackCachedIndices(prepared, voiceNameRef.current);
      } else {
        setCachedChunkIndices([]);
      }
      speakChunkAt(prepared, clampedStart, rateRef.current);
    },
    [refreshTrackCachedIndices, speakChunkAt, stopActiveAudioEngines]
  );

  const togglePlayPause = useCallback(() => {
    const track = activeTrackRef.current;
    if (!track) return;

    if (isPlayingRef.current) {
      utteranceSessionRef.current += 1;
      stopActiveAudioEngines();
      isPlayingRef.current = false;
      isPausedRef.current = true;
      setIsPlaying(false);
      setIsPaused(true);
    } else {
      const idx =
        chunkIndexRef.current < track.chunks.length ? chunkIndexRef.current : 0;
      speakChunkAt(track, idx, rateRef.current);
    }
  }, [speakChunkAt, stopActiveAudioEngines]);

  const retryCurrentChunk = useCallback(() => {
    const track = activeTrackRef.current;
    if (!track) return;
    const idx = chunkIndexRef.current < track.chunks.length ? chunkIndexRef.current : 0;
    speakChunkAt(track, idx, rateRef.current, engineModeRef.current, voiceNameRef.current);
  }, [speakChunkAt]);

  const stopSpeech = useCallback(() => {
    utteranceSessionRef.current += 1;
    stopActiveAudioEngines();
    isPlayingRef.current = false;
    isPausedRef.current = false;
    chunkIndexRef.current = 0;
    rawTrackRef.current = null;
    activeTrackRef.current = null;
    setIsPlaying(false);
    setIsPaused(false);
    setIsLoadingAudio(false);
    setCurrentAudioSource(null);
    setCachedChunkIndices([]);
    setAudioError(null);
    setAudioStatusMessage(null);
    setCurrentChunkIndex(0);
    setActiveTrack(null);
  }, [stopActiveAudioEngines]);

  const nextChunk = useCallback(() => {
    const track = activeTrackRef.current;
    if (!track) return;
    const nextIdx = Math.min(track.chunks.length - 1, chunkIndexRef.current + 1);
    speakChunkAt(track, nextIdx, rateRef.current);
  }, [speakChunkAt]);

  const prevChunk = useCallback(() => {
    const track = activeTrackRef.current;
    if (!track) return;
    const prevIdx = Math.max(0, chunkIndexRef.current - 1);
    speakChunkAt(track, prevIdx, rateRef.current);
  }, [speakChunkAt]);

  const setRate = useCallback(
    (newRate: number) => {
      rateRef.current = newRate;
      setRateState(newRate);
      try {
        localStorage.setItem(SPEECH_RATE_STORAGE_KEY, String(newRate));
      } catch {
        // Ignore storage error
      }
      if (audioRef.current && !audioRef.current.paused) {
        try {
          audioRef.current.playbackRate = newRate;
          return;
        } catch {
          // Ignore and restart chunk
        }
      }
      if (activeTrackRef.current && isPlayingRef.current) {
        speakChunkAt(activeTrackRef.current, chunkIndexRef.current, newRate);
      }
    },
    [speakChunkAt]
  );

  const setVoiceName = useCallback(
    (newVoice: GeminiTtsVoiceName) => {
      const normalized = normalizeGeminiTtsVoice(newVoice);
      voiceNameRef.current = normalized;
      setVoiceNameState(normalized);
      try {
        localStorage.setItem(SPEECH_VOICE_STORAGE_KEY, normalized);
      } catch {
        // Ignore storage error
      }
      if (activeTrackRef.current && engineModeRef.current === 'gemini_tts') {
        void refreshTrackCachedIndices(activeTrackRef.current, normalized);
      }
      if (
        activeTrackRef.current &&
        engineModeRef.current === 'gemini_tts' &&
        (isPlayingRef.current || isPausedRef.current)
      ) {
        speakChunkAt(
          activeTrackRef.current,
          chunkIndexRef.current,
          rateRef.current,
          'gemini_tts',
          normalized
        );
      }
    },
    [refreshTrackCachedIndices, speakChunkAt]
  );

  const setEngineMode = useCallback(
    (mode: SpeechEngineMode) => {
      engineModeRef.current = mode;
      setEngineModeState(mode);
      setAudioError(null);
      try {
        localStorage.setItem(SPEECH_ENGINE_STORAGE_KEY, mode);
      } catch {
        // Ignore storage error
      }
      if (rawTrackRef.current) {
        const prepared = prepareTrackForEngine(rawTrackRef.current, mode);
        activeTrackRef.current = prepared;
        setActiveTrack(prepared);
        const clampedIdx = Math.min(chunkIndexRef.current, Math.max(0, prepared.chunks.length - 1));
        if (mode === 'gemini_tts') {
          void refreshTrackCachedIndices(prepared, voiceNameRef.current);
        } else {
          setCachedChunkIndices([]);
        }
        if (isPlayingRef.current || isPausedRef.current) {
          speakChunkAt(prepared, clampedIdx, rateRef.current, mode, voiceNameRef.current);
        }
      }
    },
    [refreshTrackCachedIndices, speakChunkAt]
  );

  const setAutoReadOnNavigate = useCallback((enabled: boolean) => {
    setAutoReadState(enabled);
    try {
      localStorage.setItem(SPEECH_AUTOREAD_STORAGE_KEY, String(enabled));
    } catch {
      // Ignore storage error
    }
  }, []);

  const downloadCachedTrackWav = useCallback(async () => {
    const track = activeTrackRef.current;
    if (!track || engineModeRef.current !== 'gemini_tts' || isExportingWav) return;

    setIsExportingWav(true);
    setAudioError(null);
    const activeVoice = voiceNameRef.current;

    try {
      const wavBuffers: Uint8Array[] = [];

      // Collect all already-saved segments for this track (0 new Gemini API calls!)
      for (let i = 0; i < track.chunks.length; i++) {
        try {
          const res = await fetchGeminiAudio(track.chunks[i], activeVoice, undefined, true);
          const arrBuf = await res.blob.arrayBuffer();
          wavBuffers.push(new Uint8Array(arrBuf));
        } catch {
          // Skip segments not yet synthesized
        }
      }

      // If none were cached yet, synthesize just the current segment once and save it
      if (wavBuffers.length === 0) {
        const curIdx = Math.min(chunkIndexRef.current, track.chunks.length - 1);
        const res = await fetchGeminiAudio(track.chunks[curIdx], activeVoice, undefined, false);
        const arrBuf = await res.blob.arrayBuffer();
        wavBuffers.push(new Uint8Array(arrBuf));
      }

      const combined = concatWavBuffers(wavBuffers);
      if (combined.byteLength < 44) {
        throw new Error('İndirilebilir ses dosyası oluşturulamadı.');
      }

      const wavBlob = new Blob([combined.slice().buffer], { type: 'audio/wav' });
      const downloadUrl = URL.createObjectURL(wavBlob);
      const anchor = document.createElement('a');
      anchor.href = downloadUrl;
      anchor.download = buildDownloadWavFilename(track.title, activeVoice);
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 4000);

      setAudioStatusMessage(
        wavBuffers.length === track.chunks.length
          ? `Tam Ses Dosyası İndirildi (${wavBuffers.length}/${track.chunks.length} bölüm)`
          : `Kayıtlı ${wavBuffers.length}/${track.chunks.length} Bölüm WAV İndirildi`
      );
    } catch (err) {
      setAudioError(
        err instanceof Error ? err.message : 'Ses dosyası indirilirken bir hata oluştu.'
      );
    } finally {
      setIsExportingWav(false);
    }
  }, [fetchGeminiAudio, isExportingWav]);

  const testAudioSound = useCallback(() => {
    const sampleText =
      'Gemini 3.8 sesli okuma sistemi aktif. Cerrahi Hemşireliği konu anlatımı, vaka hazırlığı ve ilaç rehberi dinlemeye hazır.';
    const sampleTrack: SpeechTrack = {
      id: 'audio-diagnostic-test',
      title: 'Ses Kontrol Testi (Türkçe)',
      subtitle: 'Gemini 3.8 Flash Lite TTS Doğrulaması',
      rawText: sampleText,
      chunks: splitSpeechIntoChunks(sampleText)
    };
    rawTrackRef.current = sampleTrack;
    const prepared = prepareTrackForEngine(sampleTrack, engineModeRef.current);
    activeTrackRef.current = prepared;
    setActiveTrack(prepared);
    if (engineModeRef.current === 'gemini_tts') {
      void refreshTrackCachedIndices(prepared, voiceNameRef.current);
    }
    speakChunkAt(prepared, 0, rateRef.current);
  }, [refreshTrackCachedIndices, speakChunkAt]);

  return (
    <SpeechContext.Provider
      value={{
        activeTrack,
        isPlaying,
        isPaused,
        isLoadingAudio,
        isExportingWav,
        currentChunkIndex,
        cachedChunkIndices,
        currentAudioSource,
        rate,
        voiceName,
        autoReadOnNavigate,
        turkishVoiceName,
        engineMode,
        audioStatusMessage,
        audioError,
        playTrack,
        togglePlayPause,
        stopSpeech,
        retryCurrentChunk,
        nextChunk,
        prevChunk,
        setRate,
        setVoiceName,
        setAutoReadOnNavigate,
        setEngineMode,
        testAudioSound,
        downloadCachedTrackWav
      }}
    >
      {children}
    </SpeechContext.Provider>
  );
};

export function useSpeech(): SpeechContextValue {
  const ctx = useContext(SpeechContext);
  if (!ctx) {
    throw new Error('useSpeech must be used within a SpeechProvider');
  }
  return ctx;
}
