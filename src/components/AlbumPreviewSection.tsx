import { Link } from 'react-router-dom';
import { CornerCrosshairs } from './CornerCrosshairs';
import { AlbumCompactCardContent } from './AlbumCompactCard';
import { albumEvents } from '../data/album';

export function AlbumPreviewSection() {
  return (
    <section id="album" className="py-section border-b border-outline-variant bg-surface-canvas">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-primary">04 // EVENT ALBUM</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Event Album Preview
            </h2>
          </div>

          <Link
            to="/album"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm bg-surface text-on-surface border border-outline-variant hover:border-primary hover:text-primary rounded-sm transition-colors duration-state-change self-start md:self-auto"
          >
            <span className="font-label text-label-md">View Full Event Album -&gt;</span>
          </Link>
        </div>

        {albumEvents.length === 0 ? (
          <article className="relative bg-surface border border-outline-variant p-gutter-lg md:p-gutter-xl rounded-none flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <CornerCrosshairs variant="secondary" size="sm" />

            <div className="flex items-center gap-gutter-md">
              <div className="w-11 h-11 shrink-0 bg-primary-container text-primary border border-primary flex items-center justify-center rounded-sm">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  photo_library
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-primary">[ MEDIA: STANDBY ]</span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Event snapshots coming soon
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Photos from hackathons, technical workshops, and community meetups will be archived here.
                </p>
              </div>
            </div>

            <Link
              to="/album"
              className="self-start md:self-center shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm bg-surface-canvas text-on-surface border border-outline-variant hover:border-primary hover:text-primary rounded-sm transition-colors duration-state-change"
            >
              <span className="font-label text-label-md">Open Album -&gt;</span>
            </Link>
          </article>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {albumEvents.map((event) => (
              <Link
                key={event.id}
                to={`/album#${event.id}`}
                aria-label={`Open ${event.title} (${event.photos.length} photos)`}
                className="group relative w-full max-w-sm bg-surface border border-outline-variant hover:border-primary rounded-none flex flex-col text-left transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <AlbumCompactCardContent event={event} HeadingTag="h3" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
