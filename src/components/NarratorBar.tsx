import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import type { NarratorStatus } from '../hooks/useNarrator';

interface NarratorBarProps {
  status: NarratorStatus;
  activeId: string | null;
  targetId: string;
  label: string;
  rate: number;
  errorMessage?: string | null;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onReplay: () => void;
  onRateChange: (rate: number) => void;
  compact?: boolean;
}

const RATES = [
  { label: '0.85x', value: 0.85 },
  { label: '0.96x', value: 0.96 },
  { label: '1.1x', value: 1.1 },
];

export function NarratorBar({
  status,
  activeId,
  targetId,
  label,
  rate,
  errorMessage,
  onPlay,
  onPause,
  onResume,
  onStop,
  onReplay,
  onRateChange,
  compact = false,
}: NarratorBarProps) {
  const isCurrent = activeId === targetId;
  const isPlaying = isCurrent && status === 'playing';
  const isPaused = isCurrent && status === 'paused';

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-700/70 bg-slate-900/70 ${
        compact ? 'px-3 py-2' : 'px-3.5 py-2.5'
      }`}
    >
      <div className="flex min-w-0 items-center gap-2">
        <Volume2 className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
        <span className="truncate text-xs font-medium text-slate-300">
          {isPlaying
            ? `Sedang membacakan: ${label}`
            : isPaused
              ? `Dijeda: ${label}`
              : `Narator: ${label}`}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {!isPlaying && !isPaused && (
          <button
            type="button"
            onClick={onPlay}
            disabled={status === 'unsupported'}
            aria-label={`Putar narator ${label}`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-cyan-500/15 px-2.5 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25 focus-visible:outline-2 focus-visible:outline-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            Putar
          </button>
        )}

        {isPlaying && (
          <button
            type="button"
            onClick={onPause}
            aria-label={`Jeda narator ${label}`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-500/15 px-2.5 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/25 focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            Jeda
          </button>
        )}

        {isPaused && (
          <button
            type="button"
            onClick={onResume}
            aria-label={`Lanjutkan narator ${label}`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-500/15 px-2.5 py-1.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            Lanjutkan
          </button>
        )}

        {(isPlaying || isPaused) && (
          <button
            type="button"
            onClick={onStop}
            aria-label={`Berhenti narator ${label}`}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg bg-rose-500/15 px-2.5 py-1.5 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/25 focus-visible:outline-2 focus-visible:outline-rose-400"
          >
            <Square className="h-3 w-3" aria-hidden="true" />
            Berhenti
          </button>
        )}

        <button
          type="button"
          onClick={onReplay}
          disabled={status === 'unsupported'}
          aria-label={`Ulangi narator ${label}`}
          className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Ulangi
        </button>

        <div
          className="ml-0.5 flex items-center rounded-lg border border-slate-700/80 bg-slate-950/60 p-0.5"
          role="group"
          aria-label="Kecepatan narator"
        >
          {RATES.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onRateChange(item.value)}
              className={`rounded-md px-1.5 py-1 font-mono text-[11px] tabular-nums transition-colors ${
                Math.abs(rate - item.value) < 0.01
                  ? 'bg-cyan-500/20 font-semibold text-cyan-200'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {errorMessage && (
        <p className="w-full text-[11px] text-amber-300/90" role="status">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
