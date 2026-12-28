interface ShareMetaItem {
  title: string;
  description: string;
  image: string;
  fallbackImage?: string;
  path: string;
  ogType?: 'website' | 'article';
}

const DEFAULT_FALLBACK_IMAGE =
  'https://tilashmaneupane.com.np/images/achievements/she-codes.jpg';

const ITEMS: Record<string, ShareMetaItem> = {
  'achievement:she-codes': {
    title: '1st Place — SHE Codes | Tilashma Neupane',
    description:
      'Earned 1st place with Team Code Red in the SHE Codes logical problem-solving competition organized by CSITAN & PK IT Club.',
    image: 'https://tilashmaneupane.com.np/images/achievements/she-codes.jpg',
    path: '/#achievement-she-codes',
    ogType: 'website',
  },
  'event:google-io-recap-2026': {
    title: 'Google I/O Recap 2026 | Tilashma Neupane',
    description:
      'Attending Google I/O Recap 2026 — exploring new developer tools, AI workflows, and community sessions.',
    image: 'https://tilashmaneupane.com.np/images/album/google-io-recap-2026-1.jpg',
    path: '/album/google-io-recap-2026',
    ogType: 'website',
  },
  'event:she-codes-2026': {
    title: 'SHE Codes 2026 | Tilashma Neupane',
    description:
      'Winning 1st place with Team Code Red at the SHE Codes logical problem-solving competition organized by CSITAN & PK IT Club.',
    image: 'https://tilashmaneupane.com.np/images/album/she-codes-2026-1.jpg',
    path: '/album/she-codes-2026',
    ogType: 'website',
  },
  'blog:before-i-learned-to-code-i-learned-to-think-she-codes': {
    title:
      'Before I Learned to Code, I Learned to Think: My Journey to First Place at She Codes | Tilashma Neupane',
    description:
      'A personal reflection on logical thinking, childhood puzzles, Think Like a Programmer, and how Team Code Red won first place at She Codes using C++.',
    image: 'https://tilashmaneupane.com.np/images/blog/she-codes-cover.jpg',
    path: '/blog/before-i-learned-to-code-i-learned-to-think-she-codes',
    ogType: 'article',
  },
  'blog:building-photo-studio-desktop-software': {
    title: 'From Paper Ledgers to Desktop Software: How We Built Photo Studio | Tilashma Neupane',
    description:
      "How we replaced 32 years of paper notebooks across my father's photo studios with a real-time desktop app built with React, Supabase (PostgreSQL), and Tauri v2.",
    image: 'https://tilashmaneupane.com.np/images/blog/photo-studio-cover.jpg',
    fallbackImage: DEFAULT_FALLBACK_IMAGE,
    path: '/blog/building-photo-studio-desktop-software',
    ogType: 'article',
  },
  'blog:understanding-the-how-backend-and-auto-updates': {
    title:
      'Understanding the "How": What Building the Backend and Auto-Updates Actually Taught Me | Tilashma Neupane',
    description:
      'Moving past AI-generated code to actually understand PostgreSQL, Supabase RLS, SECURITY DEFINER functions, and Tauri v2 auto-updates via GitHub Releases.',
    image: 'https://tilashmaneupane.com.np/images/blog/backend-auto-updates-cover.jpg',
    path: '/blog/understanding-the-how-backend-and-auto-updates',
    ogType: 'article',
  },
};

const DEFAULT_ITEM: ShareMetaItem = {
  title: 'Tilashma Neupane — Portfolio',
  description: 'Developer & Cybersecurity Enthusiast | BSc. CSIT',
  image: DEFAULT_FALLBACK_IMAGE,
  path: '/',
  ogType: 'website',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function resolveShareImage(item: ShareMetaItem): Promise<string> {
  if (!item.fallbackImage) return item.image;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000);
  try {
    const res = await fetch(item.image, {
      method: 'HEAD',
      signal: controller.signal,
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.startsWith('image/')) {
      return item.image;
    }
  } catch {
    // Fall back when the optional cover image is not yet deployed
  } finally {
    clearTimeout(timeoutId);
  }
  return item.fallbackImage;
}

const CANONICAL_ORIGIN = 'https://tilashmaneupane.com.np';

const CRAWLER_UA_REGEX =
  /(facebookexternalhit|Facebot|Twitterbot|LinkedInBot|WhatsApp|Discordbot|Slackbot|TelegramBot|Pinterest|meta-externalagent|Applebot)/i;

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const rawType = (searchParams.get('type') || '').trim().toLowerCase();
  const rawId = (searchParams.get('id') || '').trim().toLowerCase();
  const userAgent = request.headers.get('user-agent') || '';
  const isCrawler = CRAWLER_UA_REGEX.test(userAgent);

  const cleanId = rawId
    .replace(/^event-/, '')
    .replace(/^achievement-/, '')
    .replace(/^blog-/, '');

  const item =
    ITEMS[`${rawType}:${cleanId}`] ||
    ITEMS[`event:${cleanId}`] ||
    ITEMS[`achievement:${cleanId}`] ||
    ITEMS[`blog:${cleanId}`] ||
    DEFAULT_ITEM;

  const resolvedImage = await resolveShareImage(item);
  const siteOrigin = origin && origin !== 'null' ? origin : CANONICAL_ORIGIN;
  const targetUrl = `${siteOrigin}${item.path}`;
  const canonicalUrl = `${CANONICAL_ORIGIN}${item.path}`;

  const safeTitle = escapeHtml(item.title);
  const safeDescription = escapeHtml(item.description);
  const safeImage = escapeHtml(resolvedImage);
  const safeTargetUrl = escapeHtml(targetUrl);
  const safeCanonicalUrl = escapeHtml(canonicalUrl);
  const ogType = item.ogType ?? 'website';
  const humanRedirectTags = isCrawler
    ? ''
    : `
  <meta http-equiv="refresh" content="0;url=${safeTargetUrl}" />
  <script>window.location.replace(${JSON.stringify(targetUrl)});</script>`;

  const html = `<!doctype html>
<html lang="en" prefix="og: http://ogp.me/ns#">
<head>
  <meta charset="utf-8" />
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDescription}" />
  <meta name="author" content="Tilashma Neupane" />
  <link rel="canonical" href="${safeCanonicalUrl}" />
  <meta property="og:type" content="${ogType}" />
  <meta property="og:site_name" content="Tilashma Neupane" />
  <meta property="og:title" content="${safeTitle}" />
  <meta property="og:description" content="${safeDescription}" />
  <meta property="og:image" content="${safeImage}" />
  <meta property="og:image:secure_url" content="${safeImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${safeTitle}" />
  <meta property="og:url" content="${safeCanonicalUrl}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${safeTitle}" />
  <meta name="twitter:description" content="${safeDescription}" />
  <meta name="twitter:image" content="${safeImage}" />${humanRedirectTags}
</head>
<body>Redirecting to <a href="${safeTargetUrl}">${safeTitle}</a>...</body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
      Vary: 'User-Agent',
    },
  });
}
