const ITEMS: Record<string, { title: string; description: string; image: string; path: string }> = {
       "achievement:she-codes": {
         title: "1st Place — SHE Codes | Tilashma Neupane",
         description: "Earned 1st place with Team Code Red in the SHE Codes logical problem-solving competition organized by CSITAN & PK IT Club.",
         image: "[https://tilashmaneupane.com.np/images/achievements/she-codes.jpg](https://tilashmaneupane.com.np/images/achievements/she-codes.jpg)",
         path: "/#achievement-she-codes",
       },
       "event:google-io-recap-2026": {
         title: "Google I/O Recap 2026 | Tilashma Neupane",
         description: "Attending Google I/O Recap 2026 — exploring new developer tools, AI workflows, and community sessions.",
         image: "[https://tilashmaneupane.com.np/images/album/google-io-recap-2026-1.jpg](https://tilashmaneupane.com.np/images/album/google-io-recap-2026-1.jpg)",
         path: "/album#event-google-io-recap-2026",
       },
       "event:she-codes-2026": {
         title: "SHE Codes 2026 | Tilashma Neupane",
         description: "Winning 1st place with Team Code Red at the SHE Codes logical problem-solving competition organized by CSITAN & PK IT Club.",
         image: "[https://tilashmaneupane.com.np/images/album/she-codes-2026-1.jpg](https://tilashmaneupane.com.np/images/album/she-codes-2026-1.jpg)",
         path: "/album#event-she-codes-2026",
       },
     };

     export function GET(request: Request) {
       const { searchParams, origin } = new URL(request.url);
       const type = searchParams.get("type") || "";
       const id = searchParams.get("id") || "";
       const item = ITEMS[`${type}:${id}`] || {
         title: "Tilashma Neupane — Portfolio",
         description: "Developer & Cybersecurity Enthusiast | BSc. CSIT",
         image: "[https://tilashmaneupane.com.np/images/achievements/she-codes.jpg](https://tilashmaneupane.com.np/images/achievements/she-codes.jpg)",
         path: "/",
       };

       const targetUrl = `${origin}${item.path}`;
       const shareUrl = `${origin}/api/share?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`;

       const html = `<!doctype html>
     <html lang="en">
     <head>
       <meta charset="utf-8" />
       <title>${item.title}</title>
       <meta property="og:type" content="website" />
       <meta property="og:title" content="${item.title}" />
       <meta property="og:description" content="${item.description}" />
       <meta property="og:image" content="${item.image}" />
       <meta property="og:url" content="${shareUrl}" />
       <meta name="twitter:card" content="summary_large_image" />
       <meta name="twitter:title" content="${item.title}" />
       <meta name="twitter:description" content="${item.description}" />
       <meta name="twitter:image" content="${item.image}" />
       <meta http-equiv="refresh" content="0;url=${targetUrl}" />
       <script>window.location.replace(${JSON.stringify(targetUrl)});</script>
     </head>
     <body>Redirecting to <a href="${targetUrl}">${item.title}</a>...</body>
     </html>`;

       return new Response(html, {
         status: 200,
         headers: { "Content-Type": "text/html; charset=utf-8" },
       });
     }