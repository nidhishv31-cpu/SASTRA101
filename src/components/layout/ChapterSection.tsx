import React from 'react';
import { ChapterMeta } from '../../data/handbookData';

interface ChapterSectionProps {
  chapter: ChapterMeta;
  children: React.ReactNode;
}

export function ChapterSection({ chapter, children }: ChapterSectionProps) {
  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-heading`}
      className="scroll-mt-24 pt-14 pb-6 first:pt-6"
    >
      <div
        data-chapter-rule
        className="mb-8 h-px w-full"
        style={{ background: 'var(--border-strong)' }}
        aria-hidden="true"
      />

      <header className="mb-8 max-w-[66ch]">
        <div className="mb-2 flex items-center gap-2.5 text-sm font-medium text-[var(--accent-prestige-ink)]">
          <span className="mono-data rounded-md bg-[var(--accent-prestige-soft)] px-2 py-0.5 text-xs font-semibold">
            Chapter {chapter.number}
          </span>
        </div>
        <h2
          id={`${chapter.id}-heading`}
          className="font-display font-medium tracking-[-0.02em] text-[var(--text-primary)]"
          style={{ fontSize: 'var(--text-display)', lineHeight: 1.12 }}
        >
          {chapter.title}
        </h2>
        <p
          className="mt-3 text-[var(--text-secondary)]"
          style={{ fontSize: 'var(--text-lead)', lineHeight: 1.55 }}
        >
          {chapter.subtitle}
        </p>
      </header>

      <div className="space-y-8">{children}</div>
    </section>
  );
}
