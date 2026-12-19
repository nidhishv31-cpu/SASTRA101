import { BedDouble, ExternalLink, ShoppingBag } from 'lucide-react';
import { CHAPTERS, PROVIDED_FURNITURE, REPO_LINKS } from '../../data/handbookData';
import { ChapterSection } from '../layout/ChapterSection';
import { PackingChecklist } from '../widgets/PackingChecklist';

export function Ch1BeforeArrival() {
  return (
    <ChapterSection chapter={CHAPTERS[0]}>
      {/* Reopening & Calendar strip */}
      <div className="surface-card flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
        <div className="max-w-[56ch]">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            B.Tech College Reopening — August 1, 2025
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
            Originals are collected during admission, so carry plenty of photocopies for day-to-day
            requirements. Check the official academic calendar for semester dates and CIA schedules.
          </p>
        </div>
        <a
          href={REPO_LINKS.academicCalendar}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-4 text-sm font-semibold no-underline transition hover:opacity-95"
          style={{
            background: 'var(--accent-primary)',
            color: 'var(--text-on-accent)',
          }}
        >
          Academic Calendar 2025–26
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Interactive Packing & Document Checklist */}
      <PackingChecklist />

      {/* Provided Furniture + On-Campus Shops */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="surface-well p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <BedDouble className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            Provided in every hostel room
          </div>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Hostel rooms come furnished with only these four basics — everything else you bring or
            buy locally:
          </p>
          <ul className="mt-3.5 flex flex-wrap gap-2">
            {PROVIDED_FURNITURE.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-[var(--border-card)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-well p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <ShoppingBag className="h-4 w-4 text-[var(--accent-prestige)]" aria-hidden="true" />
            Buying after arrival on campus
          </div>
          <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            <li>
              Shops inside <strong className="text-[var(--text-primary)]">Hostels</strong>,{' '}
              <strong className="text-[var(--text-primary)]">SPS</strong>, and{' '}
              <strong className="text-[var(--text-primary)]">Gurunath Stores</strong> (Vignana
              Vihar) stock snacks, stationery, buckets, and 3×6 bedding.
            </li>
            <li>
              Notebooks do not need to be carried from home. Lab manuals and record notebooks can be
              bought at <strong className="text-[var(--text-primary)]">Gurunath</strong> and{' '}
              <strong className="text-[var(--text-primary)]">Vani Vihar</strong> as instructed by
              faculty.
            </li>
            <li>You are not limited to bare essentials — bring whatever makes your stay comfortable.</li>
          </ul>
        </div>
      </div>
    </ChapterSection>
  );
}
