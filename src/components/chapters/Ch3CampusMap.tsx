import { ExternalLink, Navigation } from 'lucide-react';
import { CHAPTERS, REFERENCE_IMAGES, REPO_LINKS } from '../../data/handbookData';
import { ChapterSection } from '../layout/ChapterSection';
import { BuildingDirectory } from '../widgets/BuildingDirectory';
import { ReferenceFigure } from '../widgets/ReferenceFigure';

export function Ch3CampusMap() {
  return (
    <ChapterSection chapter={CHAPTERS[2]}>
      {/* Full 4K Labeled Campus Map visual + locate.sastra.edu GPS CTA */}
      <div className="space-y-4">
        <ReferenceFigure image={REFERENCE_IMAGES.campusMap} aspectClass="aspect-[4/3]" />

        <div className="surface-well flex flex-wrap items-center justify-between gap-4 p-4 sm:px-5">
          <div className="flex items-start gap-3">
            <Navigation
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Need turn-by-turn Google Maps navigation on campus?
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                Use SASTRA&apos;s official building locator for direct GPS pins to lecture halls,
                labs, and hostels.
              </p>
            </div>
          </div>
          <a
            href={REPO_LINKS.locate}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-4 text-xs font-semibold no-underline transition hover:opacity-95"
            style={{
              background: 'var(--accent-primary)',
              color: 'var(--text-on-accent)',
            }}
          >
            Open locate.sastra.edu
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Searchable 33-building directory + 7 ID card codes */}
      <BuildingDirectory />
    </ChapterSection>
  );
}
