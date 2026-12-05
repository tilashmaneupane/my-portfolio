import { achievements } from '../src/data/achievements';
import { albumEvents } from '../src/data/album';
import { blogs } from '../src/data/blogs';

const SITE_ORIGIN = 'https://tilashmaneupane.com.np';
const DEFAULT_IMAGE = `${SITE_ORIGIN}/images/achievements/she-codes.jpg`;
const DEFAULT_TITLE = 'Tilashma Neupane — Cybersecurity Practitioner & Developer';
const DEFAULT_DESCRIPTION =
  'Cybersecurity practitioner and developer building systems and logic software in C/C++, hardened web apps, and isolated Linux virtualized labs.';

interface ShareMeta {
  title: string;
  description: string;
  image: string;
  redirectTarget: string;
  ogType: 'website' | 'article';
}

interface ApiRequest {
  query?: Record<string, string | string[] | undefined>;
  url?: string;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => ApiResponse;
  send: (body: string) => void;
}

const KNOWN_SHARES: Record<string, ShareMeta> = {
  'achievement:she-codes': {
    title: '1st Place — SHE Codes | Tilashma Neupane',
    description:
      'Earned 1st place with Team Code Red in the SHE Codes logical problem-solving competition organized by CSITAN & PK IT Club.',
    image: `${SITE_ORIGIN}/images/achievements/she-codes.jpg`,
    redirectTarget: '/#achievement-she-codes',
    ogType: 'website',
  },
  'event:google-io-recap-2026': {
    title: 'Google I/O Recap 2026 | Tilashma Neupane',
    description:
      'Attending Google I/O Recap 2026 — exploring new developer tools, AI workflows, and community sessions.',
    image: `${SITE_ORIGIN}/images/album/google-io-recap-2026-1.jpg`,
    redirectTarget: '/album#event-google-io-recap-2026',
    ogType: 'website',
  },
  'event:she-codes-2026': {
    title: 'SHE Codes 2026 | Tilashma Neupane',
    description:
      'Winning 1st place with Team Code Red at the SHE Codes logical problem-solving competition organized by CSITAN & PK IT Club.',
    image: `${SITE_ORIGIN}/images/album/she-codes-2026-1.jpg`,
    redirectTarget: '/album#event-she-codes-2026',
    ogType: 'website',
  },
};

function toAbsoluteUrl(pathOrUrl?: string): string {
  if (!pathOrUrl) return DEFAULT_IMAGE;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_ORIGIN}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getQueryParam(req: ApiRequest, key: string): string {
  const raw = req.query?.[key];
  if (typeof raw === 'string') return raw;
  if (Array.isArray(raw) && typeof raw[0] === 'string') return raw[0];

  if (req.url) {
    try {
      const parsed = new URL(req.url, SITE_ORIGIN);
      return parsed.searchParams.get(key) ?? '';
    } catch {
      return '';
    }
  }
  return '';
}

function resolveShareMeta(type: string, id: string): ShareMeta {
  const normalizedId = id.replace(/^event-/, '').replace(/^achievement-/, '');
  const exactKey = `${type}:${normalizedId}`;
  if (KNOWN_SHARES[exactKey]) {
    return KNOWN_SHARES[exactKey];
  }

  if (type === 'achievement') {
    const item = achievements.find((a) => a.id === normalizedId);
    if (item) {
      return {
        title: `${item.badge} — ${item.title} | Tilashma Neupane`,
        description: item.description,
        image: toAbsoluteUrl(item.imagePath),
        redirectTarget: `/#achievement-${item.id}`,
        ogType: 'website',
      };
    }
  }

  if (type === 'event') {
    const event = albumEvents.find((e) => e.id === normalizedId);
    if (event) {
      return {
        title: `${event.title} | Tilashma Neupane`,
        description: event.caption,
        image: toAbsoluteUrl(event.photos[0]?.imageUrl),
        redirectTarget: `/album#event-${event.id}`,
        ogType: 'website',
      };
    }
  }

  if (type === 'blog') {
    const post = blogs.find((p) => p.slug === id || p.id === id);
    const slug = post?.slug ?? post?.id ?? id;
    if (post) {
      return {
        title: `${post.title} | Tilashma Neupane`,
        description: post.excerpt || post.lead || DEFAULT_DESCRIPTION,
        image: toAbsoluteUrl(post.coverImage),
        redirectTarget: `/blog?post=${encodeURIComponent(slug)}`,
        ogType: 'article',
      };
    }
    if (id) {
      return {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        image: DEFAULT_IMAGE,
        redirectTarget: `/blog?post=${encodeURIComponent(id)}`,
        ogType: 'article',
      };
    }
  }

  return {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    image: DEFAULT_IMAGE,
    redirectTarget: '/',
    ogType: 'website',
  };
}

export default function handler(req: ApiRequest, res: ApiResponse) {
  const type = getQueryParam(req, 'type').trim().toLowerCase();
  const id = getQueryParam(req, 'id').trim();

  const meta = resolveShareMeta(type, id);
  const shareUrl =
    type && id
      ? `${SITE_ORIGIN}/api/share?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`
      : SITE_ORIGIN;

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(meta.title)}</title>
    <meta name="description" content="${escapeHtml(meta.description)}" />
    <meta property="og:type" content="${meta.ogType}" />
    <meta property="og:title" content="${escapeHtml(meta.title)}" />
    <meta property="og:description" content="${escapeHtml(meta.description)}" />
    <meta property="og:image" content="${escapeHtml(meta.image)}" />
    <meta property="og:url" content="${escapeHtml(shareUrl)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />
    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />
    <meta name="twitter:image" content="${escapeHtml(meta.image)}" />
    <meta http-equiv="refresh" content="0;url=${escapeHtml(meta.redirectTarget)}" />
    <script>
      window.location.replace(${JSON.stringify(meta.redirectTarget)});
    </script>
  </head>
  <body>
    <p>Redirecting to <a href="${escapeHtml(meta.redirectTarget)}">${escapeHtml(meta.title)}</a>...</p>
  </body>
</html>`;

  res
    .status(200)
    .setHeader('Content-Type', 'text/html; charset=utf-8')
    .setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600')
    .send(html);
}
