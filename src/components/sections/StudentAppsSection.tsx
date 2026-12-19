import { BookMarked, ExternalLink, GitBranch, MessageSquarePlus, Smartphone } from 'lucide-react';
import { REPO_LINKS, STUDENT_APPS } from '../../data/handbookData';

function GooglePlayIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#34A853"
        d="M3.609 1.814L13.792 12 3.61 22.186a1.99 1.99 0 0 1-.61-1.43V3.244c0-.56.23-1.066.609-1.43Z"
      />
      <path
        fill="#4285F4"
        d="M17.207 8.586L13.792 12l3.415 3.414 3.854-2.188a1.42 1.42 0 0 0 0-2.452l-3.854-2.188Z"
      />
      <path
        fill="#FBBC04"
        d="M3.61 22.186L13.792 12l3.415 3.414-12.31 6.988a1.97 1.97 0 0 1-1.287-.216Z"
      />
      <path
        fill="#EA4335"
        d="M17.207 8.586L4.897 1.598a1.97 1.97 0 0 0-1.288.216L13.792 12l3.415-3.414Z"
      />
    </svg>
  );
}

function AppleStoreIcon() {
  return (
    <svg className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.13-.98.04-2.17.65-2.87 1.48-.62.72-1.17 1.9-1.02 3.02 1.1.09 2.2-.55 2.88-1.37Z" />
    </svg>
  );
}

export function StudentAppsSection() {
  return (
    <section
      id="apps-and-hub"
      aria-labelledby="apps-and-hub-heading"
      className="scroll-mt-24 pt-14 pb-6"
    >
      <div
        data-chapter-rule
        className="mb-8 h-px w-full"
        style={{ background: 'var(--border-strong)' }}
        aria-hidden="true"
      />

      <header className="mb-8 max-w-[68ch]">
        <div className="mb-2 flex items-center gap-2.5 text-sm font-medium text-[var(--accent-prestige-ink)]">
          <span className="mono-data rounded-md bg-[var(--accent-prestige-soft)] px-2 py-0.5 text-xs font-semibold">
            Student ecosystem
          </span>
        </div>
        <h2
          id="apps-and-hub-heading"
          className="font-display font-medium tracking-[-0.02em] text-[var(--text-primary)]"
          style={{ fontSize: 'var(--text-display)', lineHeight: 1.12 }}
        >
          Student-managed apps &amp; Material Hub
        </h2>
        <p
          className="mt-3 text-[var(--text-secondary)]"
          style={{ fontSize: 'var(--text-lead)', lineHeight: 1.55 }}
        >
          These mobile apps are built and managed by SASTRA students and community contributors.
          Install them directly from Google Play or the Apple App Store.
        </p>
      </header>

      <div className="space-y-6">
        {/* Highlighted Material Hub Banner */}
        <div className="surface-card flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
          <div className="flex max-w-[60ch] items-start gap-3.5">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{
                background: 'var(--accent-primary-soft)',
                color: 'var(--accent-primary)',
              }}
            >
              <BookMarked className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Material Hub — Updated Web Portal
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                Student-run repository for lecture notes, slides, and past exam papers. Now hosted
                at{' '}
                <span className="mono-data text-xs text-[var(--text-primary)]">
                  sastranet.sastra.edu/materialhub
                </span>{' '}
                (replacing the old Linktree link).
              </p>
            </div>
          </div>

          <a
            href={REPO_LINKS.materialHub}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-4 text-sm font-semibold no-underline transition hover:opacity-95"
            style={{
              background: 'var(--accent-primary)',
              color: 'var(--text-on-accent)',
            }}
          >
            Open Material Hub
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* All 5 Student Apps Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {STUDENT_APPS.map((app) => (
            <article
              key={app.id}
              className="surface-card flex flex-col justify-between gap-4 p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
                    <Smartphone
                      className="h-4 w-4 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    {app.name}
                  </h3>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{
                      background: app.inOriginalRepo
                        ? 'var(--status-success-soft)'
                        : 'var(--accent-prestige-soft)',
                      color: app.inOriginalRepo
                        ? 'var(--status-success)'
                        : 'var(--accent-prestige-ink)',
                    }}
                  >
                    {app.inOriginalRepo ? 'In SASTRA 101 guide' : 'Student-managed'}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {app.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={app.androidUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--surface-subtle)] px-3.5 text-xs font-semibold text-[var(--text-primary)] no-underline transition hover:border-[var(--border-strong)] hover:bg-[var(--surface-canvas)]"
                >
                  <GooglePlayIcon />
                  <span>Google Play</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>

                {app.iosUrl && (
                  <a
                    href={app.iosUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--surface-subtle)] px-3.5 text-xs font-semibold text-[var(--text-primary)] no-underline transition hover:border-[var(--border-strong)] hover:bg-[var(--surface-canvas)]"
                  >
                    <AppleStoreIcon />
                    <span>App Store</span>
                    <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Public Website Repo — Feedback & Change Requests */}
        <div className="surface-well flex flex-wrap items-center justify-between gap-4 p-5 sm:px-6">
          <div className="max-w-[58ch]">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <MessageSquarePlus className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              Found an outdated detail or want to suggest a change?
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              This website&apos;s source repository is public. Open an issue or submit a pull
              request on GitHub to report corrections, new student apps, or updated campus rules.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={REPO_LINKS.siteIssues}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold no-underline transition hover:opacity-95"
              style={{
                background: 'var(--accent-primary)',
                color: 'var(--text-on-accent)',
              }}
            >
              Report / suggest a change
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={REPO_LINKS.siteRepo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 text-xs font-semibold text-[var(--text-primary)] no-underline transition hover:bg-[var(--surface-canvas)]"
            >
              <GitBranch className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              View site GitHub repo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
