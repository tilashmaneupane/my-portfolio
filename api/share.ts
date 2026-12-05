interface ShareMetaItem {
  title: string;
  description: string;
  image: string;
  path: string;
}

const ITEMS: Record<string, ShareMetaItem> = {
  'achievement:she-codes': {
    title: '1st Place — SHE Codes | Tilashma Neupane',
    description:
      'Earned 1st place with Team Code Red in the SHE Codes logical problem-solving competition organized by CSITAN & PK IT Club.',
    image: 'https://tilashmaneupane.com.np/images/achievements/she-codes.jpg',
    path: '/#achievement-she-codes',
  },
  'event:google-io-recap-2026': {
    title: 'Google I/O Recap 2026 | Tilashma Neupane',
    description:
      'Attending Google I/O Recap 2026 — exploring new developer tools, AI workflows, and community sessions.',
    image: 'https://tilashmaneupane.com.np/images/album/google-io-recap-2026-1.jpg',
    path: '/album#google-io-recap-2026',
  },
  'event:she-codes-2026': {
    title: 'SHE Codes 2026 | Tilashma Neupane',
    description:
      'Winning 1st place with Team Code Red at the SHE Codes logical problem-solving competition organized by CSITAN & PK IT Club.',
    image: 'https://tilashmaneupane.com.np/images/album/she-codes-2026-1.jpg',
    path: '/album#she-codes-2026',
  },
};

const DEFAULT_ITEM: ShareMetaItem = {
  title: 'Tilashma Neupane — Portfolio',
  description: 'Developer & Cybersecurity Enthusiast | BSc. CSIT',
  image: 'https://tilashmaneupane.com.np/images/achievements/she-codes.jpg',
  path: '/',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const rawType = (searchParams.get('type') || '').trim();
  const rawId = (searchParams.get('id') || '').trim();
  const version = (searchParams.get('v') || '').trim();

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

  const targetUrl = `${origin}${item.path}`;
  const shareParams = new URLSearchParams();
  if (rawType) shareParams.set('type', rawType);
  if (cleanId) shareParams.set('id', cleanId);
  if (version) shareParams.set('v', version);
  const query = shareParams.toString();
  const shareUrl = query ? `${origin}/api/share?${query}` : `${origin}/api/share`;

  const safeTitle = escapeHtml(item.title);
  const safeDescription = escapeHtml(item.description);
  const safeImage = escapeHtml(item.image);
  const safeShareUrl = escapeHtml(shareUrl);
  const safeTargetUrl = escapeHtml(targetUrl);

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${safeTitle}</title>
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${safeTitle}" />
  <meta property="og:description" content="${safeDescription}" />
  <meta property="og:image" content="${safeImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:url" content="${safeShareUrl}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${safeTitle}" />
  <meta name="twitter:description" content="${safeDescription}" />
  <meta name="twitter:image" content="${safeImage}" />
  <meta http-equiv="refresh" content="0;url=${safeTargetUrl}" />
  <script>window.location.replace(${JSON.stringify(targetUrl)});</script>
</head>
<body>Redirecting to <a href="${safeTargetUrl}">${safeTitle}</a>...</body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
