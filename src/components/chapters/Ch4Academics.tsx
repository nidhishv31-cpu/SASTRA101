import { BookOpenCheck, Clock, GraduationCap, ShieldAlert } from 'lucide-react';
import {
  CHAPTERS,
  FIRST_SEM_GROUPS,
  FIRST_SEM_SUBJECTS,
  REFERENCE_IMAGES,
} from '../../data/handbookData';
import { ChapterSection } from '../layout/ChapterSection';
import { CgpaCalculator } from '../widgets/CgpaCalculator';
import { AttendanceVisualizer } from '../widgets/AttendanceVisualizer';
import { ReferenceFigure } from '../widgets/ReferenceFigure';

export function Ch4Academics() {
  return (
    <ChapterSection chapter={CHAPTERS[3]}>
      {/* Schedule & CIA Structure */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="surface-card p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <Clock className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            Daily schedule &amp; faculty workload
          </div>
          <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Hours:</strong> College starts at{' '}
              <span className="mono-data text-[var(--text-primary)]">8:45 AM</span> and wraps up by{' '}
              <span className="mono-data text-[var(--text-primary)]">5:15 PM</span>, averaging about{' '}
              <strong className="text-[var(--text-primary)]">6 class hours/day</strong> in the 1st
              year.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Faculty:</strong> Helpful and
              approachable — talk to them freely about research, projects, or career guidance.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Workload:</strong> Light coursework
              (~1–2 assignments plus lab records per semester), leaving ample free time — invest it
              wisely.
            </li>
          </ul>
        </div>

        <div className="surface-card p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <BookOpenCheck className="h-4 w-4 text-[var(--accent-prestige)]" aria-hidden="true" />
            CIAs &amp; End-Sem evaluation
          </div>
          <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">3 CIAs per semester</strong> (50 marks
              each): the <strong className="text-[var(--text-primary)]">best 2</strong> count
              toward your 50 internal marks.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">3rd CIA is full-portion</strong> —
              score well in CIA 1 and CIA 2 to take the pressure off.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Exam days:</strong> No regular classes
              during CIAs (2 exams per day).
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">End-Sem Exam:</strong> Conducted for
              100 marks, scaled down to 50 marks (50 internal + 50 external = 100).
            </li>
          </ul>
        </div>
      </div>

      {/* Sample Timetable + Full 1st Semester Subjects Table */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ReferenceFigure image={REFERENCE_IMAGES.timetable} aspectClass="aspect-[4/3]" />
        </div>

        <div className="surface-card overflow-hidden lg:col-span-7">
          <div className="border-b border-[var(--border-subtle)] p-5">
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              1st semester subjects &amp; credit structure
            </h3>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Paired rows show Group I / Group II equivalents. 2nd semester includes
              department-specific courses (to be updated in upstream).
            </p>
          </div>
          <div
            tabIndex={0}
            role="region"
            aria-label="First semester subjects table"
            className="overflow-x-auto"
          >
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <caption className="sr-only">
                First semester B.Tech course codes, names, L-T-P hours, and credits
              </caption>
              <thead className="bg-[var(--surface-subtle)] text-[11px] font-semibold text-[var(--text-secondary)]">
                <tr>
                  <th scope="col" className="border-b border-[var(--border-subtle)] px-4 py-2.5">
                    Code
                  </th>
                  <th scope="col" className="border-b border-[var(--border-subtle)] px-3 py-2.5">
                    Course name
                  </th>
                  <th scope="col" className="border-b border-[var(--border-subtle)] px-2.5 py-2.5 text-center">
                    L
                  </th>
                  <th scope="col" className="border-b border-[var(--border-subtle)] px-2.5 py-2.5 text-center">
                    T
                  </th>
                  <th scope="col" className="border-b border-[var(--border-subtle)] px-2.5 py-2.5 text-center">
                    P
                  </th>
                  <th scope="col" className="border-b border-[var(--border-subtle)] px-4 py-2.5 text-right">
                    Credits
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {FIRST_SEM_SUBJECTS.map((subj) => (
                  <tr key={subj.code} className="hover:bg-[var(--surface-subtle)]">
                    <td className="mono-data whitespace-nowrap px-4 py-2.5 text-[11px] font-semibold text-[var(--accent-primary)]">
                      {subj.code}
                    </td>
                    <td className="px-3 py-2.5 text-xs text-[var(--text-primary)]">{subj.name}</td>
                    <td className="mono-data px-2.5 py-2.5 text-center text-[11px] text-[var(--text-secondary)]">
                      {subj.l}
                    </td>
                    <td className="mono-data px-2.5 py-2.5 text-center text-[11px] text-[var(--text-secondary)]">
                      {subj.t}
                    </td>
                    <td className="mono-data px-2.5 py-2.5 text-center text-[11px] text-[var(--text-secondary)]">
                      {subj.p}
                    </td>
                    <td className="mono-data whitespace-nowrap px-4 py-2.5 text-right text-[11px] font-semibold text-[var(--text-primary)]">
                      {subj.credits}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 sm:grid-cols-2">
            {FIRST_SEM_GROUPS.map((g) => (
              <div
                key={g.name}
                className="rounded-xl border border-[var(--border-card)] bg-[var(--surface-elevated)] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--text-primary)]">{g.name}</span>
                  <span className="mono-data rounded-md bg-[var(--accent-primary-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-primary)]">
                    {g.credits}
                  </span>
                </div>
                <p className="mono-data mt-1 text-[11px] text-[var(--text-muted)]">{g.pattern}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  {g.courses}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Khaki Lab Uniform & Shoes */}
      <div className="surface-card p-5 sm:p-6">
        <div className="max-w-[64ch]">
          <div className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
            <GraduationCap className="h-4 w-4 text-[var(--accent-prestige)]" aria-hidden="true" />
            Compulsory Khaki lab uniform &amp; black leather shoes
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            All B.Tech students require a{' '}
            <strong className="text-[var(--text-primary)]">Khaki uniform</strong> and{' '}
            <strong className="text-[var(--text-primary)]">black leather shoes</strong> for 2-hour
            labs across{' '}
            <strong className="text-[var(--text-primary)]">
              Civil, Mechanical, Chemistry, Physics, Electrical, and Electronics
            </strong>
            . Vendors visit campus at the start of the year selling both uniforms and shoes, or you
            can get your uniform stitched privately.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <ReferenceFigure image={REFERENCE_IMAGES.boysKhaki} aspectClass="aspect-[4/3]" />
          <ReferenceFigure image={REFERENCE_IMAGES.girlsKhaki} aspectClass="aspect-[4/3]" />
        </div>
      </div>

      {/* Interactive SGPA / CGPA Calculator */}
      <CgpaCalculator />

      {/* Interactive 80% Attendance Risk Simulator + Class Etiquette */}
      <AttendanceVisualizer />

      <div className="surface-well flex items-start gap-3 p-4 sm:px-5">
        <ShieldAlert
          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
          aria-hidden="true"
        />
        <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Class etiquette:</strong> Attend all
          classes where possible. If you ever need to skip a session, bunk responsibly — never walk
          out mid-class; leave quietly before the lecture begins.
        </p>
      </div>
    </ChapterSection>
  );
}
