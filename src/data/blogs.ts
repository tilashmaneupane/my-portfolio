export type BlogTopic =
  | 'Case Study'
  | 'Engineering Notes'
  | 'Competition & Mindset'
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
  orderedList?: string[];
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
  'Engineering Notes',
  'Competition & Mindset',
  'Offensive Security',
  'Linux',
  'Web Dev',
  'Write-ups',
];

export const blogs: BlogPost[] = [
  {
    id: 'before-i-learned-to-code-i-learned-to-think-she-codes',
    slug: 'before-i-learned-to-code-i-learned-to-think-she-codes',
    topic: 'Competition & Mindset',
    date: 'December 28, 2026',
    isoDate: '2026-12-28',
    readTime: '4 min read',
    title: 'Before I Learned to Code, I Learned to Think: My Journey to First Place at She Codes',
    excerpt:
      'A personal reflection on logical thinking, childhood puzzles, Think Like a Programmer, and how Team Code Red won first place at She Codes using C++.',
    lead: 'A personal reflection on logical thinking, childhood puzzles, Think Like a Programmer, and how Team Code Red won first place at She Codes using C++.',
    coverImage: '/images/blog/she-codes-cover.jpg',
    searchKeywords:
      'she codes team code red c++ hackerrank think like a programmer logical thinking problem solving competition mindset sudoku river-crossing puzzle number tile game first place',
    featured: false,
    sections: [
      {
        paragraphs: [
          '*A personal reflection on logical thinking, childhood games, and the power of problem-solving.*',
          'Sometimes, the things that prepare us for our biggest achievements are the things we least expect.',
          'Recently, I had the opportunity to participate in She Codes, a coding competition where teams competed by solving different programming problems using the languages they were familiar with. My team, Team Code Red, chose C++ as our programming language, and to our excitement, we secured first place.',
          "But when I look back at the experience, I realise that what helped me the most wasn't just knowing how to write code. It was something I had started developing long before I even understood what programming really meant: logical thinking.",
          'And surprisingly, a book I had read before the competition played a significant role in that.',
        ],
      },
      {
        heading: 'It started with a book',
        paragraphs: [
          "Before participating in the competition, I had studied the first chapter of *Think Like a Programmer*. At the time, I didn't know just how useful that chapter would turn out to be.",
          'The chapter introduced different ways of approaching problems through logic and structured thinking. Instead of immediately looking for an answer, it encouraged me to understand the problem, recognise patterns, break things down, and think through possible solutions.',
          'Some of the examples were surprisingly familiar.',
          'There was the classic river-crossing puzzle, where you have to figure out how to transport different things across a river while following certain restrictions. There was Sudoku, a puzzle I remembered playing quite often during my 12th-grade days. And then there was the number tile game, something that probably brings back memories for many of us who grew up using computers in school laboratories.',
        ],
      },
      {
        heading: 'From school computer labs to problem-solving',
        paragraphs: [
          'Remember those computer lab days?',
          "We would sometimes find ourselves playing games on the computers when we were supposed to be doing something else, occasionally trying to hide it from the teacher so we wouldn't get caught.",
          'The number tile game was one of those familiar games. At the time, it was simply entertainment. We wanted to arrange the numbers, make the right moves, and reach the desired outcome.',
          'Sudoku was another game I enjoyed. What seemed like a simple puzzle was actually teaching me to observe patterns, eliminate possibilities, and make decisions based on the information available.',
          'And the river-crossing puzzle? It taught me something different: sometimes, solving a problem requires thinking several steps ahead rather than focusing only on the immediate move.',
          'Looking back, I find it fascinating that these seemingly ordinary activities were quietly helping me develop the kind of thinking that programming would eventually demand.',
          "I wasn't consciously learning algorithms or studying computational thinking. I was simply playing games, solving puzzles, making mistakes, and trying again.",
        ],
      },
      {
        heading: 'When the competition put that thinking to the test',
        paragraphs: [
          'During She Codes, we were given programming problems on HackerRank, along with certain constraints that our solutions had to satisfy.',
          'And this is where I started noticing the connection.',
          "It wasn't simply about knowing C++ syntax or remembering how to write a particular piece of code. We had to understand what the problem was asking, identify the restrictions, think about possible approaches, and come up with a logical solution.",
          "There were moments when jumping straight into writing code wasn't the best approach.",
          'Instead, we needed to pause and think.',
          'What exactly is the problem? What are the possible cases? Are there any restrictions? Will this approach work for every situation?',
          'These questions reminded me of the problem-solving approaches I had encountered in the first chapter of *Think Like a Programmer*.',
          'The river-crossing puzzle, Sudoku, and the number tile game suddenly felt like more than just games or textbook examples. They represented different ways of approaching problems, recognising patterns, making decisions, and thinking ahead.',
          "I realised that programming wasn't just about instructing a computer to do something. It was about developing a way of thinking that allowed me to figure out what needed to be done in the first place.",
          'And that understanding made a difference.',
        ],
      },
      {
        heading: 'The lesson I took away',
        paragraphs: [
          'Winning first place at She Codes was definitely exciting, but the experience gave me something more valuable than a position or a certificate.',
          'It made me realise that being a good programmer is not just about how well you know a programming language; it is also about how well you can think through a problem.',
          'You can learn the syntax of C++, Python, Java, or any other language. You can memorise functions, practise coding questions, and become familiar with different programming concepts.',
          'But when you are presented with a problem you have never encountered before, your ability to think logically, recognise patterns, and develop a solution becomes incredibly important.',
          "Sometimes, the foundation for that ability comes from places we don't even recognise.",
          'It might come from solving Sudoku puzzles in school, playing number games during computer lab periods, attempting a river-crossing puzzle in a book, or simply being curious enough to figure out how something works.',
        ],
      },
      {
        heading: 'A thought for anyone learning to code',
        paragraphs: [
          'If there is one thing I would like to share with anyone who is beginning their programming journey, it is this:',
          "**Don't just learn to write code. Learn to think.**",
          "Solve puzzles. Play logic games. Challenge yourself with problems that require you to think differently. Don't rush to find the answer. Enjoy the process of figuring things out.",
          'Because sometimes, the skills you develop while doing something completely unrelated to programming might become the very skills that help you solve a programming problem someday.',
          'And perhaps that is my favourite part of this entire experience.',
          "Before I learned to write better code, I was already learning how to think like a programmer. I just didn't know it yet.",
        ],
      },
    ],
  },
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
  {
    id: 'understanding-the-how-backend-and-auto-updates',
    slug: 'understanding-the-how-backend-and-auto-updates',
    topic: 'Engineering Notes',
    date: 'December 17, 2026',
    isoDate: '2026-12-17',
    readTime: '4 min read',
    title:
      'Understanding the "How": What Building the Backend and Auto-Updates Actually Taught Me',
    excerpt:
      'Moving past AI-generated code to actually understand PostgreSQL, Supabase RLS, SECURITY DEFINER functions, and Tauri v2 auto-updates via GitHub Releases.',
    lead: 'Moving past AI-generated code to actually understand PostgreSQL, Supabase RLS, SECURITY DEFINER functions, and Tauri v2 auto-updates via GitHub Releases.',
    coverImage: '/images/blog/backend-auto-updates-cover.jpg',
    searchKeywords:
      'postgresql supabase rls security definer notify pgrst reload schema tauri v2 auto-updates github releases latest.json app-updates exe sig engineering notes',
    featured: false,
    sections: [
      {
        paragraphs: [
          'When you first start building an app with AI tools, there is a strange moment where everything works—buttons click, screens change, data saves—yet you still feel a little disconnected from what is actually happening underneath. That is exactly where I found myself while building Photo Studio ERP. I understood what was going on in the app, just not how it was being done.',
          'Instead of ignoring that feeling and just hitting "copy-paste," it pushed me to slow down and actually look under the hood.',
        ],
      },
      {
        heading: 'Stepping Into the Backend, Databases, and SQL',
        paragraphs: [
          'Once I started digging into the backend, things began to click. Seeing how our app connected to Supabase and PostgreSQL turned "database" from a vague buzzword into something real and structured:',
        ],
        bullets: [
          'Every part of our studio—branches, products, inventory, sales, advances, wastage, and monthly expenses—lived inside its own connected table.',
          "Running SQL migrations in the Supabase SQL Editor taught me that the database isn't just passive storage; it actively enforces rules.",
          'Concepts like `SECURITY DEFINER` RPC functions and Row-Level Security (RLS) made complete sense once I tied them to real shop problems—like making sure staff can record a sale without directly editing stock counts or seeing owner cost prices.',
          'Even the errors became teachers. Debugging a rejected insert forced me to check `CHECK` constraints, inspect table rules, and reload the schema cache (`NOTIFY pgrst, \'reload schema\';`) instead of guessing what went wrong.',
        ],
        afterParagraphs: [
          "For the first time, I wasn't just watching code get generated—I was starting to understand why it was written that way.",
        ],
      },
      {
        heading: 'The Auto-Update Detour: Supabase vs. GitHub',
        paragraphs: [
          'The biggest hands-on lesson came when it was time to ship desktop updates automatically. Since our app runs as a native Windows desktop app built with Tauri v2, every change we made to the interface meant we needed a clean way for shop computers to download the latest signed installer on their own.',
          'I tried two different routes to make it work:',
        ],
        orderedList: [
          '**Supabase Storage first:** It felt natural to keep everything inside the project we already had. I uploaded the installer and `latest.json` manifest to a public `app-updates` bucket—only to run into broken/truncated URLs, 404 mismatches, and frustrating `400 Bad Request` errors when Tauri tried to pull the update.',
          "**Switching to GitHub Releases:** Next, I moved the update hosting over to GitHub Releases. It wasn't instant magic—I still had to figure out clean filenames without spaces, matching `.exe` and `.sig` signatures, and exact `latest.json` formatting.",
        ],
        afterParagraphs: [
          'When GitHub Releases finally served the update cleanly and everything lined up, it felt like a real breakthrough.',
        ],
      },
      {
        heading: 'What Stuck With Me',
        paragraphs: [
          'Looking back, the final working feature is only half the win. The real takeaway was realizing how much you learn the moment you stop settling for "it works" and start asking "how does this work?" Between writing SQL, wiring up backend security rules, and troubleshooting real deployment issues across Supabase and GitHub, this project turned abstract CSIT concepts into skills I actually used to solve a real-world problem.',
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
