import React from 'react';
import { Volume2, Pause, Play, Square } from 'lucide-react';
import { SpeechTrack } from '../utils/speechUtils';
import { useSpeech } from '../context/SpeechContext';

interface SpeakButtonProps {
  track: SpeechTrack;
  label?: string;
  activeLabel?: string;
  variant?: 'default' | 'primary' | 'amber' | 'dark' | 'subtle';
  size?: 'xs' | 'sm';
  showStopWhenActive?: boolean;
  onClickExtra?: (e: React.MouseEvent) => void;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({
  track,
  label = 'Sesli Dinle',
  activeLabel,
  variant = 'default',
  size = 'xs',
  showStopWhenActive = false,
  onClickExtra
}) => {
  const { activeTrack, isPlaying, isPaused, playTrack, stopSpeech } = useSpeech();

  const isThisTrackActive = activeTrack?.id === track.id;
  const isThisPlaying = isThisTrackActive && isPlaying;
  const isThisPaused = isThisTrackActive && isPaused;

  const sizeClasses =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs font-semibold gap-1.5 rounded-lg'
      : 'px-2.5 py-1.5 text-xs font-semibold gap-1.5 rounded-lg';

  let colorClasses =
    'bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200';
  if (variant === 'primary') {
    colorClasses = 'bg-sky-700 hover:bg-sky-800 text-white border border-sky-700';
  } else if (variant === 'amber') {
    colorClasses =
      'bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300';
  } else if (variant === 'dark') {
    colorClasses =
      'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700';
  } else if (variant === 'subtle') {
    colorClasses =
      'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200/80';
  }

  if (isThisPlaying) {
    colorClasses =
      'bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-700 shadow-xs';
  } else if (isThisPaused) {
    colorClasses =
      'bg-amber-600 hover:bg-amber-700 text-white border border-amber-600 shadow-xs';
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onClickExtra) onClickExtra(e);
    playTrack(track);
  };

  const handleStop = (e: React.MouseEvent) => {
    e.stopPropagation();
    stopSpeech();
  };

  return (
    <span className="inline-flex items-center gap-1">
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={isThisPlaying}
        className={`no-print inline-flex items-center transition-colors whitespace-nowrap shrink-0 cursor-pointer ${sizeClasses} ${colorClasses}`}
      >
        {isThisPlaying ? (
          <>
            <Pause className="w-3.5 h-3.5 shrink-0" />
            <span>{activeLabel ?? 'Duraklat (Okunuyor...)'}</span>
          </>
        ) : isThisPaused ? (
          <>
            <Play className="w-3.5 h-3.5 shrink-0" />
            <span>Devam Et</span>
          </>
        ) : (
          <>
            <Volume2 className="w-3.5 h-3.5 shrink-0" />
            <span>{label}</span>
          </>
        )}
      </button>

      {showStopWhenActive && isThisTrackActive && (
        <button
          type="button"
          onClick={handleStop}
          aria-label="Sesli okumayı durdur"
          className="no-print inline-flex items-center gap-1 px-2 py-1.5 text-xs font-semibold text-red-800 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors cursor-pointer"
        >
          <Square className="w-3 h-3 fill-red-700 text-red-700" />
          <span>Durdur</span>
        </button>
      )}
    </span>
  );
};
