import { BookOpenCheck, Clock, GraduationCap, ShieldAlert } from 'lucide-react';
import { CHAPTERS, REFERENCE_IMAGES } from '../../data/handbookData';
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

      {/* Timetable & 1st Sem Subjects Gallery */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <ReferenceFigure image={REFERENCE_IMAGES.timetable} />
        <ReferenceFigure image={REFERENCE_IMAGES.firstSemSubjects} />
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
