export type BlogTopic =
  | 'Case Study'
  | 'Offensive Security'
  | 'Linux'
  | 'Web Dev'
  | 'Write-ups';

export interface BlogSection {
  heading?: string;
  paragraph?: string;
  paragraphs?: string[];
  quote?: string;
  code?: string;
  bullets?: string[];
  afterParagraphs?: string[];
}

export interface BlogPost {
  id: string;
  slug?: string;
  topic: BlogTopic;
  date: string;
  isoDate?: string;
  readTime: string;
  title: string;
  excerpt: string;
  lead: string;
  coverImage?: string;
  searchKeywords: string;
  featured?: boolean;
  sections: BlogSection[];
}

export const blogTopics: ('all' | BlogTopic)[] = [
  'all',
  'Case Study',
  'Offensive Security',
  'Linux',
  'Web Dev',
  'Write-ups',
];

export const blogs: BlogPost[] = [
  {
    id: 'building-photo-studio-desktop-software',
    slug: 'building-photo-studio-desktop-software',
    topic: 'Case Study',
    date: 'December 17, 2026',
    isoDate: '2026-12-17',
    readTime: '5 min read',
    title: 'From Paper Ledgers to Desktop Software: How We Built Photo Studio',
    excerpt:
      "How we replaced 32 years of paper notebooks across my father's photo studios with a real-time desktop app built with React, Supabase (PostgreSQL), and Tauri v2.",
    lead: "How we replaced 32 years of paper notebooks across my father's photo studios with a real-time desktop app built with React, Supabase (PostgreSQL), and Tauri v2.",
    coverImage: '/images/blog/photo-studio-cover.jpg',
    searchKeywords:
      'photo studio desktop software tauri v2 supabase postgresql react nepali-date-converter security definer rls latest.json case study nepal bsc csit',
    featured: false,
    sections: [
      {
        paragraphs: [
          'For 32 years, my father built his life around the photo studio business. At its peak, he was running six branches. On the outside it looked like growth, but behind the counter, everything still ran on paper notebooks and pens. Keeping track of which branch was selling what, where money was going, and where to invest next became too hard to manage by hand. Slowly, he had to hand branches over to staff until he was down to three.',
          'As a BSc. CSIT student, seeing the daily operations up close made one thing obvious: our decades-old paper system was holding the business back. About a month ago, I finally told him:',
        ],
        quote:
          '"Baba, we need to build our own software—something where we can clearly see the accounts, stock, and sales across every branch."',
        afterParagraphs: [
          'He backed the idea immediately. He brought 32 years of real-world studio knowledge—printing, framing, customer habits, and counter workflows—and I brought my technical curiosity. Together, we started building Photo Studio.',
        ],
      },
      {
        heading: 'Starting Small (and Learning to Strip Things Back)',
        paragraphs: [
          'I built the first prototype in Google AI Studio (Build mode). My early blueprint looked impressive on paper, packed with features like a Central Warehouse, in-transit stock dispatches, complex combo recipes, hardware activation keys, 2FA, and card payments.',
          'The moment I pictured someone actually standing at a busy shop counter using it, I realized it was way too complicated. So we kept simplifying:',
        ],
        bullets: [
          '**Moved to a real stack:** I exported the project into Google Antigravity, wired it to a Supabase (PostgreSQL) backend, and wrapped it as a native Windows desktop app with Tauri v2.',
          '**Removed the clutter:** We dropped the Central Warehouse, SKU codes, card payments, low-stock threshold alerts, and complex combo setup screens.',
          '**Built around real Nepal studio workflows:** Payment options became strictly Cash (NPR) and Fonepay QR (plus Advance / Pay Later), dates switched to Nepali Bikram Sambat (BS) via `nepali-date-converter`, and the catalog organized into clean categories like PP & Visa Photos (PP-8, PP-4, Visa 2×2", MRP 45×45 mm, Canada Visa, Chinese Visa), In-Store Prints, Lab & Outside Prints (like Lab 4R and Polaroid with zero shop paper deducted), Frames, and Custom / Glass orders.',
          '**Kept it easy for anyone to use:** Short English labels, large color-coded buttons, a single combined search-and-dropdown box, and an automatic End-of-Month (EOM) printable report with CSV export.',
        ],
      },
      {
        heading: 'What Building It Actually Taught Me',
        paragraphs: [
          'One of the most honest parts of this journey was realizing that early on, I understood what the app was doing, just not how it was doing it underneath. Instead of settling for "it works," I slowed down and dug into the backend.',
          'That curiosity pushed me to actually learn:',
        ],
        bullets: [
          '**How relational databases work:** Splitting branches, products, inventory, sales, wastage, and expenses into connected PostgreSQL tables.',
          '**SQL & database-level security:** Writing `SECURITY DEFINER` RPC functions and Row-Level Security (RLS) policies so staff can record sales without being able to overwrite stock counts or view admin-only data.',
        ],
      },
      {
        heading: 'The Problems I Hit Along the Way',
        paragraphs: [
          'Nothing worked smoothly on the first try. Every major milestone came with a hurdle that forced me to debug instead of guess:',
        ],
        bullets: [
          '**Missing signing keys:** Packaging the desktop app with Tauri v2 requires loading `TAURI_SIGNING_PRIVATE_KEY` and its password into PowerShell to generate signed updater artifacts before running `npm run tauri build`.',
          "**Fractional paper and off-cut math:** Real shop printing doesn't always use full sheets—PP-4 and single Polaroid prints use 0.5 of a 4R Photo Sheet, and cutting an A4 sheet for a 6R or 5R print leaves a usable off-cut of the other size. Updating inventory columns to `numeric(10, 2)` and building a zero-base off-cut pool kept the counts accurate.",
          '**The auto-update battle (Supabase vs. GitHub):** This was the biggest learning curve. Hosting updates on Supabase Storage led to 404 mismatches from spaces in filenames and 400 Bad Request errors. Switching update hosting to GitHub Releases solved the download issue, though I still had to work through `The signature verification failed` loops caused by missing URL fields in `latest.json`, mismatched `.exe` / `.sig` builds, and older public keys compiled into already-installed versions. Generating `latest.json` cleanly via PowerShell with hyphenated filenames finally got auto-updates working reliably.',
        ],
      },
      {
        heading: "Where We Are Now (And What's Next)",
        paragraphs: [
          'Today, Photo Studio is officially up and running in two of our branches. From morning opening to closing, it gives us:',
        ],
        bullets: [
          'Clear daily income and expense tracking across printing, framing, and studio services.',
          'Real-time stock visibility so we know exactly what is on the shelf.',
          'Pending payment tracking with alerts within a week for unpaid balances.',
          'Remote visibility into which branch is selling what—and what services are actually in demand—from anywhere in the world.',
        ],
        afterParagraphs: [
          "This project solved a problem my family lived with for over three decades, and it turned textbook CSIT ideas into skills I used in the real world. After more testing and refinement inside our own studios, our goal is to make Photo Studio available to other photo studio owners in the coming months—with every business's data kept strictly secure.",
          'More updates to come as we keep building, testing, and improving.',
        ],
      },
    ],
  },
];

/*
// Template for adding future blog posts & write-ups:
{
  id: 'unique-post-slug',
  slug: 'unique-post-slug',
  topic: 'Case Study', // 'Case Study' | 'Offensive Security' | 'Linux' | 'Web Dev' | 'Write-ups'
  date: 'December 17, 2026',
  isoDate: '2026-12-17',
  readTime: '5 min read',
  title: 'Post Title',
  excerpt: 'Short 1-2 sentence summary shown on cards.',
  lead: 'Opening lead paragraph displayed at the top of the reader view.',
  coverImage: '/images/blog/your-cover.jpg',
  searchKeywords: 'space separated keywords for search matching',
  featured: false,
  sections: [
    {
      heading: 'Section Heading',
      paragraphs: ['Detailed technical explanation with **bold** and `inline code`.'],
      quote: 'Optional pull quote.',
      code: '# Optional code block',
      bullets: ['**Point one:** Detail here'],
      afterParagraphs: ['Optional closing paragraph after bullets.'],
    },
  ],
},
*/
