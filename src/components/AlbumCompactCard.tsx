import { CornerCrosshairs } from './CornerCrosshairs';
import { AlbumEvent } from '../data/album';

interface AlbumCompactCardProps {
  event: AlbumEvent;
  surface?: 'surface' | 'canvas';
  HeadingTag?: 'h2' | 'h3';
  onClick?: () => void;
}

export function AlbumCompactCardContent({
  event,
  HeadingTag = 'h2',
}: {
  event: AlbumEvent;
  HeadingTag?: 'h2' | 'h3';
}) {
  const coverPhoto = event.photos[0];
  const photoCountLabel = `${event.photos.length} ${event.photos.length === 1 ? 'PHOTO' : 'PHOTOS'}`;

  return (
    <>
      <CornerCrosshairs
        variant={event.highlightCorner ? 'primary' : 'secondary'}
        size="sm"
        allCorners={false}
        zIndex
      />

      <div className="relative aspect-video w-full overflow-hidden bg-surface-container border-b border-outline-variant">
        {coverPhoto && (
          <img
            src={coverPhoto.imageUrl}
            alt={coverPhoto.alt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center block transition-transform duration-panel-switch group-hover:scale-[1.03]"
          />
        )}
        <span className="absolute top-2 right-2 bg-zinc-950/85 text-white border border-white/15 px-gutter-sm py-0.5 font-label text-label-sm tabular-nums">
          {photoCountLabel}
        </span>
      </div>

      <div className="p-gutter-md flex flex-col justify-between gap-gutter-sm flex-1">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-xs">
            <span className="font-label text-label-sm text-on-primary-container bg-primary-container border border-primary px-1.5 py-0.5 uppercase">
              {event.tag}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant bg-surface-container px-1.5 py-0.5 tabular-nums">
              {event.date}
            </span>
          </div>

          <HeadingTag className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors duration-state-change">
            {event.title}
          </HeadingTag>
        </div>

        <div className="pt-gutter-xs border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-on-surface-variant">
            {event.location}
          </span>
          <span className="font-label text-label-sm text-primary shrink-0">
            View Event -&gt;
          </span>
        </div>
      </div>
    </>
  );
}

export function AlbumCompactCard({
  event,
  surface = 'canvas',
  HeadingTag = 'h2',
  onClick,
}: AlbumCompactCardProps) {
  const cardBg = surface === 'surface' ? 'bg-surface' : 'bg-surface-canvas';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open ${event.title} (${event.photos.length} photos)`}
      className={`group relative w-full max-w-sm ${cardBg} border border-outline-variant hover:border-primary rounded-none flex flex-col text-left transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary`}
    >
      <AlbumCompactCardContent event={event} HeadingTag={HeadingTag} />
    </button>
  );
}
