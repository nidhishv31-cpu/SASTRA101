import { useRef } from 'react';
import { useHandbook } from '../../context/HandbookContext';

interface TrackToggleProps {
  compact?: boolean;
}

export function TrackToggle({ compact = false }: TrackToggleProps) {
  const { track, setTrack } = useHandbook();
  const boysRef = useRef<HTMLButtonElement | null>(null);
  const girlsRef = useRef<HTMLButtonElement | null>(null);

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (
      e.key === 'ArrowRight' ||
      e.key === 'ArrowDown' ||
      e.key === 'ArrowLeft' ||
      e.key === 'ArrowUp'
    ) {
      e.preventDefault();
      const next = track === 'boys' ? 'girls' : 'boys';
      setTrack(next);
      (next === 'boys' ? boysRef.current : girlsRef.current)?.focus();
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Select hostel and gym rules track"
      className={`relative inline-grid grid-cols-2 rounded-xl border border-[var(--border-card)] bg-[var(--surface-subtle)] p-1 ${
        compact ? 'text-xs' : 'text-sm'
      }`}
    >
      {/* Sliding active thumb */}
      <span
        aria-hidden="true"
        className="track-thumb pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg bg-[var(--surface-elevated)] shadow-xs"
        style={{
          border: '1px solid var(--border-card)',
          transform: track === 'girls' ? 'translateX(100%)' : 'translateX(0)',
        }}
      />

      <button
        ref={boysRef}
        type="button"
        role="radio"
        aria-checked={track === 'boys'}
        tabIndex={track === 'boys' ? 0 : -1}
        onClick={() => setTrack('boys')}
        onKeyDown={onKeyDown}
        className={`relative z-10 cursor-pointer rounded-lg font-semibold transition-colors ${
          compact ? 'px-3 py-1.5' : 'px-4 py-2'
        }`}
        style={{
          color: track === 'boys' ? 'var(--accent-primary)' : 'var(--text-secondary)',
        }}
      >
        Boys track
      </button>

      <button
        ref={girlsRef}
        type="button"
        role="radio"
        aria-checked={track === 'girls'}
        tabIndex={track === 'girls' ? 0 : -1}
        onClick={() => setTrack('girls')}
        onKeyDown={onKeyDown}
        className={`relative z-10 cursor-pointer rounded-lg font-semibold transition-colors ${
          compact ? 'px-3 py-1.5' : 'px-4 py-2'
        }`}
        style={{
          color: track === 'girls' ? 'var(--accent-primary)' : 'var(--text-secondary)',
        }}
      >
        Girls track
      </button>
    </div>
  );
}
