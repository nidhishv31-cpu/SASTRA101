import { useState } from 'react';
import { AlertTriangle, CheckCircle2, OctagonAlert } from 'lucide-react';

export function AttendanceVisualizer() {
  const [totalClasses, setTotalClasses] = useState(60);
  const [attendedClasses, setAttendedClasses] = useState(48);

  const safeTotal = Math.max(1, totalClasses);
  const safeAttended = Math.min(safeTotal, Math.max(0, attendedClasses));
  const percent = (safeAttended / safeTotal) * 100;

  const status =
    percent >= 75
      ? 'safe'
      : percent >= 70
        ? 'condonation'
        : percent >= 65
          ? 'deposit'
          : percent >= 60
            ? 'special'
            : 'danger';

  const classesNeeded = percent < 75 ? Math.ceil((0.75 * safeTotal - safeAttended) / 0.25) : 0;
  const safeBunks = percent >= 75 ? Math.floor(safeAttended / 0.75 - safeTotal) : 0;

  const statusConfig = {
    safe: {
      label: 'Clear of condonation (≥ 75%)',
      toneBg: 'var(--status-success-soft)',
      toneInk: 'var(--status-success)',
      Icon: CheckCircle2,
      message:
        safeBunks > 0
          ? `You meet the 75% per-course minimum with a buffer of ${safeBunks} class${safeBunks === 1 ? '' : 'es'} before dropping into condonation.`
          : 'You are right on the 75% per-course threshold — attend the next class to keep your margin.',
    },
    condonation: {
      label: 'Condonation tier (70% – 74%)',
      toneBg: 'var(--status-warning-soft)',
      toneInk: 'var(--status-warning)',
      Icon: AlertTriangle,
      message: `Permitted for end-semester exams by paying the condonation fee per course. Attend ${classesNeeded} consecutive class${classesNeeded === 1 ? '' : 'es'} to reach 75%.`,
    },
    deposit: {
      label: 'Fee + deposit tier (65% – 69%)',
      toneBg: 'var(--status-warning-soft)',
      toneInk: 'var(--status-warning)',
      Icon: AlertTriangle,
      message: `Permitted by paying the condonation fee per course plus a caution deposit. Attend ${classesNeeded} consecutive class${classesNeeded === 1 ? '' : 'es'} to recover 75%.`,
    },
    special: {
      label: 'Special classes tier (60% – 64%)',
      toneBg: 'var(--status-danger-soft)',
      toneInk: 'var(--status-danger)',
      Icon: OctagonAlert,
      message: `Permitted only after attending special classes, paying the condonation fee per course, plus a caution deposit. Attend ${classesNeeded} consecutive class${classesNeeded === 1 ? '' : 'es'} to reach 75%.`,
    },
    danger: {
      label: 'Critical (< 60%)',
      toneBg: 'var(--status-danger-soft)',
      toneInk: 'var(--status-danger)',
      Icon: OctagonAlert,
      message: `Must complete an approved MOOC course next semester (+ condonation fee + caution deposit) or repeat the semester next academic year (losing 1 year). Attend ${classesNeeded} consecutive class${classesNeeded === 1 ? '' : 'es'} to recover 75%.`,
    },
  }[status];

  const StatusIcon = statusConfig.Icon;

  return (
    <div className="surface-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            75% per-course attendance simulator
          </h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Effective Jan 28, 2026: minimum 75% attendance is required in{' '}
            <strong className="text-[var(--text-primary)]">each course</strong>. Test your standing
            against all five official tiers.
          </p>
        </div>

        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
          style={{
            background: statusConfig.toneBg,
            color: statusConfig.toneInk,
          }}
        >
          <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {statusConfig.label}
        </span>
      </div>

      {/* Interactive sliders */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <label htmlFor="att-attended">Classes attended</label>
            <span className="mono-data font-semibold text-[var(--text-primary)]">
              {safeAttended}
            </span>
          </div>
          <input
            id="att-attended"
            type="range"
            min={0}
            max={safeTotal}
            value={safeAttended}
            aria-valuetext={`${safeAttended} of ${safeTotal} classes attended (${percent.toFixed(1)}%)`}
            onChange={(e) => setAttendedClasses(Number(e.target.value))}
            className="mt-3 w-full"
          />
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <label htmlFor="att-total">Total classes held</label>
            <span className="mono-data font-semibold text-[var(--text-primary)]">
              {safeTotal}
            </span>
          </div>
          <input
            id="att-total"
            type="range"
            min={10}
            max={120}
            value={safeTotal}
            aria-valuetext={`${safeTotal} total classes held (${percent.toFixed(1)}% attendance)`}
            onChange={(e) => {
              const nextTotal = Number(e.target.value);
              setTotalClasses(nextTotal);
              if (attendedClasses > nextTotal) setAttendedClasses(nextTotal);
            }}
            className="mt-3 w-full"
          />
        </div>
      </div>

      {/* Visual gauge with 60%, 65%, 70%, 75% markers */}
      <div className="mt-5">
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-medium text-[var(--text-muted)]">Current percentage</span>
          <span className="mono-data text-2xl font-bold" style={{ color: statusConfig.toneInk }}>
            {percent.toFixed(1)}%
          </span>
        </div>

        <div
          role="meter"
          aria-label="Course attendance percentage"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Number(percent.toFixed(1))}
          aria-valuetext={`${percent.toFixed(1)}% — ${statusConfig.label}`}
          className="relative mt-2.5 h-3.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]"
        >
          <div
            className="h-full rounded-full motion-safe:transition-all motion-safe:duration-200"
            style={{
              width: `${Math.min(100, percent)}%`,
              background: statusConfig.toneInk,
            }}
          />
          {[60, 65, 70, 75].map((mark) => (
            <span
              key={mark}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 w-0.5"
              style={{
                left: `${mark}%`,
                background:
                  mark === 75
                    ? 'color-mix(in srgb, var(--text-primary) 78%, transparent)'
                    : 'color-mix(in srgb, var(--text-primary) 34%, transparent)',
              }}
            />
          ))}
        </div>

        <div className="mono-data relative mt-1.5 flex justify-between text-[11px] text-[var(--text-muted)]">
          <span>0%</span>
          <span className="pl-10">60% · 65% · 70% · 75% min</span>
          <span>100%</span>
        </div>
      </div>

      <p
        aria-live="polite"
        aria-atomic="true"
        className="mt-4 rounded-xl px-4 py-3 text-sm leading-relaxed"
        style={{
          background: statusConfig.toneBg,
          color: 'var(--text-primary)',
        }}
      >
        {statusConfig.message}
      </p>

      {/* Policy breakdown */}
      <dl className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3">
          <dt className="mono-data text-xs font-semibold text-[var(--status-success)]">≥ 75%</dt>
          <dd className="mt-1 text-xs text-[var(--text-secondary)]">
            Clear for end-sem exams without condonation.
          </dd>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3">
          <dt className="mono-data text-xs font-semibold text-[var(--status-warning)]">
            70% – 74%
          </dt>
          <dd className="mt-1 text-xs text-[var(--text-secondary)]">
            Condonation fee per course.
          </dd>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3">
          <dt className="mono-data text-xs font-semibold text-[var(--status-warning)]">
            65% – 69%
          </dt>
          <dd className="mt-1 text-xs text-[var(--text-secondary)]">
            Condonation fee per course + caution deposit.
          </dd>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3">
          <dt className="mono-data text-xs font-semibold text-[var(--status-danger)]">
            60% – 64%
          </dt>
          <dd className="mt-1 text-xs text-[var(--text-secondary)]">
            Special classes + condonation fee + caution deposit.
          </dd>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3">
          <dt className="mono-data text-xs font-semibold text-[var(--status-danger)]">&lt; 60%</dt>
          <dd className="mt-1 text-xs text-[var(--text-secondary)]">
            Approved MOOC next sem (+ fee &amp; deposit) or repeat the year.
          </dd>
        </div>
      </dl>
    </div>
  );
}
