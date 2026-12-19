import {
  Compass,
  ExternalLink,
  FlaskConical,
  HeartHandshake,
  Lightbulb,
  Rocket,
  SearchCheck,
  Sparkles,
} from 'lucide-react';
import { CHAPTERS, REPO_LINKS } from '../../data/handbookData';
import { ChapterSection } from '../layout/ChapterSection';

export function Ch7CultureGrowth() {
  return (
    <ChapterSection chapter={CHAPTERS[6]}>
      {/* Internships, Research & Minor/ACRS */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="surface-card p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <FlaskConical className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            Internships &amp; campus research
          </div>
          <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Research labs:</strong> Explore labs
              across the <strong className="text-[var(--text-primary)]">ASK buildings</strong> and
              department blocks — ask faculty directly about joining ongoing research.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">NOC approvals:</strong> External
              internships may require a No Objection Certificate (NOC) from your department and{' '}
              <strong className="text-[var(--text-primary)]">DOSA</strong>; check your department
              page or ask seniors.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Avoid internship scams:</strong> A
              genuine internship either <em>pays you</em> or is <em>free voluntary learning</em>.
              Always verify companies through a trusted person rather than relying only on LinkedIn
              or websites.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Better investments:</strong> Reputable
              certification courses (Coursera, edX) and offline skill-based training beat paid
              certificate-mill internships.
            </li>
          </ul>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="surface-card p-5 sm:p-6">
            <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
              <Compass className="h-4 w-4 text-[var(--accent-prestige)]" aria-hidden="true" />
              Minor &amp; ACRS electives
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              In your 8th semester you must complete{' '}
              <strong className="text-[var(--text-primary)]">3 open electives</strong>. You can
              offset these by pursuing <strong className="text-[var(--text-primary)]">ACRS</strong>{' '}
              from the 4th semester onward, or taking a{' '}
              <strong className="text-[var(--text-primary)]">Minor specialization</strong> in
              another discipline (which can be dropped later). Zero need to worry about this during
              your 1st year.
            </p>
          </div>

          <div className="surface-card p-5 sm:p-6">
            <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
              <Rocket className="h-4 w-4 text-[var(--status-success)]" aria-hidden="true" />
              Entrepreneurship &amp; startups
            </div>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              <li>
                <strong className="text-[var(--text-primary)]">SASTRA TBI:</strong> Pitch startup
                ideas and explore incubation/funding via{' '}
                <a
                  href={REPO_LINKS.sastraTbi}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 font-semibold text-[var(--accent-primary)] no-underline hover:underline"
                >
                  sastratbi.in
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                .
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">E-Cell Club:</strong> Hosts
                entrepreneurship talks, competitions, and workshops year-round.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Seniors, Culture & Fests */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="surface-card p-5 sm:p-6">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <HeartHandshake className="h-4 w-4 text-[var(--status-success)]" aria-hidden="true" />
            Seniors, diversity &amp; language culture
          </div>
          <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Strict zero-ragging campus.</strong>{' '}
              Seniors are generally friendly and willing to help — consult multiple people and take
              individual opinions with a pinch of salt.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Regional mix:</strong> Students join
              from across India (broadly <span className="font-medium text-[var(--text-primary)]">Tamil &gt; Telugu &gt; Hindi</span>), and
              everyone speaks English.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Classroom tip:</strong> If a professor
              or peer slips into a regional language, politely mention your background — most
              faculty happily switch right back to English.
            </li>
          </ul>
        </div>

        <div className="surface-card p-5 sm:p-6">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <Sparkles className="h-4 w-4 text-[var(--accent-prestige)]" aria-hidden="true" />
            Kuruksastra, clubs &amp; external fests
          </div>
          <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Kuruksastra:</strong> SASTRA&apos;s
              flagship 4-day cultural fest featuring club competitions all day and main-stage dance,
              drama, and music every evening.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Student clubs:</strong> Orientation
              introduces every club on campus — join what excites you, watch Instagram for updates,
              and guard your time well.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">External technical fests:</strong>{' '}
              Apply for leave and obtain permission along the chain{' '}
              <span className="font-semibold text-[var(--text-primary)]">Dept Dean → DOSA</span>.
            </li>
          </ul>
        </div>
      </div>

      {/* Lost & Found Etiquette + Final Advice */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="surface-card p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <SearchCheck className="h-4 w-4 text-[var(--status-danger)]" aria-hidden="true" />
            Lost &amp; found etiquette
          </div>
          <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
            Never hand over a found item until the claimant proves ownership — you can be held
            responsible if it goes missing again.
          </p>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            <li>
              Ask for a specific detail first (lock-screen wallpaper, username, or unique mark), or
              DM the owner directly if you recognize their name instead of blasting group chats.
            </li>
            <li>
              Hand items to campus security and inform others — keep an item yourself only if you
              are actively posting about it.
            </li>
            <li>
              Avoid posting public photos of found valuables without securing them first.
            </li>
          </ul>
        </div>

        <div
          className="surface-card p-5 sm:p-6 lg:col-span-6"
          style={{
            background: 'var(--surface-subtle)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <Lightbulb className="h-4 w-4 text-[var(--accent-prestige)]" aria-hidden="true" />
            Final advice from seniors
          </div>
          <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Attend all orientations</strong> —
              students regularly miss crucial policies and club signups by skipping them.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">College life is what you make of it:</strong>{' '}
              study deeply, build projects, relax with friends, or balance all three.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Set personal boundaries early</strong>{' '}
              and stick to them.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Respect campus property &amp; environment:</strong>{' '}
              never damage or encourage damaging college property (fines apply even if others cause
              it), and keep the campus clean.
            </li>
          </ul>
        </div>
      </div>
    </ChapterSection>
  );
}
