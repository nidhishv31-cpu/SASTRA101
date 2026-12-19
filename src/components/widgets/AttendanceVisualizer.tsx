import { useState } from 'react';
import { AlertTriangle, CheckCircle2, OctagonAlert } from 'lucide-react';

export function AttendanceVisualizer() {
  const [totalClasses, setTotalClasses] = useState(60);
  const [attendedClasses, setAttendedClasses] = useState(50);

  const safeTotal = Math.max(1, totalClasses);
  const safeAttended = Math.min(safeTotal, Math.max(0, attendedClasses));
  const percent = (safeAttended / safeTotal) * 100;

  const status = percent >= 80 ? 'safe' : percent >= 75 ? 'warning' : 'danger';

  const classesNeeded = percent < 80 ? Math.ceil((0.8 * safeTotal - safeAttended) / 0.2) : 0;
  const safeBunks = percent >= 80 ? Math.floor(safeAttended / 0.8 - safeTotal) : 0;

  const statusConfig = {
    safe: {
      label: 'Clear of penalties (≥ 80%)',
      toneBg: 'var(--status-success-soft)',
      toneInk: 'var(--status-success)',
      Icon: CheckCircle2,
      message:
        safeBunks > 0
          ? `You meet the 80% mandate and have a buffer of ${safeBunks} class${safeBunks === 1 ? '' : 'es'} before dropping below 80%.`
          : 'You are right on the 80% threshold — attend the next class to keep your margin.',
    },
    warning: {
      label: 'Condonation zone (75% – 79.9%)',
      toneBg: 'var(--status-warning-soft)',
      toneInk: 'var(--status-warning)',
      Icon: AlertTriangle,
      message: `₹1,000 fine + hostel privileges removed if semester ends here. Attend the next ${classesNeeded} consecutive class${classesNeeded === 1 ? '' : 'es'} to recover 80%.`,
    },
    danger: {
      label: 'Detention risk (< 75%)',
      toneBg: 'var(--status-danger-soft)',
      toneInk: 'var(--status-danger)',
      Icon: OctagonAlert,
      message: `Below 75% requires paying the semester fee again and reapplying. Attend ${classesNeeded} consecutive class${classesNeeded === 1 ? '' : 'es'} to climb back to 80%.`,
    },
  }[status];

  const StatusIcon = statusConfig.Icon;

  return (
    <div className="surface-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            80% attendance threshold simulator
          </h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Test your attendance standing against SASTRA&apos;s three official policy zones.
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
            max={180}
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

      {/* Visual gauge with 75% and 80% markers */}
      <div className="mt-5">
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-medium text-[var(--text-muted)]">Current percentage</span>
          <span className="mono-data text-2xl font-bold" style={{ color: statusConfig.toneInk }}>
            {percent.toFixed(1)}%
          </span>
        </div>

        <div
          role="meter"
          aria-label="Attendance percentage"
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
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[var(--text-primary)]/45"
            style={{ left: '75%' }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[var(--text-primary)]/75"
            style={{ left: '80%' }}
          />
        </div>

        <div className="mono-data relative mt-1.5 flex justify-between text-[11px] text-[var(--text-muted)]">
          <span>0%</span>
          <span className="pl-12">75% cutoff</span>
          <span>80% required</span>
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

      {/* Static policy cards */}
      <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5">
          <dt className="mono-data text-xs font-semibold text-[var(--status-success)]">≥ 80%</dt>
          <dd className="mt-1 text-xs text-[var(--text-secondary)]">
            Required overall attendance. Eligible for end-sem exams without fines.
          </dd>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5">
          <dt className="mono-data text-xs font-semibold text-[var(--status-warning)]">
            75% – 80%
          </dt>
          <dd className="mt-1 text-xs text-[var(--text-secondary)]">
            ₹1,000 fine plus removal of hostel privileges.
          </dd>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5">
          <dt className="mono-data text-xs font-semibold text-[var(--status-danger)]">&lt; 75%</dt>
          <dd className="mt-1 text-xs text-[var(--text-secondary)]">
            Must pay the semester fee again and reapply.
          </dd>
        </div>
      </dl>
    </div>
  );
}
