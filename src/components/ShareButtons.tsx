import { MouseEvent, useEffect, useRef, useState } from 'react';

export type ShareContentType = 'event' | 'achievement' | 'blog';

export interface ShareButtonsProps {
  type: ShareContentType;
  id: string;
  title: string;
  description?: string;
  url?: string;
}

const DEFAULT_ORIGIN = 'https://tilashmaneupane.com.np';

export function normalizeShareId(id: string): string {
  return id
    .trim()
    .toLowerCase()
    .replace(/^event-/, '')
    .replace(/^achievement-/, '')
    .replace(/^blog-/, '');
}

export function buildShareUrl(type: ShareContentType, id: string): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : DEFAULT_ORIGIN;
  const cleanId = normalizeShareId(id);

  if (type === 'blog') {
    return `${origin}/blog/${encodeURIComponent(cleanId)}`;
  }

  if (type === 'event') {
    return `${origin}/album/${encodeURIComponent(cleanId)}`;
  }

  return `${origin}/#achievement-${encodeURIComponent(cleanId)}`;
}

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy fallback
    }
  }

  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ShareButtons({ type, id, title, description, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [igNotice, setIgNotice] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const igTimerRef = useRef<number | null>(null);

  const resolvedUrl = url ?? buildShareUrl(type, id);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (igTimerRef.current !== null) window.clearTimeout(igTimerRef.current);
    };
  }, []);

  const handleFacebook = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(resolvedUrl)}`;
    const width = 600;
    const height = 400;
    const left = Math.round((window.screen.width - width) / 2);
    const top = Math.round((window.screen.height - height) / 2);
    window.open(
      facebookUrl,
      'facebook-share-dialog',
      `width=${width},height=${height},left=${left},top=${top},noopener,noreferrer`
    );
  };

  const handleInstagram = async (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    const isMobile =
      typeof navigator !== 'undefined' &&
      /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title,
          text: description ? `${title} — ${description}` : title,
          url: resolvedUrl,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }

    await copyText(`${title} — ${resolvedUrl}`);
    setIgNotice(true);
    if (igTimerRef.current !== null) window.clearTimeout(igTimerRef.current);
    igTimerRef.current = window.setTimeout(() => setIgNotice(false), 2600);
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = async (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    await copyText(resolvedUrl);
    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const baseButtonClass =
    'inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-surface-canvas border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary rounded-sm font-label text-label-sm transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary';

  return (
    <div
      className="flex flex-wrap items-center gap-gutter-xs"
      onClick={(e) => e.stopPropagation()}
    >
      <span className="font-label text-label-sm text-on-surface-variant mr-1">SHARE:</span>

      <button
        type="button"
        onClick={handleFacebook}
        aria-label={`Share "${title}" on Facebook`}
        title="Share on Facebook"
        className={baseButtonClass}
      >
        <svg
          className="w-3.5 h-3.5 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M13.5 22v-8h2.7l.4-3H13.5V9.1c0-.9.2-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5Z" />
        </svg>
        <span>Facebook</span>
      </button>

      <button
        type="button"
        onClick={handleInstagram}
        aria-label={`Share "${title}" on Instagram`}
        title="Copy link & open Instagram"
        className={baseButtonClass}
      >
        <svg
          className="w-3.5 h-3.5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
        <span>Instagram</span>
      </button>

      <button
        type="button"
        onClick={handleCopyLink}
        aria-label={`Copy link for "${title}"`}
        title="Copy link"
        className={
          copied
            ? 'inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-surface-canvas border border-success text-success rounded-sm font-label text-label-sm transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-success'
            : baseButtonClass
        }
      >
        <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
          {copied ? 'check' : 'link'}
        </span>
        <span>{copied ? 'Copied!' : 'Copy Link'}</span>
      </button>

      {igNotice && (
        <span
          role="status"
          className="font-label text-label-sm text-on-primary-container bg-primary-container border border-primary px-2 py-1 rounded-sm"
        >
          Link copied! Opening Instagram...
        </span>
      )}
    </div>
  );
}
