import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CornerCrosshairs } from '../components/CornerCrosshairs';
import { AlbumCategory, albumCategories, albumPhotos } from '../data/album';

export function AlbumPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | AlbumCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Event Album — Tilashma Neupane';
  }, []);

  const visiblePhotos =
    activeFilter === 'all'
      ? albumPhotos
      : albumPhotos.filter((photo) => photo.category === activeFilter);

  const countLabel = `${String(visiblePhotos.length).padStart(2, '0')} ARTIFACTS INDEXED`;

  const currentPhoto =
    lightboxIndex !== null && visiblePhotos.length > 0
      ? visiblePhotos[(lightboxIndex + visiblePhotos.length) % visiblePhotos.length]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const handleFilterChange = (category: 'all' | AlbumCategory) => {
    setActiveFilter(category);
    setLightboxIndex(null);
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
                Field snapshots from hackathons, offensive security briefings, CTF labs, and community
                technical sessions.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="pt-gutter-xs">
              <div
                role="tablist"
                aria-label="Event album categories"
                className="inline-flex flex-wrap border border-outline-variant bg-surface p-gutter-xs gap-gutter-xs"
              >
                {albumCategories.map((cat) => {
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

        {/* Responsive Masonry Photo Grid or Clean Starter State */}
        <section className="py-section bg-surface">
          <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl">
            {visiblePhotos.length === 0 ? (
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
                      Drop photos into <code className="font-label text-label-sm bg-surface px-1 border border-outline-variant">/public/images/album/</code> and register them in <code className="font-label text-label-sm bg-surface px-1 border border-outline-variant">src/data/album.ts</code>.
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
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-gutter-lg space-y-gutter-lg">
                {visiblePhotos.map((photo, idx) => (
                  <article
                    key={photo.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`Open photo: ${photo.title}`}
                    onClick={() => setLightboxIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxIndex(idx);
                      }
                    }}
                    className="break-inside-avoid group relative bg-surface border border-outline-variant hover:border-primary transition-colors duration-state-change cursor-pointer"
                  >
                    <CornerCrosshairs
                      variant={photo.highlightCorner ? 'primary' : 'secondary'}
                      size="md"
                      allCorners={false}
                      zIndex
                    />
                    <div className="relative overflow-hidden bg-surface-container">
                      <img
                        src={photo.imageUrl}
                        alt={photo.title}
                        className="w-full h-auto object-cover block transition-transform duration-panel-switch group-hover:scale-105"
                      />
                      <div className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-state-change absolute inset-x-0 bottom-0 bg-secondary text-on-secondary p-gutter-md flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm text-primary-container">
                          {photo.tag} // {photo.date}
                        </span>
                        <p className="font-title text-title-md text-on-secondary">{photo.title}</p>
                        <span className="font-label text-label-sm text-outline">{photo.location}</span>
                      </div>
                    </div>
                    <div className="p-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-body text-body-sm font-semibold text-on-surface">
                          {photo.shortTitle}
                        </span>
                        <span className="font-label text-label-sm text-on-surface-variant">
                          {photo.shortLocation}
                        </span>
                      </div>
                      <span
                        className={`font-label text-label-sm px-gutter-sm py-gutter-xs tabular-nums ${
                          photo.highlightCorner
                            ? 'text-on-primary-container bg-primary-container'
                            : 'text-on-surface-variant bg-surface-container'
                        }`}
                      >
                        {photo.date}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Full-Screen Lightbox Modal Preview */}
      {currentPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
          className="fixed inset-0 z-50 bg-secondary/95 p-gutter-md md:p-gutter-xl flex items-center justify-center"
        >
          <div className="relative w-full max-w-4xl bg-surface border border-primary p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
            <CornerCrosshairs variant="primary" size="lg" />

            <div className="flex items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-label text-label-sm text-on-primary-container bg-primary-container px-gutter-sm py-gutter-xs">
                  {currentPhoto.tag}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  {currentPhoto.date}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIndex(null)}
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
                alt={currentPhoto.title}
                className="w-full h-full max-h-[65vh] object-contain"
              />
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pt-gutter-xs">
              <div className="flex flex-col gap-gutter-xs">
                <h2 id="lightbox-title" className="font-headline text-headline-sm text-on-surface">
                  {currentPhoto.title}
                </h2>
                <p className="font-label text-label-md text-primary">{currentPhoto.location}</p>
                <p className="font-body text-body-sm text-on-surface-variant max-w-prose">
                  {currentPhoto.description}
                </p>
              </div>
              <div className="flex items-center gap-gutter-sm shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
                    )
                  }
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface-canvas border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-label text-label-md transition-colors duration-state-change cursor-pointer"
                >
                  &lt;- Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % visiblePhotos.length
                    )
                  }
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change cursor-pointer"
                >
                  Next -&gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer variant="compact" />
    </div>
  );
}
