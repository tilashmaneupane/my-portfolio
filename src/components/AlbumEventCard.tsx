import { CornerCrosshairs } from './CornerCrosshairs';
import { ShareButtons } from './ShareButtons';
import { AlbumEvent } from '../data/album';

interface AlbumEventCardProps {
  event: AlbumEvent;
  onSelectPhoto: (photoIndex: number) => void;
  onBack?: () => void;
  surface?: 'surface' | 'canvas';
  HeadingTag?: 'h1' | 'h2' | 'h3';
}

export function AlbumEventCard({
  event,
  onSelectPhoto,
  onBack,
  surface = 'canvas',
  HeadingTag = 'h2',
}: AlbumEventCardProps) {
  const cardBg = surface === 'surface' ? 'bg-surface' : 'bg-surface-canvas';
  const tileBg = surface === 'surface' ? 'bg-surface-canvas' : 'bg-surface';
  const gridColsClass =
    event.photos.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2';
  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/album#${event.id}`
      : `/album#${event.id}`;

  return (
    <article
      id={`event-${event.id}`}
      className={`scroll-mt-20 relative ${cardBg} border border-outline-variant p-gutter-lg md:p-gutter-xl rounded-none flex flex-col gap-gutter-lg`}
    >
      <CornerCrosshairs
        variant={event.highlightCorner ? 'primary' : 'secondary'}
        size="md"
      />

      {onBack && (
        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            &lt;- Back to All Events
          </button>
          <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
            {String(event.photos.length).padStart(2, '0')} PHOTOS
          </span>
        </div>
      )}

      {/* Event Header */}
      <header className="flex flex-col gap-gutter-sm border-b border-outline-variant pb-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="font-label text-label-sm text-on-primary-container bg-primary-container border border-primary px-gutter-sm py-gutter-xs uppercase">
              {event.tag}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant bg-surface-container px-gutter-sm py-gutter-xs tabular-nums">
              {event.date}
            </span>
            <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-body-sm text-primary" aria-hidden="true">
                location_on
              </span>
              <span>{event.location}</span>
            </span>
          </div>
          {!onBack && (
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {String(event.photos.length).padStart(2, '0')} PHOTOS
            </span>
          )}
        </div>

        <HeadingTag className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
          {event.title}
        </HeadingTag>

        <p className="font-body text-body-md text-on-surface-variant max-w-prose">
          {event.caption}
        </p>

        <div className="pt-gutter-xs">
          <ShareButtons
            title={`${event.title} (${event.date})`}
            url={shareUrl}
            description={event.caption}
          />
        </div>
      </header>

      {/* Responsive Photo Grid */}
      <div className={`grid ${gridColsClass} gap-gutter-md md:gap-gutter-lg`}>
        {event.photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => onSelectPhoto(idx)}
            aria-label={`Open ${event.title} photo ${idx + 1} of ${event.photos.length}`}
            className={`group relative ${tileBg} border border-outline-variant hover:border-primary transition-colors duration-state-change text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary`}
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container relative">
              <img
                src={photo.imageUrl}
                alt={photo.alt}
                className={`w-full h-full object-cover ${photo.objectPositionClass ?? 'object-center'} block transition-transform duration-panel-switch group-hover:scale-[1.03]`}
              />
              <span className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-state-change absolute bottom-2 right-2 inline-flex items-center gap-gutter-xs bg-zinc-950/90 text-white px-gutter-sm py-gutter-xs font-label text-label-sm">
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  zoom_in
                </span>
                <span>
                  {String(idx + 1).padStart(2, '0')} / {String(event.photos.length).padStart(2, '0')}
                </span>
              </span>
            </div>
          </button>
        ))}
      </div>
    </article>
  );
}
