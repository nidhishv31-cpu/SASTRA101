import { AlertOctagon, Bike, Dumbbell, UtensilsCrossed, Wifi } from 'lucide-react';
import { CHAPTERS, MESS_TIMINGS } from '../../data/handbookData';
import { useHandbook } from '../../context/HandbookContext';
import { ChapterSection } from '../layout/ChapterSection';
import { TrackToggle } from '../widgets/TrackToggle';

export function Ch6MessSportsInfra() {
  const { track } = useHandbook();

  return (
    <ChapterSection chapter={CHAPTERS[5]}>
      {/* Mess Timings & Dining Rules */}
      <div className="surface-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <UtensilsCrossed className="h-4 w-4 text-[var(--accent-prestige)]" aria-hidden="true" />
            Mess schedule &amp; strict vegetarian policy
          </div>
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold"
            style={{
              background: 'var(--status-success-soft)',
              color: 'var(--status-success)',
            }}
          >
            100% Vegetarian Mess
          </span>
        </div>

        <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MESS_TIMINGS.map((slot) => (
            <li
              key={slot.meal}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4"
            >
              <span className="text-xs font-semibold text-[var(--accent-prestige-ink)]">
                {slot.meal}
              </span>
              <p className="mono-data mt-1 text-sm font-bold text-[var(--text-primary)]">
                {slot.time}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {slot.venue}
              </p>
            </li>
          ))}
        </ol>

        {/* Strict warning callout */}
        <div
          className="mt-5 flex items-start gap-3 rounded-xl p-4 text-sm"
          style={{
            background: 'var(--status-danger-soft)',
            border: '1px solid rgba(190, 18, 60, 0.22)',
          }}
        >
          <AlertOctagon
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-danger)]"
            aria-hidden="true"
          />
          <p className="m-0 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
            <strong>Strict enforcement:</strong> Never eat in another hostel&apos;s mess, and day
            scholars must never eat in hostel messes — violations carry severe punishment. No
            non-vegetarian food is allowed inside hostels (day scholars may bring it for campus
            lunch only, never into hostel blocks).
          </p>
        </div>

        <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:grid-cols-2">
          <li className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 text-xs">
            <strong className="text-[var(--text-primary)]">Food variety &amp; stalls:</strong>{' '}
            Quality varies day to day, though you will always find something edible. Occasional{' '}
            <em>à la carte</em> stalls sell dosas, noodles, and snacks (paid separately).
          </li>
          <li className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 text-xs">
            <strong className="text-[var(--text-primary)]">Health reminder:</strong> Do not skip
            meals and risk fainting during morning lectures — especially during your hectic first
            few weeks on campus.
          </li>
        </ul>
      </div>

      {/* Sports, Recreation & SAC Gym (synced with Boys/Girls track) */}
      <div className="surface-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <Dumbbell className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            Sports, Fuera &amp; SAC Gym timings
          </div>
          <TrackToggle compact />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-semibold text-[var(--text-muted)]">
              SAC — Student Activity Centre Gym ({track === 'boys' ? 'Boys' : 'Girls'} schedule)
            </p>
            {track === 'boys' ? (
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
                  <span className="text-xs text-[var(--text-muted)]">Morning session</span>
                  <p className="mono-data mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    5:30 – 8:00 AM
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
                  <span className="text-xs text-[var(--text-muted)]">Evening session</span>
                  <p className="mono-data mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    4:30 – 7:40 PM
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
                    <span className="text-xs text-[var(--text-muted)]">Morning session</span>
                    <p className="mono-data mt-1 text-sm font-semibold text-[var(--text-primary)]">
                      6:30 – 8:00 AM
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
                    <span className="text-xs text-[var(--text-muted)]">Evening session</span>
                    <p className="mono-data mt-1 text-sm font-semibold text-[var(--text-primary)]">
                      3:00 – 6:30 PM
                    </p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  Sunday holiday. Decent gym wear is permitted inside the Activity Centre, and a
                  dedicated changing room is available.
                </p>
              </div>
            )}
          </div>

          <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)] lg:col-span-6">
            <li>
              <strong className="text-[var(--text-primary)]">Outdoor sports:</strong> Boys sports
              allowed <span className="mono-data text-[var(--text-primary)]">4:30 – 7:45 PM</span>.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Equipment borrowing:</strong> Borrow
              gear directly from SAC by depositing your student ID card.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Maruti Indoor Stadium:</strong> Table
              Tennis &amp; Badminton require{' '}
              <strong className="text-[var(--text-primary)]">non-marking shoes</strong>.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Fuera &amp; teams:</strong> University
              team selections are announced early in the semester;{' '}
              <strong className="text-[var(--text-primary)]">Fuera</strong> is the annual
              intra-college sports fest.
            </li>
          </ul>
        </div>
      </div>

      {/* Campus Wi-Fi + Commute */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="surface-card p-5 sm:p-6">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <Wifi className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            Hostel Wi-Fi &amp; network rules
          </div>
          <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Speed:</strong> Typically{' '}
              <span className="mono-data text-[var(--text-primary)]">2 – 5 Mbps</span>.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Registration:</strong> Register your
              device at <strong className="text-[var(--text-primary)]">TIFAC Core / Manisha Building</strong>{' '}
              using your index card or register number and college email.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Blocked vs. allowed:</strong> Gaming
              and social media sites/apps are blocked on hostel Wi-Fi; OTT platforms, YouTube, and
              Discord generally work fine.
            </li>
          </ul>
        </div>

        <div className="surface-card p-5 sm:p-6">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <Bike className="h-4 w-4 text-[var(--status-success)]" aria-hidden="true" />
            Cycles &amp; campus commute
          </div>
          <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            You are welcome to bring a bicycle, though very few students actually do. The entire
            Thanjavur campus is comfortably{' '}
            <strong className="text-[var(--text-primary)]">walkable</strong>, and almost everyone
            walks between hostels, lecture blocks, and canteens.
          </p>
        </div>
      </div>
    </ChapterSection>
  );
}
