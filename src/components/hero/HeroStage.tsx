import { useRef } from 'react';
import { Calendar, CheckSquare, Compass, FileText, MapPin, ShieldAlert } from 'lucide-react';
import { REPO_LINKS } from '../../data/handbookData';
import { useHandbook } from '../../context/HandbookContext';
import { useGsapHero } from '../../hooks/useGsapHero';

export function HeroStage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const passRef = useRef<HTMLDivElement | null>(null);
  const { checkedIds, totalChecklistCount, track } = useHandbook();

  useGsapHero(heroRef, passRef);

  const packedPercent = Math.round((checkedIds.length / totalChecklistCount) * 100);

  return (
    <section
      id="top"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      {/* Subtle architectural perspective grid */}
      <div className="hero-grid-stage" aria-hidden="true">
        <div className="hero-grid-plane" />
      </div>

      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-4 pt-12 pb-16 sm:px-6 md:pt-16 md:pb-20 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left editorial masthead */}
        <div className="space-y-6 lg:col-span-7">
          <div
            data-hero-stagger
            className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--surface-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-xs"
          >
            <Calendar className="h-3.5 w-3.5 text-[var(--accent-prestige)]" aria-hidden="true" />
            <span>B.Tech reopening: August 1, 2025</span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">
              |
            </span>
            <a
              href={REPO_LINKS.academicCalendar}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[var(--accent-primary)] no-underline hover:underline"
            >
              SASTRA Academic Calendar
            </a>
          </div>

          <h1
            id="hero-heading"
            data-hero-stagger
            className="font-display font-medium tracking-[-0.025em] text-[var(--text-primary)]"
            style={{ fontSize: 'var(--text-hero)', lineHeight: 1.05 }}
          >
            SASTRA 101: The student field guide to Thanjavur campus.
          </h1>

          <p
            data-hero-stagger
            className="max-w-[58ch] text-[var(--text-secondary)]"
            style={{ fontSize: 'var(--text-lead)', lineHeight: 1.58 }}
          >
            Everything incoming B.Tech freshers actually need — from admission documents and
            hostel roll-call rules to the 33-location campus directory, 1st-semester subjects, Khaki
            lab uniforms, 75% per-course attendance rules, CUB banking, and campus culture.
          </p>

          <div data-hero-stagger className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#before-arrival"
              className="inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold no-underline shadow-sm transition hover:opacity-95"
              style={{
                background: 'var(--accent-primary)',
                color: 'var(--text-on-accent)',
              }}
            >
              <CheckSquare className="h-4 w-4" aria-hidden="true" />
              Open packing checklist
            </a>
            <a
              href="#campus-map"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 text-sm font-semibold text-[var(--text-primary)] no-underline transition hover:bg-[var(--surface-subtle)]"
            >
              <Compass className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              Explore campus directory
            </a>
            <a
              href="#academics"
              className="inline-flex h-11 items-center gap-2 rounded-xl px-3.5 text-sm font-semibold text-[var(--accent-primary)] no-underline hover:underline"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              SGPA &amp; 75% rule
            </a>
          </div>

          {/* Unofficial student disclaimer */}
          <div
            data-hero-stagger
            className="flex max-w-[60ch] items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]"
          >
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-prestige-ink)]"
              aria-hidden="true"
            />
            <p className="m-0">
              <strong className="font-semibold text-[var(--text-primary)]">
                Unofficial student handbook.
              </strong>{' '}
              Compiled from student experiences by Gautam &amp; the HOLA FRESHERS group and subject
              to change. Reference photos of people in the source repository were generated with AI.
            </p>
          </div>
        </div>

        {/* Right: Signature 3D Floating Orientation Pass */}
        <div className="pass-perspective flex justify-center lg:col-span-5 lg:justify-end">
          <div
            ref={passRef}
            role="region"
            aria-label="SASTRA 101 interactive orientation pass summary"
            className="orientation-pass w-full max-w-[390px] p-6 sm:p-7"
          >
            <div className="orientation-pass__sheen" aria-hidden="true" />

            {/* Top lanyard slot + brass seal */}
            <div className="orientation-pass__layer-high flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f2b84b]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-slate-200">
                  SASTRA Deemed University
                </span>
              </div>
              <span className="orientation-pass__foil mono-data rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                Batch 2025–26
              </span>
            </div>

            {/* Centerpiece Pass Identity */}
            <div className="orientation-pass__layer-mid mt-6 border-y border-white/15 py-5">
              <p className="text-xs font-medium text-sky-200/90">Freshers Orientation Pass</p>
              <p className="font-display mt-1 text-3xl font-medium tracking-tight text-white">
                Thanjavur Main Campus
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#f2b84b]" aria-hidden="true" />
                <span>Tirumalaisamudram · Walkable academic enclave</span>
              </div>
            </div>

            {/* Key Repo Metrics */}
            <dl className="orientation-pass__layer-mid mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/12 bg-white/6 p-3">
                <dt className="text-[11px] text-slate-300">Min. per-course att.</dt>
                <dd className="mono-data mt-1 text-lg font-semibold text-white">75%</dd>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/6 p-3">
                <dt className="text-[11px] text-slate-300">Class window</dt>
                <dd className="mono-data mt-1 text-lg font-semibold text-white">8:45–5:15</dd>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/6 p-3">
                <dt className="text-[11px] text-slate-300">Mapped locations</dt>
                <dd className="mono-data mt-1 text-lg font-semibold text-white">33 blocks</dd>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/6 p-3">
                <dt className="text-[11px] text-slate-300">Active track</dt>
                <dd className="mt-1 text-sm font-semibold capitalize text-[#f7d27a]">
                  {track} hostel
                </dd>
              </div>
            </dl>

            {/* Live synced packing status bar */}
            <div className="orientation-pass__layer-high mt-5 rounded-xl border border-white/14 bg-slate-950/35 p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-200">Packing readiness</span>
                <span className="mono-data font-semibold text-[#5eead4]">
                  {checkedIds.length}/{totalChecklistCount} ({packedPercent}%)
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#60a5fa] to-[#5eead4] motion-safe:transition-all motion-safe:duration-300"
                  style={{ width: `${packedPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
