import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { CHECKLIST_CATEGORIES, CHECKLIST_ITEMS } from '../../data/handbookData';
import { useHandbook } from '../../context/HandbookContext';

type CategoryFilter = (typeof CHECKLIST_CATEGORIES)[number]['id'];

export function PackingChecklist() {
  const { checkedIds, toggleCheckItem, resetChecklist, totalChecklistCount } = useHandbook();
  const [category, setCategory] = useState<CategoryFilter>('all');

  const filtered =
    category === 'all'
      ? CHECKLIST_ITEMS
      : CHECKLIST_ITEMS.filter((item) => item.category === category);

  const completedCount = checkedIds.length;
  const percentage = Math.round((completedCount / totalChecklistCount) * 100);
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="surface-card overflow-hidden">
      {/* Header with SVG progress ring */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] p-5 sm:p-6">
        <div className="flex items-center gap-4">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="var(--surface-subtle)"
                strokeWidth="5"
              />
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="var(--status-success)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-300"
              />
            </svg>
            <span className="mono-data absolute text-xs font-semibold text-[var(--text-primary)]">
              {percentage}%
            </span>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              Interactive packing &amp; document checklist
            </h3>
            <p className="mt-0.5 text-sm text-[var(--text-secondary)]" aria-live="polite">
              {completedCount} of {totalChecklistCount} items ready — saved automatically on this
              device.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetChecklist}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-card)] bg-[var(--surface-subtle)] px-3 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Clear all
        </button>
      </div>

      {/* Category filter buttons */}
      <div
        role="group"
        aria-label="Filter checklist by category"
        className="flex flex-wrap gap-1.5 border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-5 py-3 sm:px-6"
      >
        {CHECKLIST_CATEGORIES.map((tab) => {
          const isSelected = category === tab.id;
          const count =
            tab.id === 'all'
              ? CHECKLIST_ITEMS.length
              : CHECKLIST_ITEMS.filter((i) => i.category === tab.id).length;

          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setCategory(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                isSelected ? 'shadow-xs' : 'shadow-none'
              }`}
              style={{
                background: isSelected ? 'var(--surface-elevated)' : 'transparent',
                color: isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)',
                border: isSelected ? '1px solid var(--border-card)' : '1px solid transparent',
              }}
            >
              <span>{tab.label}</span>
              <span className="mono-data text-[11px] text-[var(--text-muted)]">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Checklist items */}
      <ul className="divide-y divide-[var(--border-subtle)] p-2 sm:p-3">
        {filtered.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <li key={item.id}>
              <label className="flex cursor-pointer items-start gap-3.5 rounded-xl px-3 py-3 transition hover:bg-[var(--surface-subtle)]">
                <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCheckItem(item.id)}
                    className="peer sr-only"
                  />
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-md border transition peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent-primary)]"
                    style={{
                      background: checked ? 'var(--status-success)' : 'var(--surface-elevated)',
                      borderColor: checked ? 'var(--status-success)' : 'var(--border-input)',
                    }}
                    aria-hidden="true"
                  >
                    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="var(--text-on-accent)"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`check-stroke ${checked ? 'check-stroke--checked' : ''}`}
                      />
                    </svg>
                  </span>
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-sm font-medium transition ${
                        checked
                          ? 'text-[var(--text-muted)] line-through'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {item.label}
                    </span>
                    {item.essential && !checked && (
                      <span className="rounded-md bg-[var(--accent-prestige-soft)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--accent-prestige-ink)]">
                        Priority
                      </span>
                    )}
                  </span>
                  {item.detail && (
                    <span className="mt-0.5 block text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.detail}
                    </span>
                  )}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
