export type AlbumCategory =
  | 'tech-event'
  | 'competition'
  | 'hackathons'
  | 'tech-talks'
  | 'community';

export interface AlbumPhoto {
  id: string;
  imageUrl: string;
  alt: string;
  objectPositionClass?: string;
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
  { id: 'competition', label: 'Competition' },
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
  {
    id: 'she-codes-2026',
    title: 'SHE Codes 2026',
    date: '2026',
    category: 'competition',
    tag: 'Competition // 1st Place',
    location: 'Kathmandu, Nepal',
    caption:
      'Winning 1st place with Team Code Red at the SHE Codes logical problem-solving competition organized by CSITAN in collaboration with PK IT Club.',
    highlightCorner: true,
    photos: [
      {
        id: 'she-codes-2026-1',
        imageUrl: '/images/album/she-codes-2026-1.jpg',
        alt: 'SHE Codes 2026 participants and winners holding certificates in Kathmandu, Nepal',
      },
      {
        id: 'she-codes-2026-2',
        imageUrl: '/images/album/she-codes-2026-2.jpg',
        alt: 'Team Code Red collaborating on logical problem-solving challenges at SHE Codes 2026',
        objectPositionClass: 'object-[50%_28%]',
      },
      {
        id: 'she-codes-2026-3',
        imageUrl: '/images/album/she-codes-2026-3.jpg',
        alt: 'SHE Codes 2026 1st place Certificates of Excellence and winner prizes for Team Code Red',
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
