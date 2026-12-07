export interface FocusDomain {
  title: string;
  tag: string;
  active: boolean;
}

export interface EducationMilestone {
  id: string;
  degree: string;
  institution: string;
  period: string;
  current: boolean;
}

export const profile = {
  brandName: 'Tilashma Neupane',
  statusBadge: '[ STATUS: CYBERSECURITY & DEVELOPMENT ]',
  name: 'Tilashma Neupane',
  bio: 'Tilashma Neupane is a BSc. CSIT student, web developer, and cybersecurity enthusiast in Nepal building foundations in systems and logic programming with C and C++, modern web development, and isolated Linux virtualized lab environments. Focused on understanding how systems and networks operate under the hood while crafting secure, resilient full-stack builds.',
  locationLabel: 'KATHMANDU, NP // UTC+05:45',
  githubUrl: 'https://github.com/tilashmaneupane',
  linkedinUrl: 'https://www.linkedin.com/in/tilashma-neupane/',
  contactIntro:
    'Open to collaborating on C/C++ problem solving, Linux lab setups, and foundational web development or cybersecurity learning opportunities.',
} as const;

export const focusDomains: FocusDomain[] = [
  { title: 'Systems & Logic Programming', tag: 'C / C++', active: true },
  { title: 'Frontend & Web Foundations', tag: 'HTML / CSS', active: true },
  { title: 'Linux & Virtualized Labs', tag: 'KVM / ISOLATED NETS', active: true },
  { title: 'Full-Stack Builds', tag: 'HARDENED WEB APPS', active: true },
];

export const educationMilestones: EducationMilestone[] = [
  {
    id: 'bsc-csit',
    degree: 'BSc. CSIT (3rd Semester)',
    institution: 'Texas International College',
    period: 'Enrolled: 2082 BS (2025 AD) – Present',
    current: true,
  },
  {
    id: 'higher-secondary',
    degree: 'Higher Secondary (+2 / Grade 12)',
    institution: 'Kathmandu Model College, Bagbazar',
    period: 'Passed: 2082 BS (2025 AD)',
    current: false,
  },
  {
    id: 'see',
    degree: 'Secondary Education Examination (SEE / Grade 10)',
    institution: 'The Skylark English School, Dhapasi',
    period: 'Passed: 2079 BS (2023 AD)',
    current: false,
  },
];
