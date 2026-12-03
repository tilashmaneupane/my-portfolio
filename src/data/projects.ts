export type ProjectCategory = 'product' | 'security';

export interface TerminalLine {
  prefix?: string;
  text: string;
  muted?: boolean;
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  title: string;
  description: string;
  badge: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  terminalHeader?: string;
  terminalStatus?: string;
  terminalLines: TerminalLine[];
}

export const projects: ProjectItem[] = [];

/*
// Template for adding future products or security/dev projects:
{
  id: 'unique-project-slug',
  category: 'product', // 'product' | 'security'
  title: 'Project Title',
  description: 'Clear summary of what the project does and the security or engineering problem it solves.',
  badge: 'PRODUCT', // e.g., 'PRODUCT', 'SECURITY TOOL', 'LAB INFRA'
  tags: ['TypeScript', 'Python'],
  githubUrl: 'https://github.com/tilashmaneupane/repo-name',
  liveUrl: 'https://example.com', // optional
  terminalHeader: 'tool-name // status', // optional
  terminalStatus: 'ACTIVE', // optional
  terminalLines: [
    { prefix: '$', text: 'example-cli --flag value' },
    { text: '[+] Output line', muted: true },
  ],
},
*/
