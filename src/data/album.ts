export type AlbumCategory = 'tech-event' | 'hackathons' | 'tech-talks' | 'community';

export interface AlbumPhoto {
  id: string;
  imageUrl: string;
  alt: string;
}

export interface AlbumEvent {
  id: string;
  title: string;
  date: string;
  category: AlbumCategory;
  tag: string;
  location: string;
  caption: string;
  highlightCorner?: boolean;
  photos: AlbumPhoto[];
}

export const albumCategories: { id: 'all' | AlbumCategory; label: string }[] = [
  { id: 'all', label: 'All Events' },
  { id: 'tech-event', label: 'Tech Event' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'tech-talks', label: 'Tech Talks' },
  { id: 'community', label: 'Community' },
];

export const albumEvents: AlbumEvent[] = [
  {
    id: 'google-io-recap-2026',
    title: 'Google I/O Recap 2026',
    date: '2026',
    category: 'tech-event',
    tag: 'Tech Event',
    location: 'Kathmandu, Nepal',
    caption:
      'Attending Google I/O Recap 2026 — exploring new developer tools, AI workflows, and community sessions.',
    highlightCorner: true,
    photos: [
      {
        id: 'google-io-recap-2026-1',
        imageUrl: '/images/album/google-io-recap-2026-1.jpg',
        alt: 'Google I/O Recap 2026 attendees group photo in Kathmandu, Nepal',
      },
      {
        id: 'google-io-recap-2026-2',
        imageUrl: '/images/album/google-io-recap-2026-2.jpg',
        alt: 'Developers attending a technical session at Google I/O Recap 2026',
      },
      {
        id: 'google-io-recap-2026-3',
        imageUrl: '/images/album/google-io-recap-2026-3.jpg',
        alt: 'Google I/O Recap Nepal 2026 tote bag with developer stickers and pins',
      },
      {
        id: 'google-io-recap-2026-4',
        imageUrl: '/images/album/google-io-recap-2026-4.jpg',
        alt: 'Google Developer Groups Kathmandu Human Bingo networking game card',
      },
    ],
  },
];

/*
// Template for adding Texas Hackathon 2025 or future events:
// Drop event photos into public/images/album/<event-slug>-1.jpg, -2.jpg, ...
// and add a new object to `albumEvents` above:
{
  id: 'texas-hackathon-2025',
  title: 'Texas Hackathon 2025',
  date: '2025',
  category: 'hackathons', // 'tech-event' | 'hackathons' | 'tech-talks' | 'community'
  tag: 'Hackathon',
  location: 'Kathmandu, Nepal',
  caption: 'Brief caption describing the event, build, and highlights.',
  highlightCorner: false,
  photos: [
    {
      id: 'texas-hackathon-2025-1',
      imageUrl: '/images/album/texas-hackathon-2025-1.jpg',
      alt: 'Descriptive alt text for photo 1',
    },
    {
      id: 'texas-hackathon-2025-2',
      imageUrl: '/images/album/texas-hackathon-2025-2.jpg',
      alt: 'Descriptive alt text for photo 2',
    },
  ],
},
*/
