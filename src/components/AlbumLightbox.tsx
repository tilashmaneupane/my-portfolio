import { useEffect } from 'react';
import { CornerCrosshairs } from './CornerCrosshairs';
import { AlbumEvent } from '../data/album';

interface AlbumLightboxProps {
  event: AlbumEvent | null;
  photoIndex: number | null;
  onClose: () => void;
  onSelectIndex: (nextIndex: number) => void;
}

export function AlbumLightbox({
  event,
  photoIndex,
  onClose,
  onSelectIndex,
}: AlbumLightboxProps) {
  const photos = event?.photos ?? [];
  const hasPhotos = event !== null && photoIndex !== null && photos.length > 0;
  const normalizedIndex = hasPhotos
    ? ((photoIndex % photos.length) + photos.length) % photos.length
    : 0;
  const currentPhoto = hasPhotos ? photos[normalizedIndex] : null;

  useEffect(() => {
    if (!hasPhotos) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((normalizedIndex - 1 + photos.length) % photos.length);
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((normalizedIndex + 1) % photos.length);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [hasPhotos, normalizedIndex, photos.length, onClose, onSelectIndex]);

  if (!event || !currentPhoto) return null;

  const counterLabel = `${String(normalizedIndex + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-zinc-950/90 p-gutter-md md:p-gutter-xl flex items-center justify-center"
    >
      <div className="relative w-full max-w-4xl bg-surface border border-primary p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
        <CornerCrosshairs variant="primary" size="lg" />

        <div className="flex items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="font-label text-label-sm text-on-primary-container bg-primary-container border border-primary px-gutter-sm py-gutter-xs uppercase">
              {event.tag}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {event.date}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              [{counterLabel}]
            </span>
          </div>
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 bg-surface-canvas border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="bg-surface-container border border-outline-variant flex items-center justify-center overflow-hidden max-h-[65vh]">
          <img
            src={currentPhoto.imageUrl}
            alt={currentPhoto.alt}
            className="w-full h-full max-h-[65vh] object-contain"
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pt-gutter-xs">
          <div className="flex flex-col gap-gutter-xs">
            <h2 id="lightbox-title" className="font-headline text-headline-sm text-on-surface">
              {event.title}
            </h2>
            <p className="font-label text-label-md text-primary">{event.location}</p>
            <p className="font-body text-body-sm text-on-surface-variant max-w-prose">
              {event.caption}
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onSelectIndex((normalizedIndex - 1 + photos.length) % photos.length)}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface-canvas border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-label text-label-md transition-colors duration-state-change cursor-pointer"
            >
              &lt;- Prev
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex((normalizedIndex + 1) % photos.length)}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change cursor-pointer"
            >
              Next -&gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
