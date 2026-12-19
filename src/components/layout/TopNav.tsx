import { useEffect, useRef, useState } from 'react';
import { BookOpen, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { CHAPTERS, REPO_LINKS } from '../../data/handbookData';
import { useHandbook } from '../../context/HandbookContext';
import { toggleColorScheme } from '../../utils/theme';
import { TrackToggle } from '../widgets/TrackToggle';

export function TopNav() {
  const { activeChapter, setPaletteOpen } = useHandbook();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="glass-nav sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-lg py-1 text-[var(--text-primary)] no-underline"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{
              background: 'var(--accent-primary)',
              color: 'var(--text-on-accent)',
            }}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-semibold tracking-tight">SASTRA 101</span>
            <span className="text-[11px] font-medium text-[var(--text-muted)]">
              Freshers handbook
            </span>
          </span>
        </a>

        {/* Center: Global Boys / Girls track switcher on md+ */}
        <div className="hidden md:flex md:items-center md:gap-4">
          <TrackToggle compact />
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="flex h-10 items-center gap-2.5 rounded-xl border border-[var(--border-card)] bg-[var(--surface-elevated)] px-3 text-sm text-[var(--text-secondary)] shadow-xs transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label="Search handbook and 33 campus locations"
          >
            <Search className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
            <span className="hidden sm:inline">Search handbook…</span>
            <kbd className="mono-data hidden rounded-md border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[11px] text-[var(--text-muted)] lg:inline">
              Ctrl K
            </kbd>
          </button>

          {/* Two-state color-scheme override button (CSS selects active icon + SR label) */}
          <button
            type="button"
            onClick={() => toggleColorScheme()}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <span className="theme-opt-light items-center justify-center">
              <Sun className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Switch to light theme</span>
            </span>
            <span className="theme-opt-dark items-center justify-center">
              <Moon className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Switch to dark theme</span>
            </span>
          </button>

          <a
            href={REPO_LINKS.siteRepo}
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 items-center rounded-xl border border-[var(--border-card)] bg-[var(--surface-subtle)] px-3.5 text-sm font-medium text-[var(--text-primary)] no-underline transition hover:border-[var(--border-strong)] lg:inline-flex"
          >
            GitHub
          </a>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--surface-elevated)] text-[var(--text-primary)] xl:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-chapter-drawer"
            aria-label={mobileMenuOpen ? 'Close chapters menu' : 'Open chapters menu'}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive chapter drawer (<1280px) */}
      {mobileMenuOpen && (
        <nav
          id="mobile-chapter-drawer"
          aria-label="Mobile handbook chapters"
          className="border-t border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-4 py-4 shadow-lg xl:hidden"
        >
          <div className="mb-3 flex items-center justify-between md:hidden">
            <span className="text-xs font-medium text-[var(--text-muted)]">Hostel &amp; gym track</span>
            <TrackToggle compact />
          </div>
          <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {CHAPTERS.map((ch) => {
              const isActive = activeChapter === ch.id;
              return (
                <li key={ch.id}>
                  <a
                    href={`#${ch.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm no-underline transition"
                    style={{
                      background: isActive ? 'var(--accent-primary-soft)' : 'transparent',
                      color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      fontWeight: isActive ? 600 : 500,
                    }}
                  >
                    <span className="mono-data text-xs text-[var(--text-muted)]">{ch.number}</span>
                    <span>{ch.shortTitle}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
