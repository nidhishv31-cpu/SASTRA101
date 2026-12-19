import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { useHandbook } from '../../context/HandbookContext';
import { attachClosedByFallback, closeDialogSmoothly } from '../../utils/topLayer';

export function ImageLightbox() {
  const { lightboxImage, closeLightbox } = useHandbook();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxImage) {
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
      className="handbook-dialog w-full max-w-[920px]"
    >
      {lightboxImage && (
        <div className="flex max-h-[88vh] flex-col">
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
            <div className="flex items-center gap-2">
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

          <div className="flex flex-1 items-center justify-center overflow-auto bg-[var(--surface-subtle)] p-4">
            <img
              src={lightboxImage.src}
              alt={lightboxImage.title}
              decoding="sync"
              className="max-h-[72vh] min-h-[200px] w-auto max-w-full rounded-xl border border-[var(--border-card)] object-contain shadow-md"
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
