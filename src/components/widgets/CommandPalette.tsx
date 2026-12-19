import { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search, X } from 'lucide-react';
import { SEARCH_INDEX } from '../../data/searchIndex';
import { useHandbook } from '../../context/HandbookContext';
import { attachClosedByFallback, closeDialogSmoothly } from '../../utils/topLayer';

export function CommandPalette() {
  const { paletteOpen, setPaletteOpen } = useHandbook();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_INDEX.slice(0, 10);
    return SEARCH_INDEX.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.keywords.includes(q),
    ).slice(0, 12);
  }, [query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const activeEntry = results[selectedIndex];
    if (!activeEntry) return;
    document.getElementById(`cmd-opt-${activeEntry.id}`)?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex, results]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (paletteOpen) {
      if (!dialog.open) {
        dialog.showModal();
        setTimeout(() => inputRef.current?.focus(), 20);
      }
    } else if (dialog.open) {
      void closeDialogSmoothly(dialog);
    }
  }, [paletteOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleDismiss = () => {
      void closeDialogSmoothly(dialog).then(() => {
        setPaletteOpen(false);
        setQuery('');
      });
    };

    const onCancel = (e: Event) => {
      e.preventDefault();
      handleDismiss();
    };

    const onClose = () => {
      dialog.returnValue = '';
      setPaletteOpen(false);
      setQuery('');
    };

    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('close', onClose);
    const detachFallback = attachClosedByFallback(dialog, handleDismiss);

    return () => {
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('close', onClose);
      detachFallback();
    };
  }, [setPaletteOpen]);

  const jumpTo = (sectionId: string) => {
    void closeDialogSmoothly(dialogRef.current).then(() => {
      setPaletteOpen(false);
      setQuery('');
      const el = document.getElementById(sectionId);
      if (el) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        const heading = el.querySelector<HTMLElement>('h2') ?? el;
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    });
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      jumpTo(results[selectedIndex].sectionId);
    }
  };

  const activeOptionId = results[selectedIndex]
    ? `cmd-opt-${results[selectedIndex].id}`
    : undefined;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="cmd-palette-title"
      className="handbook-dialog w-full max-w-[620px]"
    >
      <div className="flex flex-col">
        <h1 id="cmd-palette-title" className="sr-only">
          Search SASTRA 101 handbook
        </h1>

        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={results.length > 0}
            aria-controls="cmd-palette-list"
            aria-activedescendant={activeOptionId}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder="Jump to any topic, rule, or building (e.g. Khaki, CUB, VKJ, Mess, Outing)…"
            aria-label="Search handbook topics and campus buildings"
            className="w-full rounded-md bg-transparent px-1 py-0.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
          <button
            type="button"
            onClick={() =>
              void closeDialogSmoothly(dialogRef.current).then(() => setPaletteOpen(false))
            }
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {results.length === 0
            ? `No handbook entries match ${query}.`
            : `${results.length} matching handbook entries.`}
        </p>

        <ul
          id="cmd-palette-list"
          role="listbox"
          aria-label="Search results"
          className="max-h-[380px] divide-y divide-[var(--border-subtle)] overflow-y-auto p-2"
        >
          {results.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
              No handbook entries match “{query}”. Try keywords like “hostel”, “CIA”, “TIFAC”, or
              “SPS”.
            </li>
          ) : (
            results.map((entry, idx) => {
              const active = idx === selectedIndex;
              return (
                <li
                  key={entry.id}
                  id={`cmd-opt-${entry.id}`}
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => jumpTo(entry.sectionId)}
                  className="flex cursor-pointer items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition"
                  style={{
                    background: active ? 'var(--accent-primary-soft)' : 'transparent',
                  }}
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-[var(--text-primary)]">
                      {entry.title}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-[var(--text-secondary)]">
                      {entry.summary}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 pt-0.5">
                    <span
                      className={`text-[11px] font-medium ${
                        active ? 'text-[var(--text-secondary)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {entry.chapter}
                    </span>
                    {active && (
                      <CornerDownLeft
                        className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-4 py-2 text-[11px] text-[var(--text-secondary)]">
          <span>Use ↑ ↓ arrows and Enter to jump</span>
          <span>Esc to close</span>
        </div>
      </div>
    </dialog>
  );
}
