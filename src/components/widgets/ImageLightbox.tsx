import { useEffect, useRef, useState } from 'react';
import { ExternalLink, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useHandbook } from '../../context/HandbookContext';
import { attachClosedByFallback, closeDialogSmoothly } from '../../utils/topLayer';

export function ImageLightbox() {
  const { lightboxImage, closeLightbox } = useHandbook();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxImage) {
      setZoomed(false);
      if (!dialog.open) {
        dialog.showModal();
        setTimeout(() => closeBtnRef.current?.focus(), 20);
      }
    } else if (dialog.open) {
      void closeDialogSmoothly(dialog);
    }
  }, [lightboxImage]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onCancel = (e: Event) => {
      e.preventDefault();
      void closeDialogSmoothly(dialog).then(closeLightbox);
    };

    const onClose = () => {
      dialog.returnValue = '';
      setZoomed(false);
      closeLightbox();
    };

    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('close', onClose);
    const detachFallback = attachClosedByFallback(dialog, () => {
      void closeDialogSmoothly(dialog).then(closeLightbox);
    });

    return () => {
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('close', onClose);
      detachFallback();
    };
  }, [closeLightbox]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={lightboxImage ? 'lightbox-title' : undefined}
      className="handbook-dialog w-full max-w-[1160px]"
    >
      {lightboxImage && (
        <div className="flex max-h-[92vh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-4">
            <div>
              <h1
                id="lightbox-title"
                className="font-display text-lg font-semibold text-[var(--text-primary)]"
              >
                {lightboxImage.title}
              </h1>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {lightboxImage.caption}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-pressed={zoomed}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-card)] bg-[var(--surface-subtle)] px-3 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                    Fit
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    Zoom
                  </>
                )}
              </button>
              <a
                href={lightboxImage.src}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-card)] bg-[var(--surface-subtle)] px-3 text-xs font-medium text-[var(--text-primary)] no-underline hover:border-[var(--border-strong)]"
              >
                Original
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => void closeDialogSmoothly(dialogRef.current).then(closeLightbox)}
                aria-label="Close image preview"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--surface-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className={`flex flex-1 overflow-auto bg-[var(--surface-subtle)] p-4 ${
              zoomed ? 'items-start justify-start' : 'items-center justify-center'
            }`}
          >
            <img
              src={lightboxImage.src}
              alt={lightboxImage.title}
              decoding="sync"
              onClick={() => setZoomed((z) => !z)}
              className={
                zoomed
                  ? 'w-[2400px] max-w-none cursor-zoom-out rounded-xl border border-[var(--border-card)] shadow-md'
                  : 'max-h-[76vh] min-h-[200px] w-auto max-w-full cursor-zoom-in rounded-xl border border-[var(--border-card)] object-contain shadow-md'
              }
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
