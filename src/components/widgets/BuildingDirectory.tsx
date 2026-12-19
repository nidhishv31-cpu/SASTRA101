import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  BuildingZone,
  CAMPUS_BUILDINGS,
  ID_CARD_CODES,
  ZONE_LABELS,
} from '../../data/campusDirectory';

const ZONES: Array<BuildingZone | 'all'> = [
  'all',
  'academic',
  'hostel',
  'life',
  'research',
  'admin',
  'landmark',
];

export function BuildingDirectory() {
  const [query, setQuery] = useState('');
  const [zone, setZone] = useState<BuildingZone | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CAMPUS_BUILDINGS.filter((b) => {
      if (zone !== 'all' && b.zone !== zone) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.use.toLowerCase().includes(q) ||
        b.colorLabel.toLowerCase().includes(q)
      );
    });
  }, [query, zone]);

  return (
    <div className="space-y-6">
      {/* Searchable 33-location directory */}
      <div className="surface-card overflow-hidden">
        <div className="space-y-4 border-b border-[var(--border-subtle)] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                Campus buildings &amp; color-code directory
              </h3>
              <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                Follows the repo map order (zig-zag from Main Entrance down through academic and
                hostel zones).
              </p>
            </div>
            <span
              aria-live="polite"
              aria-atomic="true"
              className="mono-data rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--text-secondary)]"
            >
              {filtered.length} / {CAMPUS_BUILDINGS.length} shown
            </span>
          </div>

          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by building, department, or map color (e.g. VKJ, Gurunath, Library, Cyan)…"
              aria-label="Filter campus buildings"
              className="h-11 w-full rounded-xl border border-[var(--border-input)] bg-[var(--surface-subtle)] pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by campus zone">
            {ZONES.map((z) => {
              const active = zone === z;
              return (
                <button
                  key={z}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setZone(z)}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold transition"
                  style={{
                    background: active ? 'var(--accent-primary)' : 'var(--surface-subtle)',
                    color: active ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                    border: active ? '1px solid transparent' : '1px solid var(--border-subtle)',
                  }}
                >
                  {ZONE_LABELS[z]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Keyboard-scrollable responsive table */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Campus buildings directory table"
          className="max-h-[460px] overflow-auto"
        >
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">
              SASTRA campus buildings with map color code, department or purpose, and campus zone
            </caption>
            <thead className="sticky top-0 z-10 bg-[var(--surface-subtle)] text-xs font-semibold text-[var(--text-secondary)]">
              <tr>
                <th scope="col" className="border-b border-[var(--border-subtle)] px-5 py-3">
                  Map color
                </th>
                <th scope="col" className="border-b border-[var(--border-subtle)] px-4 py-3">
                  Building
                </th>
                <th scope="col" className="border-b border-[var(--border-subtle)] px-4 py-3">
                  Department / Purpose
                </th>
                <th
                  scope="col"
                  className="hidden border-b border-[var(--border-subtle)] px-5 py-3 sm:table-cell"
                >
                  Zone
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-center text-sm text-[var(--text-muted)]">
                    No campus blocks match “{query}”. Clear your search or pick another zone.
                  </td>
                </tr>
              ) : (
                filtered.map((b) => (
                  <tr
                    key={b.id}
                    className="transition-colors hover:bg-[var(--surface-subtle)]"
                  >
                    <td className="whitespace-nowrap px-5 py-3">
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                        <span
                          className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                          style={{ backgroundColor: b.swatchHex }}
                          aria-hidden="true"
                        />
                        {b.colorLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-[var(--text-primary)]">{b.name}</td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">{b.use}</td>
                    <td className="hidden whitespace-nowrap px-5 py-3 sm:table-cell">
                      <span
                        className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
                        style={{
                          background: `var(--badge-zone-${b.zone}-bg)`,
                          color: `var(--badge-zone-${b.zone}-ink)`,
                          border: `1px solid var(--badge-zone-${b.zone}-border)`,
                        }}
                      >
                        {ZONE_LABELS[b.zone]}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 7 ID Card Lanyard Color Codes */}
      <div className="surface-card p-5 sm:p-6">
        <h3 className="text-base font-semibold text-[var(--text-primary)]">
          ID card lanyard color code
        </h3>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Quick reference to identify student, hostel, faculty, and scholar lanyards across campus.
        </p>

        <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {ID_CARD_CODES.map((code) => (
            <li
              key={code.id}
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5"
              style={{
                background: `var(--lanyard-${code.tokenPrefix}-bg)`,
                border: `1px solid var(--lanyard-${code.tokenPrefix}-border)`,
              }}
            >
              <span
                className="h-3.5 w-3.5 shrink-0 rounded-full shadow-xs"
                style={{
                  background: `var(--lanyard-${code.tokenPrefix}-swatch)`,
                  boxShadow: 'inset 0 0 0 1px rgba(14,23,42,0.2)',
                }}
                aria-hidden="true"
              />
              <span className="min-w-0 text-xs">
                <span
                  className="block font-semibold"
                  style={{ color: `var(--lanyard-${code.tokenPrefix}-ink)` }}
                >
                  {code.colorName}
                </span>
                <span className="text-[var(--text-secondary)]">{code.group}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
