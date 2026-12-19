import { Clock, Droplets, ExternalLink, ShieldCheck, Shirt, Sparkles } from 'lucide-react';
import {
  CHAPTERS,
  HOSTEL_MILK_SLOTS,
  LAUNDRY_OPTIONS,
  REFERENCE_IMAGES,
  REPO_LINKS,
} from '../../data/handbookData';
import { useHandbook } from '../../context/HandbookContext';
import { ChapterSection } from '../layout/ChapterSection';
import { TrackToggle } from '../widgets/TrackToggle';
import { ReferenceFigure } from '../widgets/ReferenceFigure';

export function Ch2HostelRules() {
  const { track } = useHandbook();

  return (
    <ChapterSection chapter={CHAPTERS[1]}>
      {/* Global Boys / Girls track switcher banner */}
      <div className="surface-well flex flex-wrap items-center justify-between gap-4 p-4 sm:px-5">
        <div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Viewing {track === 'boys' ? 'Boys' : 'Girls'} hostel rules &amp; room details
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            Switch tracks anytime — this also updates SAC Gym hours in Chapter 06.
          </p>
        </div>
        <TrackToggle />
      </div>

      {/* Allotment + Reference Photo / Drive Folder */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="surface-card flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
          <div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              Room allotment ({track === 'boys' ? 'Boys — 1st year inside hostels' : 'Girls hostels — SPS & RLV'})
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Room allotment is <strong className="text-[var(--text-primary)]">random</strong>.
              {track === 'boys'
                ? ' First-year boys are given Ahalya (4-sharing) or Arundhathi (2-sharing) inside hostel with a Grey ID card tag.'
                : ' First-year girls are allotted in SPS or RLV and can choose between 4-in-1 or 5-in-1 sharing rooms.'}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5">
                <span className="text-xs text-[var(--text-muted)]">Sharing options</span>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {track === 'boys' ? '4-sharing or 2-sharing' : '4-in-1 or 5-in-1'}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5">
                <span className="text-xs text-[var(--text-muted)]">First-year blocks</span>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {track === 'boys' ? 'Ahalya / Arundhathi (Grey tag)' : 'SPS or RLV'}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <a
                href={REPO_LINKS.hostelDrive}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-4 text-xs font-semibold text-[var(--accent-primary)] no-underline transition hover:bg-[var(--surface-elevated)]"
              >
                Hostel photos &amp; videos (all types)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Hot water &amp; hygiene:</strong>{' '}
            Available in common restrooms (first-year hostels have only common restrooms). Always
            bring your own bucket, mug, and personal toiletries.
          </p>
        </div>

        <div className="lg:col-span-5">
          {track === 'boys' ? (
            <div className="surface-card flex h-full flex-col justify-between p-5 sm:p-6">
              <div>
                <span className="mono-data rounded-md bg-[var(--accent-prestige-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-prestige-ink)]">
                  Updated gallery
                </span>
                <h3 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
                  All hostel types — photos &amp; videos
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  The upstream handbook moved boys and other hostel room tours into a shared Google
                  Drive folder covering Ahalya (4-sharing), Arundhathi (2-sharing), and more.
                </p>
              </div>
              <a
                href={REPO_LINKS.hostelDrive}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold no-underline transition hover:opacity-95"
                style={{
                  background: 'var(--accent-primary)',
                  color: 'var(--text-on-accent)',
                }}
              >
                Open Google Drive folder
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <ReferenceFigure image={REFERENCE_IMAGES.girlsHostel} />
          )}
        </div>
      </div>

      {/* Hostel Services: Laundry + Milk Timings */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="surface-card p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            Laundry options
          </div>
          <dl className="mt-4 divide-y divide-[var(--border-subtle)]">
            {LAUNDRY_OPTIONS.map((opt) => (
              <div key={opt.method} className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <div>
                  <dt className="text-sm font-semibold text-[var(--text-primary)]">{opt.method}</dt>
                  <dd className="mt-0.5 text-xs text-[var(--text-secondary)]">{opt.detail}</dd>
                </div>
                <span className="mono-data shrink-0 rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                  {opt.cost}
                </span>
              </div>
            ))}
          </dl>
        </div>

        <div className="surface-card p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <Droplets className="h-4 w-4 text-[var(--accent-prestige)]" aria-hidden="true" />
            Daily milk distribution timings
          </div>
          <ol className="mt-4 space-y-3">
            {HOSTEL_MILK_SLOTS.map((slot) => (
              <li
                key={slot.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-4 py-3"
              >
                <div>
                  <span className="block text-sm font-semibold text-[var(--text-primary)]">
                    {slot.label}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">{slot.note}</span>
                </div>
                <span className="mono-data text-xs font-semibold text-[var(--text-primary)]">
                  {slot.time}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Face Recognition, Dress Code, Outings & Leave */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* Biometric Roll Call & Dress Code */}
          <div className="surface-card p-5 sm:p-6">
            <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
              <Shirt className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              Face recognition roll call &amp; dress code
            </div>
            <p className="mt-2 text-xs font-medium text-[var(--accent-prestige-ink)]">
              First two weeks use manual attendance in the hostel before biometric facial
              recognition starts.
            </p>

            {track === 'boys' ? (
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                <li>
                  <strong className="text-[var(--text-primary)]">Biometric roll call:</strong>{' '}
                  Register daily between{' '}
                  <span className="mono-data text-[var(--text-primary)]">8:30 – 9:30 PM</span>.
                </li>
                <li>
                  <strong className="text-[var(--text-primary)]">Classes:</strong> Formal attire
                  required for academic hours.
                </li>
                <li>
                  <strong className="text-[var(--text-primary)]">Campus gate entry:</strong> Full
                  pants and shirt required when entering campus.
                </li>
                <li>
                  <strong className="text-[var(--text-primary)]">Inside campus:</strong> Shorts and
                  shirt are fine while roaming campus, except around the Temple area.
                </li>
                <li>
                  <strong className="text-[var(--text-primary)]">Inside hostels:</strong> Free to
                  wear whatever is comfortable.
                </li>
              </ul>
            ) : (
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                <li>
                  <strong className="text-[var(--text-primary)]">Biometric roll call:</strong>{' '}
                  Register daily between{' '}
                  <span className="mono-data text-[var(--text-primary)]">5:40 – 6:30 PM</span>{' '}
                  (returning before 6:00 PM avoids extra questioning).
                </li>
                <li>
                  <strong className="text-[var(--text-primary)]">Regular college days:</strong>{' '}
                  Mornings on campus have no restrictions; if going out past{' '}
                  <span className="mono-data text-[var(--text-primary)]">4:30 / 5:00 PM</span>, log
                  your details in the exit note and return before roll call.
                </li>
                <li>
                  <strong className="text-[var(--text-primary)]">Sundays (on-campus roaming):</strong>{' '}
                  Sign the exit and return note; must be back inside the hostel before{' '}
                  <span className="mono-data text-[var(--text-primary)]">4:30 PM</span>.
                </li>
              </ul>
            )}
          </div>

          {/* Outings & Leave Applications */}
          <div className="surface-card p-5 sm:p-6">
            <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
              <Clock className="h-4 w-4 text-[var(--status-success)]" aria-hidden="true" />
              Outings &amp; leave applications
            </div>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {track === 'boys' ? (
                <p className="m-0">
                  <strong className="text-[var(--text-primary)]">Weekend outings:</strong> Boys can
                  go out on weekends after signing the outing register and must return before the{' '}
                  <span className="mono-data text-[var(--text-primary)]">8:30 PM</span> roll call.
                </p>
              ) : (
                <ul className="m-0 space-y-1.5 pl-4 list-disc">
                  <li>
                    <strong className="text-[var(--text-primary)]">Outings:</strong> Not permitted
                    in the 1st semester; allowed from the 2nd semester onward (typically one Sunday
                    per month, approx.{' '}
                    <span className="mono-data text-[var(--text-primary)]">9:30 AM – 4:30 PM</span>
                    ).
                  </li>
                  <li>Must apply through the portal; travel is permitted within Thanjavur.</li>
                  <li>
                    <strong className="text-[var(--text-primary)]">Going home:</strong> Requires all
                    three — a written letter (format available in the hostel), facial recognition
                    scan, and portal application.
                  </li>
                </ul>
              )}

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                  <ShieldCheck className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  Leave approval sequence
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Submit your first two leaves via the{' '}
                  <a
                    href={REPO_LINKS.swi}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 font-semibold text-[var(--accent-primary)] no-underline hover:underline"
                  >
                    Student Web Interface (SWI)
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  . Any further leaves require contacting{' '}
                  <strong className="text-[var(--text-primary)]">DOSA</strong> directly.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ReferenceFigure image={REFERENCE_IMAGES.dressCode} aspectClass="aspect-[4/5]" />
        </div>
      </div>
    </ChapterSection>
  );
}
