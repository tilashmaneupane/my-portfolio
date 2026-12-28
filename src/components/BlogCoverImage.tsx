import { useEffect, useState } from 'react';

interface BlogCoverImageProps {
  src?: string;
  alt: string;
  topic: string;
  title: string;
  variant?: 'card' | 'reader';
}

export function BlogCoverImage({
  src,
  alt,
  topic,
  title,
  variant = 'card',
}: BlogCoverImageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  const showImage = Boolean(src) && !imgFailed;

  const containerClass =
    variant === 'reader'
      ? 'aspect-video w-full overflow-hidden border border-outline-variant bg-surface-container'
      : 'aspect-video w-full overflow-hidden border-b border-outline-variant bg-surface-container';

  return (
    <div className={containerClass}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center block transition-transform duration-panel-switch group-hover:scale-[1.02]"
        />
      ) : (
        <div className="w-full h-full tactical-grid-bg bg-gradient-to-br from-primary-container via-surface-container to-surface flex flex-col justify-between p-gutter-md md:p-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-on-primary bg-primary px-gutter-sm py-0.5 uppercase">
              {topic}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant">
              TECHNICAL BLOG
            </span>
          </div>
          <div className="flex items-end justify-between gap-gutter-md">
            <p className="font-headline text-title-md md:text-headline-sm text-on-surface line-clamp-2 max-w-xl">
              {title}
            </p>
            <span className="material-symbols-outlined text-headline-md text-primary shrink-0" aria-hidden="true">
              article
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
