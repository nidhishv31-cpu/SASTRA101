import { Expand } from 'lucide-react';
import { ReferenceImage } from '../../data/handbookData';
import { useHandbook } from '../../context/HandbookContext';

interface ReferenceFigureProps {
  image: ReferenceImage;
  aspectClass?: string;
}

export function ReferenceFigure({
  image,
  aspectClass = 'aspect-[16/10]',
}: ReferenceFigureProps) {
  const { openLightbox } = useHandbook();

  return (
    <figure className="surface-card surface-card--interactive m-0">
      <button
        type="button"
        onClick={() => openLightbox(image)}
        className="group block w-full cursor-pointer overflow-hidden rounded-t-[var(--radius-lg)] border-0 bg-transparent p-0 text-left"
        aria-label={`Inspect ${image.title} in full view`}
      >
        <span
          className={`relative block w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] ${aspectClass}`}
        >
          <img
            src={image.src}
            alt={image.title}
            loading="lazy"
            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
          />
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-slate-950/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            Inspect
          </span>
        </span>
      </button>
      <figcaption className="p-4">
        <span className="block text-sm font-semibold text-[var(--text-primary)]">
          {image.title}
        </span>
        <span className="mt-1 block text-xs leading-relaxed text-[var(--text-secondary)]">
          {image.caption}
        </span>
      </figcaption>
    </figure>
  );
}
