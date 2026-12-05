export type BlogTopic = 'Offensive Security' | 'Linux' | 'Web Dev' | 'Write-ups';

export interface BlogSection {
  heading?: string;
  paragraph?: string;
  code?: string;
  bullets?: string[];
}

export interface BlogPost {
  id: string;
  slug?: string;
  topic: BlogTopic;
  date: string;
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
  'Offensive Security',
  'Linux',
  'Web Dev',
  'Write-ups',
];

export const blogs: BlogPost[] = [];

/*
// Template for adding future blog posts & write-ups:
{
  id: 'unique-post-slug',
  slug: 'unique-post-slug',
  topic: 'Offensive Security', // 'Offensive Security' | 'Linux' | 'Web Dev' | 'Write-ups'
  date: 'YYYY-MM-DD',
  readTime: '5 MIN READ',
  title: 'Post Title',
  excerpt: 'Short 1-2 sentence summary shown on cards.',
  lead: 'Opening lead paragraph displayed at the top of the reader view.',
  searchKeywords: 'space separated keywords for search matching',
  featured: false,
  sections: [
    {
      heading: '1. Section Heading',
      paragraph: 'Detailed technical explanation.',
    },
    {
      code: '# Optional code snippet',
    },
    {
      heading: '2. Key Takeaways',
      bullets: ['Takeaway one', 'Takeaway two'],
    },
  ],
},
*/
