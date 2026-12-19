import React from 'react';
import {
  Volume2,
  Pause,
  Play,
  Square,
  SkipBack,
  SkipForward,
  X,
  Radio,
  Loader2,
  AlertTriangle,
  RotateCcw,
  Download,
  HardDrive
} from 'lucide-react';
import { useSpeech } from '../context/SpeechContext';
import { SPEECH_RATE_OPTIONS } from '../utils/speechUtils';
import {
  GEMINI_TTS_VOICE_OPTIONS,
  GeminiTtsVoiceName
} from '../utils/geminiTtsConfig';

export const SpeechPlayerBar: React.FC = () => {
  const {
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
    engineMode,
    audioStatusMessage,
    audioError,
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
  } = useSpeech();

  if (!activeTrack) return null;

  const totalChunks = activeTrack.chunks.length;
  const savedCount = cachedChunkIndices.length;
  const isPlayingFromSavedFile =
    currentAudioSource === 'browser_cache' ||
    currentAudioSource === 'disk_cache' ||
    currentAudioSource === 'memory_cache';
  const currentSentence =
    activeTrack.chunks[currentChunkIndex] ?? activeTrack.chunks[0] ?? '';
  const progressPercent =
    totalChunks > 0 ? Math.round(((currentChunkIndex + 1) / totalChunks) * 100) : 0;

  return (
    <aside
      aria-label="Sesli Okuma Oynatıcısı"
      className="no-print fixed bottom-0 inset-x-0 z-40 bg-slate-900/95 backdrop-blur-xs text-white border-t border-slate-700 shadow-xl"
    >
      {/* Top Progress Strip */}
      <div className="w-full h-1 bg-slate-800">
        <div
          className="h-full bg-teal-400 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="max-w-[1360px] mx-auto px-4 md:px-6 py-2.5 flex flex-col gap-2">
        {/* Error Banner (when Gemini TTS returns an API/network/autoplay error) */}
        {audioError && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-2 text-xs bg-amber-950/90 border border-amber-600/70 text-amber-100 rounded-lg px-3 py-2"
          >
            <div className="flex items-center gap-2 min-w-0">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="leading-snug">{audioError}</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={retryCurrentChunk}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-md transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Tekrar Dene</span>
              </button>
              {engineMode === 'gemini_tts' && (
                <button
                  type="button"
                  onClick={() => setEngineMode('browser_tts')}
                  className="px-2.5 py-1 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-600 rounded-md transition-colors cursor-pointer"
                >
                  Cihaz Sesine Geç
                </button>
              )}
            </div>
          </div>
        )}

        {/* Row 1: Full-width track header & close button */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs min-w-0 flex-1 overflow-hidden">
            <span className="inline-flex items-center gap-1.5 font-mono font-bold text-teal-300 bg-teal-950/90 border border-teal-700/80 px-2 py-0.5 rounded shrink-0">
              {isLoadingAudio ? (
                <Loader2 className="w-3.5 h-3.5 text-teal-300 animate-spin" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-teal-400" />
              )}
              <span>
                {isLoadingAudio
                  ? 'HAZIRLANIYOR'
                  : isPlaying
                    ? 'SESLİ OKUNUYOR'
                    : isPaused
                      ? 'DURAKLATILDI'
                      : 'HAZIR'}
              </span>
            </span>
            <span className="font-bold text-white truncate">
              {activeTrack.title}
            </span>
            <span aria-hidden="true" className="text-slate-500 hidden md:inline shrink-0">
              ·
            </span>
            <span className="text-slate-300 hidden md:inline truncate max-w-xs">
              {activeTrack.subtitle}
            </span>
            <span aria-hidden="true" className="text-slate-500 shrink-0">
              ·
            </span>
            <span className="font-mono tabular-nums text-amber-300 font-semibold shrink-0">
              Bölüm {currentChunkIndex + 1} / {totalChunks}
            </span>
            {engineMode === 'gemini_tts' && savedCount > 0 && (
              <span
                title="Bu ses bölümleri dosya olarak kaydedildi; tekrar dinlerken API kotası harcamaz"
                className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-sky-200 bg-sky-950/80 border border-sky-700/70 px-2 py-0.5 rounded shrink-0"
              >
                <HardDrive className="w-3 h-3 text-sky-300" />
                <span>
                  {savedCount}/{totalChunks} Kayıtlı
                </span>
              </span>
            )}
            {audioStatusMessage && (
              <span
                className={`hidden md:inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded shrink-0 ${
                  isPlayingFromSavedFile
                    ? 'text-emerald-200 bg-emerald-950/80 border border-emerald-700/70'
                    : 'text-teal-200 bg-teal-950/80 border border-teal-700/70'
                }`}
              >
                <Radio className="w-3 h-3 text-emerald-400" />
                <span>{audioStatusMessage}</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={stopSpeech}
            aria-label="Sesli okuma çubuğunu kapat"
            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Row 2: Live spoken sentence preview + playback & voice controls */}
        <div className="flex flex-col xl:flex-row xl:items-center gap-2.5">
          {/* Live Subtitle Box */}
          <div className="min-w-0 flex-1 bg-slate-800/90 border border-slate-700 rounded-lg px-3 py-1.5">
            <p
              aria-live="polite"
              className="text-xs md:text-[13px] text-slate-100 line-clamp-1 xl:line-clamp-2 leading-snug"
            >
              “{currentSentence}”
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            {/* Sentence Navigation & Play/Pause/Stop */}
            <div className="flex items-center gap-1 bg-slate-800 border border-slate-700 rounded-xl p-1">
              <button
                type="button"
                onClick={prevChunk}
                disabled={currentChunkIndex <= 0}
                aria-label="Önceki bölüm"
                title="Önceki bölüm"
                className="p-1.5 text-slate-200 hover:text-white hover:bg-slate-700 disabled:opacity-40 rounded-lg transition-colors cursor-pointer"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={togglePlayPause}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold bg-teal-600 hover:bg-teal-500 text-white rounded-lg transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Duraklat</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Devam Et</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={nextChunk}
                disabled={currentChunkIndex >= totalChunks - 1}
                aria-label="Sonraki bölüm"
                title="Sonraki bölüm"
                className="p-1.5 text-slate-200 hover:text-white hover:bg-slate-700 disabled:opacity-40 rounded-lg transition-colors cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={stopSpeech}
                aria-label="Sesli okumayı durdur"
                title="Durdur"
                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-red-300 hover:text-white hover:bg-red-700/80 rounded-lg transition-colors cursor-pointer"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>Durdur</span>
              </button>
            </div>

            {/* Audio Engine Switcher (Gemini 3.8 TTS vs Cihaz Sesi) */}
            <div
              role="group"
              aria-label="Ses Motoru Seçimi"
              className="flex items-center gap-1 bg-slate-800 border border-slate-700 rounded-xl p-1"
            >
              <button
                type="button"
                onClick={() => setEngineMode('gemini_tts')}
                aria-pressed={engineMode === 'gemini_tts'}
                className={`px-2 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  engineMode === 'gemini_tts'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
                title="Gemini 3.8 Flash Lite TTS ile doğal Türkçe seslendirme (otomatik dosya önbellekli)"
              >
                Gemini 3.8 TTS
              </button>
              <button
                type="button"
                onClick={() => setEngineMode('browser_tts')}
                aria-pressed={engineMode === 'browser_tts'}
                className={`px-2 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  engineMode === 'browser_tts'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
                title="Cihaz içi tarayıcı ses sentezi (kota gerektirmez)"
              >
                Cihaz Sesi
              </button>
            </div>

            {/* Gemini 3.8 Voice Selector */}
            {engineMode === 'gemini_tts' && (
              <label className="inline-flex items-center gap-1.5 bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-300">
                <span className="font-semibold text-slate-400">Ses:</span>
                <select
                  aria-label="Gemini Ses Tonu"
                  value={voiceName}
                  onChange={(e) => setVoiceName(e.target.value as GeminiTtsVoiceName)}
                  className="bg-transparent text-white font-semibold text-xs focus:outline-none cursor-pointer pr-1"
                >
                  {GEMINI_TTS_VOICE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-slate-900 text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {/* Reading Speed Selector */}
            <div
              role="group"
              aria-label="Sesli Okuma Hızı"
              className="flex items-center gap-0.5 bg-slate-800 border border-slate-700 rounded-xl p-1"
            >
              {SPEECH_RATE_OPTIONS.map((opt) => {
                const isSelected = Math.abs(rate - opt.value) < 0.02;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setRate(opt.value)}
                    aria-pressed={isSelected}
                    className={`px-1.5 py-1 text-xs font-mono font-bold rounded-lg transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    }`}
                  >
                    {opt.value}x
                  </button>
                );
              })}
            </div>

            {/* Download Cached Audio as WAV File */}
            {engineMode === 'gemini_tts' && (
              <button
                type="button"
                onClick={downloadCachedTrackWav}
                disabled={isExportingWav}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-sky-200 bg-sky-950/90 hover:bg-sky-900 disabled:opacity-50 border border-sky-700 rounded-xl transition-colors cursor-pointer"
                title="Kaydedilen ses bölümlerini tek bir .wav ses dosyası olarak cihazınıza indirin"
              >
                {isExportingWav ? (
                  <Loader2 className="w-3.5 h-3.5 text-sky-300 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-sky-300" />
                )}
                <span>WAV İndir</span>
              </button>
            )}

            {/* Sesi Test Et Button */}
            <button
              type="button"
              onClick={testAudioSound}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-200 bg-teal-950/90 hover:bg-teal-900 border border-teal-700 rounded-xl transition-colors cursor-pointer"
              title="Gemini 3.8 TTS ses çıkışını test et"
            >
              <Volume2 className="w-3.5 h-3.5 text-teal-400" />
              <span>Test</span>
            </button>

            {/* Auto-read on question/card change */}
            <label className="inline-flex items-center gap-1.5 text-xs text-slate-300 bg-slate-800 border border-slate-700 px-2.5 py-1.5 rounded-xl cursor-pointer select-none">
              <input
                type="checkbox"
                checked={autoReadOnNavigate}
                onChange={(e) => setAutoReadOnNavigate(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-600 text-teal-500"
              />
              <span>Otomatik</span>
            </label>
          </div>
        </div>
      </div>
    </aside>
  );
};
