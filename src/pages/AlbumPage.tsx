import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CornerCrosshairs } from '../components/CornerCrosshairs';
import { AlbumEventCard } from '../components/AlbumEventCard';
import { AlbumLightbox } from '../components/AlbumLightbox';
import { AlbumCategory, albumCategories, albumEvents } from '../data/album';

export function AlbumPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | AlbumCategory>('all');
  const [lightboxState, setLightboxState] = useState<{
    eventId: string;
    photoIndex: number;
  } | null>(null);

  useEffect(() => {
    document.title = 'Event Album — Tilashma Neupane';
  }, []);

  const availableCategories = albumCategories.filter(
    (cat) => cat.id === 'all' || albumEvents.some((event) => event.category === cat.id)
  );

  const visibleEvents =
    activeFilter === 'all'
      ? albumEvents
      : albumEvents.filter((event) => event.category === activeFilter);

  const totalVisiblePhotos = visibleEvents.reduce((sum, event) => sum + event.photos.length, 0);
  const countLabel = `${String(visibleEvents.length).padStart(2, '0')} EVENT${visibleEvents.length === 1 ? '' : 'S'} // ${String(totalVisiblePhotos).padStart(2, '0')} PHOTOS`;

  const activeEvent =
    lightboxState !== null
      ? visibleEvents.find((event) => event.id === lightboxState.eventId) ?? null
      : null;

  const handleFilterChange = (category: 'all' | AlbumCategory) => {
    setActiveFilter(category);
    setLightboxState(null);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />

      <main id="top" className="flex-1">
        {/* Album Header & Category Filter Tabs */}
        <section className="tactical-grid-bg border-b border-outline-variant py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <Link
                to="/"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>Back to Portfolio</span>
              </Link>
              <span className="font-label text-label-md text-on-primary-container bg-primary-container border border-primary px-gutter-sm py-gutter-xs tabular-nums">
                {countLabel}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-primary">
                // EVENT ALBUM
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
                Event Album
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
                Field snapshots from tech events, hackathons, developer conferences, and community
                sessions.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="pt-gutter-xs">
              <div
                role="tablist"
                aria-label="Event album categories"
                className="inline-flex flex-wrap border border-outline-variant bg-surface p-gutter-xs gap-gutter-xs"
              >
                {availableCategories.map((cat) => {
                  const active = activeFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => handleFilterChange(cat.id)}
                      className={`px-gutter-sm md:px-gutter-md py-gutter-sm transition-colors duration-state-change ease-state-change cursor-pointer ${
                        active
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <span className="font-label text-label-md">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Event Album Sections */}
        <section className="py-section bg-surface">
          <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
            {visibleEvents.length === 0 ? (
              <article className="relative bg-surface-canvas border border-outline-variant p-gutter-lg md:p-gutter-xl rounded-none flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
                <CornerCrosshairs variant="primary" size="md" />

                <div className="flex items-start gap-gutter-md">
                  <div className="w-12 h-12 shrink-0 bg-primary-container text-primary border border-primary flex items-center justify-center rounded-sm">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      photo_library
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-primary">[ MEDIA: STANDBY ]</span>
                    <h2 className="font-headline text-headline-sm text-on-surface">
                      Event snapshots coming soon
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                      Drop photos into{' '}
                      <code className="font-label text-label-sm bg-surface px-1 border border-outline-variant">
                        /public/images/album/
                      </code>{' '}
                      and register them in{' '}
                      <code className="font-label text-label-sm bg-surface px-1 border border-outline-variant">
                        src/data/album.ts
                      </code>
                      .
                    </p>
                  </div>
                </div>

                <Link
                  to="/"
                  className="self-start md:self-center shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-primary text-on-primary hover:bg-primary-hover rounded-sm transition-colors duration-state-change"
                >
                  <span className="font-label text-label-lg">Back to Portfolio -&gt;</span>
                </Link>
              </article>
            ) : (
              visibleEvents.map((event) => (
                <AlbumEventCard
                  key={event.id}
                  event={event}
                  surface="canvas"
                  HeadingTag="h2"
                  onSelectPhoto={(photoIndex) =>
                    setLightboxState({ eventId: event.id, photoIndex })
                  }
                />
              ))
            )}
          </div>
        </section>
      </main>

      <AlbumLightbox
        event={activeEvent}
        photoIndex={lightboxState?.photoIndex ?? null}
        onClose={() => setLightboxState(null)}
        onSelectIndex={(nextIndex) => {
          if (!activeEvent) return;
          setLightboxState({ eventId: activeEvent.id, photoIndex: nextIndex });
        }}
      />

      <Footer variant="compact" />
    </div>
  );
}
