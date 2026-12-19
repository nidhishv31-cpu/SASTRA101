import { CheckCircle2, ExternalLink } from 'lucide-react';
import { CHAPTERS, REPO_LINKS } from '../../data/handbookData';
import { useHandbook } from '../../context/HandbookContext';

export function ChapterRail() {
  const { activeChapter, checkedIds, totalChecklistCount } = useHandbook();
  const pct = Math.round((checkedIds.length / totalChecklistCount) * 100);

  return (
    <aside className="hidden xl:block" aria-label="Handbook navigation and quick links">
      <div className="sticky top-24 space-y-6">
        <nav aria-labelledby="rail-chapters-label" className="space-y-1">
          <p
            id="rail-chapters-label"
            className="mb-2.5 px-3 text-xs font-semibold text-[var(--text-muted)]"
          >
            Handbook chapters
          </p>
          <ul className="space-y-0.5">
            {CHAPTERS.map((ch) => {
              const isActive = activeChapter === ch.id;
              return (
                <li key={ch.id}>
                  <a
                    href={`#${ch.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className="group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm no-underline transition"
                    style={{
                      background: isActive ? 'var(--accent-primary-soft)' : 'transparent',
                      color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      fontWeight: isActive ? 600 : 500,
                    }}
                  >
                    <span
                      className="h-4 w-0.5 rounded-full transition-opacity"
                      style={{
                        background: 'var(--accent-primary)',
                        opacity: isActive ? 1 : 0,
                      }}
                      aria-hidden="true"
                    />
                    <span className="mono-data text-xs text-[var(--text-muted)]">{ch.number}</span>
                    <span className="truncate">{ch.shortTitle}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Live packing summary widget */}
        <div className="surface-card p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--status-success)]" aria-hidden="true" />
              Packing list
            </span>
            <span className="mono-data text-[var(--text-primary)]">
              {checkedIds.length}/{totalChecklistCount}
            </span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
            <div
              className="h-full rounded-full motion-safe:transition-all motion-safe:duration-300"
              style={{
                width: `${pct}%`,
                background: 'var(--status-success)',
              }}
            />
          </div>
          <a
            href="#before-arrival"
            className="mt-3 inline-block text-xs font-medium text-[var(--accent-primary)] no-underline hover:underline"
          >
            Jump to checklist
          </a>
        </div>

        {/* Official & Student Quick Links */}
        <div className="surface-well space-y-2 p-4">
          <p className="text-xs font-semibold text-[var(--text-muted)]">Direct portals</p>
          <ul className="space-y-1.5 text-xs">
            {[
              { label: 'SASTRA Academic Calendar', href: REPO_LINKS.academicCalendar },
              { label: 'Student Web Interface', href: REPO_LINKS.swi },
              { label: 'Campus GPS (locate)', href: REPO_LINKS.locate },
              { label: 'Material Hub', href: REPO_LINKS.materialHub },
              { label: 'Sastra4you GPA Tool', href: REPO_LINKS.sastra4you },
              { label: 'Website GitHub Repo', href: REPO_LINKS.siteRepo },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-md py-1 text-[var(--text-secondary)] no-underline transition hover:text-[var(--accent-primary)]"
                >
                  <span>{item.label}</span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-65" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
