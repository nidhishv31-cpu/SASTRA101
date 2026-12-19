import { ExternalLink, GitPullRequest, Heart } from 'lucide-react';
import { REPO_LINKS } from '../../data/handbookData';

export function ColophonFooter() {
  return (
    <footer className="mt-20 border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-display text-2xl font-medium text-[var(--text-primary)]">
              SASTRA 101
            </p>
            <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              An unofficial, community-maintained freshman handbook built from the open-source{' '}
              <code className="mono-data text-xs">lonepo/SASTRA101</code> repository. Verify
              official dates, circulars, and policies with SASTRA Deemed University administration.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
              Made with <Heart className="h-3.5 w-3.5 text-[var(--status-danger)]" aria-hidden="true" />{' '}
              by Gautam &amp; the HOLA FRESHERS group · MIT License (2025)
            </p>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 md:col-span-5 md:items-end">
            <div className="flex flex-wrap gap-2.5">
              <a
                href={REPO_LINKS.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 text-xs font-semibold text-[var(--text-primary)] no-underline transition hover:bg-[var(--surface-canvas)]"
              >
                <GitPullRequest className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                Suggest an edit (Pull Request)
                <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              If this handbook helped you settle in, star the original repository on GitHub.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
