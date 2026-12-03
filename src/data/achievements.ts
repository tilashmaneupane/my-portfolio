export interface AchievementItem {
  id: string;
  badge: string;
  title: string;
  team: string;
  organizers: string;
  languageTag: string;
  description: string;
  imagePath: string;
  imageAlt: string;
}

export const achievements: AchievementItem[] = [
  {
    id: 'she-codes',
    badge: '1st Place Winner',
    title: 'SHE Codes — Logical Problem Solving Competition',
    team: 'Team Code Red',
    organizers: 'CSITAN in collaboration with PK IT Club',
    languageTag: 'C++',
    description:
      'Earned 1st place alongside Team Code Red in the SHE Codes logical problem-solving competition organized by CSITAN and PK IT Club, solving algorithmic and logic challenges using C++.',
    imagePath: '/images/achievements/she-codes.jpg',
    imageAlt:
      'Team Code Red — 1st Place Winner at SHE Codes Logical Problem Solving Competition organized by CSITAN in collaboration with PK IT Club',
  },
];

/*
// Template for adding future achievements:
// Drop the achievement photo into public/images/achievements/<filename>.jpg
// and add a new object to the `achievements` array above:
{
  id: 'unique-achievement-id',
  badge: 'Placement / Award (e.g., Finalist)',
  title: 'Competition or Award Title',
  team: 'Team Name or Solo',
  organizers: 'Organizing Body / Club',
  languageTag: 'Primary Tech / Language',
  description: 'Concise summary of what was built or solved and your role.',
  imagePath: '/images/achievements/your-image.jpg',
  imageAlt: 'Descriptive alt text for the achievement photo',
},
*/
