import { useMemo, useState } from 'react';
import { ExternalLink, Plus, Trash2 } from 'lucide-react';
import { GRADE_POINTS, REPO_LINKS } from '../../data/handbookData';

interface CourseRow {
  id: number;
  name: string;
  credits: number;
  points: number;
}

const DEFAULT_COURSES: CourseRow[] = [
  { id: 1, name: 'ENG140 — Gen AI & Effective Communication', credits: 2, points: 9 },
  { id: 2, name: 'MAT154 — Calculus', credits: 4, points: 9 },
  { id: 3, name: 'CSE101R01 — Problem Solving & C Programming', credits: 4, points: 10 },
  { id: 4, name: 'PHY101R02 — Engineering Physics', credits: 4, points: 8 },
  { id: 5, name: 'EEE101R02 — Basic Electrical Engineering', credits: 3, points: 9 },
  { id: 6, name: 'MEC102 — Intro to Engineering Design', credits: 2, points: 9 },
  { id: 7, name: 'MEC103 — Engineering Practice Lab', credits: 1, points: 10 },
];

export function CgpaCalculator() {
  const [courses, setCourses] = useState<CourseRow[]>(DEFAULT_COURSES);
  const [nextId, setNextId] = useState(8);

  const { totalCredits, weightedSum, sgpa } = useMemo(() => {
    const credits = courses.reduce((acc, c) => acc + c.credits, 0);
    const weighted = courses.reduce((acc, c) => acc + c.credits * c.points, 0);
    return {
      totalCredits: credits,
      weightedSum: weighted,
      sgpa: credits > 0 ? weighted / credits : 0,
    };
  }, [courses]);

  const updateRow = (id: number, patch: Partial<CourseRow>) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const addCourse = () => {
    setCourses((prev) => [
      ...prev,
      { id: nextId, name: `Course ${nextId}`, credits: 3, points: 8 },
    ]);
    setNextId((n) => n + 1);
  };

  const removeCourse = (id: number) => {
    setCourses((prev) => (prev.length > 1 ? prev.filter((c) => c.id !== id) : prev));
  };

  return (
    <div className="surface-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            Interactive SGPA / CGPA estimator
          </h3>
          <p className="mt-1 max-w-[54ch] text-sm text-[var(--text-secondary)]">
            Higher-credit courses (such as 4-credit core subjects) weigh heavily on CGPA. Prioritize
            scoring S, A+, or A in them.
          </p>
          <p className="mono-data mt-2 inline-block rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1 text-xs text-[var(--text-primary)]">
            SGPA = Σ(Credit × Grade Point) / Total Credits
          </p>
        </div>

        <output
          aria-live="polite"
          aria-atomic="true"
          className="block rounded-2xl border border-[var(--border-card)] bg-[var(--surface-subtle)] px-5 py-3.5 text-right"
        >
          <div className="text-xs font-medium text-[var(--text-muted)]">Estimated SGPA</div>
          <div className="mono-data mt-0.5 text-3xl font-bold text-[var(--accent-primary)]">
            {sgpa.toFixed(2)}
          </div>
          <div className="mono-data text-[11px] text-[var(--text-secondary)]">
            {weightedSum} pts / {totalCredits} credits
          </div>
        </output>
      </div>

      <div className="mt-4 space-y-2.5">
        {courses.map((course, idx) => (
          <div
            key={course.id}
            className="grid grid-cols-1 gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-2.5 sm:grid-cols-12 sm:items-center"
          >
            <input
              type="text"
              value={course.name}
              onChange={(e) => updateRow(course.id, { name: e.target.value })}
              aria-label={`Course ${idx + 1} title`}
              className="h-9 rounded-lg border border-[var(--border-input)] bg-[var(--surface-elevated)] px-3 text-sm text-[var(--text-primary)] sm:col-span-6"
            />
            <div className="flex items-center gap-2 sm:col-span-3">
              <label className="text-xs text-[var(--text-secondary)]" htmlFor={`cr-${course.id}`}>
                Credits
              </label>
              <select
                id={`cr-${course.id}`}
                value={course.credits}
                onChange={(e) => updateRow(course.id, { credits: Number(e.target.value) })}
                className="mono-data h-9 flex-1 rounded-lg border border-[var(--border-input)] bg-[var(--surface-elevated)] px-2 text-xs text-[var(--text-primary)]"
              >
                {[1, 2, 3, 4, 5].map((cr) => (
                  <option key={cr} value={cr}>
                    {cr} cr
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2 sm:col-span-3">
              <select
                aria-label={`Grade for ${course.name || `Course ${idx + 1}`}`}
                value={course.points}
                onChange={(e) => updateRow(course.id, { points: Number(e.target.value) })}
                className="mono-data h-9 flex-1 rounded-lg border border-[var(--border-input)] bg-[var(--surface-elevated)] px-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                {GRADE_POINTS.map((g) => (
                  <option key={g.grade} value={g.points}>
                    {g.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => removeCourse(course.id)}
                disabled={courses.length <= 1}
                aria-label={`Remove ${course.name || `Course ${idx + 1}`}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--surface-elevated)] text-[var(--text-muted)] transition hover:text-[var(--status-danger)] disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={addCourse}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-card)] bg-[var(--surface-subtle)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Add subject
        </button>

        <a
          href={REPO_LINKS.sastra4you}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] no-underline hover:underline"
        >
          Open Sastra4you full predictor
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
