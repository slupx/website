export const SITE = {
  name: 'Makarii Slupskyi',
  handle: 'slupx.dev',
  role: 'Backend (Go, PostgreSQL) & Full-stack (React, TypeScript)',
  shortBio:
    '5+ years of coding experience across team projects, hackathons, and self-built systems',
  location: 'Kyiv, Ukraine',
  siteUrl: 'https://slupx.dev',
  email: 'makariislupskyi@gmail.com',
  phone: '+380 93 057 9272',
  telegramHandle: '@makarii_sl',
  telegramUrl: 'https://t.me/makarii_sl',
  githubHandle: 'slupx',
  githubUrl: 'https://github.com/slupx',
  linkedinUrl: 'https://www.linkedin.com/in/makarii-slupskyi-0471a3308',
  languages: [
    { name: 'Ukrainian', level: 'Native' },
    { name: 'English', level: 'B2+' },
  ],
} as const;

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Go (Golang)', 'TypeScript', 'JavaScript', 'C++ (OOP, Design Patterns)', 'Bash', 'Python'],
  },
  {
    category: 'Data Stores',
    items: ['PostgreSQL (Pub/Sub, pgRouting)', 'Redis', 'MongoDB'],
  },
  {
    category: 'Frontend & Web',
    items: ['React', 'Next.js', 'React Native', 'HTML/CSS', 'REST API', 'WebSockets', 'JWT', 'OAuth2'],
  },
  {
    category: 'DevOps & CI/CD',
    items: [
      'Linux',
      'Docker',
      'Docker Compose',
      'Nginx',
      'GitHub Actions',
      'Prometheus',
      'Grafana',
      'Hetzner VPS',
      'Git',
    ],
  },
];

export interface Project {
  name: string;
  tagline: string;
  stack: string[];
  highlights: string[];
  githubUrl?: string;
  blogSlug?: string;
  showOnHome?: boolean;
}

export const PROJECTS: Project[] = [
  {
    name: 'hux',
    tagline: 'Self-hosted webhook broker in Go & PostgreSQL',
    stack: ['Go', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    highlights: [
      'Built a single-binary webhook broker with an embedded React UI and PostgreSQL as its only dependency.',
      'Implemented reliable job queuing inside Postgres using LISTEN/NOTIFY and FOR UPDATE SKIP LOCKED with exponential backoff and a Dead Letter Queue.',
      'Managed attempt log retention via automated daily PostgreSQL range partitions for O(1) cleanup without table bloat.',
    ],
    githubUrl: 'https://github.com/slupx/hux',
    blogSlug: 'building-hux-webhook-broker',
  },
  {
    name: 'Skematic',
    tagline: 'Collaborative whiteboard & diagramming application',
    stack: ['Go', 'React', 'TypeScript', 'PostgreSQL', 'Yjs CRDT', 'WebSockets', 'Docker'],
    highlights: [
      'Built a real-time multi-user diagramming platform utilizing Yjs CRDT and WebSockets.',
      'Implemented secure authentication using Google and GitHub OAuth2.',
      'Containerized and deployed the application for production use.',
    ],
  },
  {
    name: 'Svitliachok',
    tagline: 'Safe pedestrian route finder',
    stack: ['Go', 'React Native', 'PostgreSQL', 'pgRouting'],
    highlights: [
      'Designed and implemented a custom spatial routing backend using PostgreSQL and pgRouting to calculate optimal pedestrian routes.',
      'Developed database schemas optimized for geospatial queries and built a cross-platform mobile client in React Native.',
    ],
  },
  {
    name: 'Self-Hosted Production Infrastructure',
    tagline: 'Multi-app Linux VPS deployment with monitoring & CI/CD',
    stack: ['Linux', 'Docker', 'Nginx', 'GitHub Actions', 'Prometheus', 'Grafana', 'PostgreSQL'],
    highlights: [
      'Provisioned and configured a Linux VPS on Hetzner to host multiple full-stack web applications.',
      'Containerized backend (Go), frontend (React), and PostgreSQL services using Docker and configured Nginx as a reverse proxy.',
      'Built automated CI/CD deployment pipelines using GitHub Actions.',
      'Configured automated PostgreSQL database backups and set up backend metrics monitoring using Prometheus and Grafana.',
    ],
    showOnHome: false,
  },
];

export interface EducationItem {
  institution: string;
  faculty: string;
}

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Kyiv Polytechnic Institute (KPI)',
    faculty: 'Faculty of Informatics and Computer Science (FICE)',
  },
];
