import { useEffect, useState } from 'react';
import { CornerCrosshairs } from './CornerCrosshairs';
import { AchievementItem, achievements } from '../data/achievements';

function AchievementPhotoFrame({
  item,
  onExpand,
}: {
  item: AchievementItem;
  onExpand: (item: AchievementItem, hasImage: boolean) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure className="relative bg-surface-canvas border border-outline-variant p-gutter-xs">
      <CornerCrosshairs variant="primary" size="md" />
      <button
        type="button"
        onClick={() => onExpand(item, !imgFailed)}
        aria-label={`Expand photo for ${item.title}`}
        className="group relative block w-full text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="aspect-video w-full overflow-hidden bg-surface-container relative">
          {!imgFailed ? (
            <>
              <img
                src={item.imagePath}
                alt={item.imageAlt}
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover transition-transform duration-panel-switch group-hover:scale-[1.02]"
              />
              <span className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-state-change absolute bottom-2 right-2 inline-flex items-center gap-gutter-xs bg-secondary text-on-secondary px-gutter-sm py-gutter-xs font-label text-label-sm">
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  zoom_in
                </span>
                EXPAND
              </span>
            </>
          ) : (
            <div className="w-full h-full tactical-grid-bg flex flex-col items-center justify-center gap-gutter-sm p-gutter-md text-center border border-dashed border-outline">
              <div className="w-10 h-10 bg-primary-container text-primary border border-primary flex items-center justify-center rounded-sm">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  emoji_events
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-primary">
                  1ST PLACE // {item.team.toUpperCase()}
                </span>
                <span className="font-body text-body-sm font-medium text-on-surface">
                  SHE Codes — {item.organizers}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  Photo slot: public{item.imagePath}
                </span>
              </div>
            </div>
          )}
        </div>
      </button>
      <figcaption className="pt-gutter-xs px-gutter-xs flex items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-sm text-on-surface-variant">
          {item.imagePath}
        </span>
        <span className="font-label text-label-sm text-on-primary-container">16:9 FRAME</span>
      </figcaption>
    </figure>
  );
}

export function AchievementsSection() {
  const [lightboxItem, setLightboxItem] = useState<{
    item: AchievementItem;
    hasImage: boolean;
  } | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem]);

  return (
    <section id="achievements" className="py-section border-b border-outline-variant bg-surface-canvas">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-primary">
            02 // ACHIEVEMENTS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Achievements &amp; Competitions
          </h2>
        </div>

        <div className="flex flex-col gap-gutter-lg">
          {achievements.map((item) => (
            <article
              key={item.id}
              className="relative bg-surface border border-primary p-gutter-lg md:p-gutter-xl rounded-none grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center"
            >
              <CornerCrosshairs variant="primary" size="lg" />

              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <div className="flex items-start gap-gutter-md">
                  <div className="w-12 h-12 shrink-0 bg-primary text-on-primary flex items-center justify-center rounded-sm">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      emoji_events
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <span className="font-label text-label-md text-on-primary bg-primary px-gutter-sm py-gutter-xs">
                        {item.badge.toUpperCase()}
                      </span>
                      <span className="font-label text-label-md text-on-surface-variant">
                        {item.team}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-on-surface">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                  {item.description}
                </p>

                <div className="pt-gutter-sm border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {item.organizers}
                  </span>
                  <span className="font-label text-label-sm text-on-primary-container bg-primary-container border border-primary px-gutter-sm py-gutter-xs">
                    {item.languageTag}
                  </span>
                </div>
              </div>

              {/* 16:9 Side-by-Side Framed Photo Slot with Lightbox */}
              <div className="lg:col-span-5">
                <AchievementPhotoFrame
                  item={item}
                  onExpand={(selected, hasImage) =>
                    setLightboxItem({ item: selected, hasImage })
                  }
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Achievement Photo */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
          className="fixed inset-0 z-50 bg-secondary/95 p-gutter-md md:p-gutter-xl flex items-center justify-center"
        >
          <div className="relative w-full max-w-4xl bg-surface border border-primary p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
            <CornerCrosshairs variant="primary" size="lg" />

            <div className="flex items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-label text-label-sm text-on-primary bg-primary px-gutter-sm py-gutter-xs">
                  {lightboxItem.item.badge.toUpperCase()}
                </span>
                <span className="font-label text-label-sm text-on-primary-container bg-primary-container px-gutter-sm py-gutter-xs">
                  {lightboxItem.item.languageTag}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxItem(null)}
                className="inline-flex items-center justify-center w-9 h-9 bg-surface-canvas border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="aspect-video w-full bg-surface-container border border-outline-variant flex items-center justify-center overflow-hidden max-h-[65vh]">
              {lightboxItem.hasImage ? (
                <img
                  src={lightboxItem.item.imagePath}
                  alt={lightboxItem.item.imageAlt}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full tactical-grid-bg flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center">
                  <div className="w-12 h-12 bg-primary-container text-primary border border-primary flex items-center justify-center rounded-sm">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      emoji_events
                    </span>
                  </div>
                  <p className="font-headline text-headline-sm text-on-surface">
                    {lightboxItem.item.title}
                  </p>
                  <p className="font-label text-label-sm text-on-surface-variant">
                    Add your 16:9 photo at public{lightboxItem.item.imagePath}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
              <h3 id="achievement-lightbox-title" className="font-headline text-headline-sm text-on-surface">
                {lightboxItem.item.title} — {lightboxItem.item.team}
              </h3>
              <p className="font-label text-label-md text-primary">
                {lightboxItem.item.organizers}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant max-w-prose">
                {lightboxItem.item.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
