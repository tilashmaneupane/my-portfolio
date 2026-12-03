export type AlbumCategory = 'hackathons' | 'tech-talks' | 'community';

export interface AlbumPhoto {
  id: string;
  category: AlbumCategory;
  tag: string;
  title: string;
  shortTitle: string;
  location: string;
  shortLocation: string;
  date: string;
  year: string;
  imageUrl: string;
  description: string;
  highlightCorner?: boolean;
}

export const albumCategories: { id: 'all' | AlbumCategory; label: string }[] = [
  { id: 'all', label: 'All Events' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'tech-talks', label: 'Tech Talks' },
  { id: 'community', label: 'Community' },
];

export const albumPhotos: AlbumPhoto[] = [];

/*
// Template for adding future event snapshots:
// Drop your photo into public/images/album/<filename>.jpg
// and add a new object to `albumPhotos` above:
{
  id: 'unique-event-id',
  category: 'hackathons', // 'hackathons' | 'tech-talks' | 'community'
  tag: 'HACKATHONS',
  title: 'Full Event Photo Title',
  shortTitle: 'Short Card Title',
  location: 'Venue, City',
  shortLocation: 'City',
  date: 'YYYY-MM-DD',
  year: 'YYYY',
  imageUrl: '/images/album/your-photo.jpg',
  description: 'Brief caption describing the event and moment.',
  highlightCorner: false,
},
*/
