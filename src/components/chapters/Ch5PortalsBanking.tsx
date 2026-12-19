import {
  BadgeCheck,
  ExternalLink,
  FolderKanban,
  Landmark,
  Laptop,
  Mail,
  Smartphone,
} from 'lucide-react';
import { CHAPTERS, CUB_STEPS, REPO_LINKS } from '../../data/handbookData';
import { ChapterSection } from '../layout/ChapterSection';

export function Ch5PortalsBanking() {
  return (
    <ChapterSection chapter={CHAPTERS[4]}>
      {/* Laptop, Phone & Study Materials */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="surface-card p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <Laptop className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            Laptop &amp; phone policy
          </div>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            <div>
              <p className="font-semibold text-[var(--text-primary)]">Do you need a laptop?</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                <li>
                  <strong className="text-[var(--text-primary)]">Not compulsory</strong> in the 1st
                  year.
                </li>
                <li>C and C++ can be practiced during lab sessions or via mobile compilers.</li>
                <li>
                  <strong className="text-[var(--text-primary)]">Engineering Graphics</strong> uses{' '}
                  <strong className="text-[var(--text-primary)]">FreeCAD</strong> — any laptop
                  that runs a browser smoothly can handle it, though lab hours alone are sufficient
                  for most students.
                </li>
              </ul>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-3.5">
              <p className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                <Smartphone className="h-3.5 w-3.5 text-[var(--accent-prestige)]" aria-hidden="true" />
                Classroom phone policy
              </p>
              <p className="mt-1">
                Phones are allowed in class but must remain on{' '}
                <strong className="text-[var(--text-primary)]">silent</strong>. Use them only when
                faculty permits — misuse can result in confiscation.
              </p>
            </div>
          </div>
        </div>

        <div className="surface-card flex flex-col justify-between p-5 sm:p-6 lg:col-span-6">
          <div>
            <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
              <FolderKanban className="h-4 w-4 text-[var(--status-success)]" aria-hidden="true" />
              Study material &amp; student apps
            </div>
            <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              <li>
                <strong className="text-[var(--text-primary)]">Google Classroom:</strong> Used by
                most faculty — always log in using your official{' '}
                <span className="mono-data text-[var(--text-primary)]">@sastra.ac.in</span> college
                email.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Material Hub:</strong> Student-run
                repository for notes, slides, and past papers.
              </li>
            </ul>

            <div className="mt-4">
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                Recommended Android apps
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {[
                  { name: 'Sastranet', note: 'Newer app with broad features' },
                  { name: 'Studentverse', note: 'Campus utilities' },
                  { name: 'Sastra Home', note: 'Study materials & updates' },
                ].map((app) => (
                  <div
                    key={app.name}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3"
                  >
                    <span className="block text-xs font-semibold text-[var(--text-primary)]">
                      {app.name}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[var(--text-secondary)]">
                      {app.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            <a
              href={REPO_LINKS.materialHub}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] no-underline hover:underline"
            >
              Open Material Hub (sastranet.sastra.edu/materialhub)
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#apps-and-hub"
              className="text-xs font-semibold text-[var(--text-secondary)] no-underline hover:text-[var(--accent-primary)] hover:underline"
            >
              Install student apps
            </a>
          </div>
        </div>
      </div>

      {/* SWI, College Email, and ABC ID */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="surface-card p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              SWI Portal
            </h3>
            <span className="mono-data rounded-md bg-[var(--accent-primary-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-primary)]">
              ~2 weeks
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            Student Web Interface access opens roughly two weeks after joining. Essential for:
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {['Marks', 'Attendance', 'Feedback', 'Fee payment', 'Hall tickets'].map((item) => (
              <li
                key={item}
                className="rounded-md bg-[var(--surface-subtle)] px-2 py-1 text-xs font-medium text-[var(--text-primary)]"
              >
                {item}
              </li>
            ))}
          </ul>
          <a
            href={REPO_LINKS.swi}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] no-underline hover:underline"
          >
            webstream.sastra.edu/sastrapwi
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <h3 className="text-base font-semibold text-[var(--text-primary)]">College Email</h3>
          </div>
          <p className="mono-data mt-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-xs text-[var(--text-primary)]">
            registernumber@sastra.ac.in
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
            Default password is usually your <strong className="text-[var(--text-primary)]">date of birth (DOB)</strong>. Use this email for Google Classroom, TIFAC Wi-Fi, and ABC ID creation.
          </p>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-[var(--status-success)]" aria-hidden="true" />
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              ABC ID (Academic Bank)
            </h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            Create via the official ABC Portal using your{' '}
            <strong className="text-[var(--text-primary)]">college email ID</strong> and{' '}
            <strong className="text-[var(--text-primary)]">Aadhaar-linked mobile</strong>. Never
            share credentials or OTPs — it is your permanent academic record.
          </p>
          <a
            href={REPO_LINKS.abcGuide}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] no-underline hover:underline"
          >
            Step-by-step ABC ID Guide (PDF)
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* CUB Banking Setup — Ordered Sequential Stepper (1 -> 4) */}
      <div className="surface-card p-5 sm:p-6">
        <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
          <Landmark className="h-4 w-4 text-[var(--accent-prestige)]" aria-hidden="true" />
          City Union Bank (CUB) onboarding sequence
        </h3>
        <p className="mt-1 max-w-[62ch] text-sm text-[var(--text-secondary)]">
          Follow these four steps in order once you receive your CUB account envelope on campus.
        </p>

        <ol className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {CUB_STEPS.map((item) => (
            <li
              key={item.step}
              className="relative rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4"
            >
              <span
                className="mono-data inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold"
                style={{
                  background: 'var(--accent-primary)',
                  color: 'var(--text-on-accent)',
                }}
              >
                {item.step}
              </span>
              <h4 className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
                {item.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </ChapterSection>
  );
}
