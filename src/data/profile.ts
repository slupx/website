export const SITE = {
  name: 'Makarii Slupskyi',
  handle: 'slupx.dev',
  role: 'Backend (Go, PostgreSQL) & Full-stack (React, TypeScript)',
  shortBio:
    '5+ years of coding experience across team projects, hackathons, and self-built systems',
  about: [
    'I am a software engineer focused on backend architecture, relational databases, and pragmatic system design. I enjoy turning messy infrastructure problems into clean, predictable Go services backed by PostgreSQL.',
    'On the frontend, I build crisp, fast interfaces with React and TypeScript — pairing solid backend engineering with thoughtful product UX.',
    'This site is my home on the web: a portfolio of what I build, my CV, and a blog where I write about backend engineering, databases, architecture, and lessons learned along the way.',
  ],
  location: 'Ukraine (Remote / EU timezone)',
  availability: 'Open to interesting backend & full-stack roles',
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
    { name: 'English', level: 'B2+ (Upper-Intermediate)' },
  ],
} as const;

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    category: 'Backend',
    items: ['Go', 'REST APIs', 'gRPC', 'Clean Architecture', 'Webhooks & Queues', 'Concurrency'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'Schema Design', 'Query Optimization', 'Partitioning', 'LISTEN/NOTIFY', 'Redis'],
  },
  {
    category: 'Frontend',
    items: ['TypeScript', 'React', 'Tailwind CSS', 'Astro', 'HTML / CSS'],
  },
  {
    category: 'Infrastructure & Tooling',
    items: ['Docker', 'Docker Compose', 'Linux', 'Git', 'CI/CD', 'Grafana & Prometheus'],
  },
];

export interface Project {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  blogSlug?: string;
  year: string;
}

export const PROJECTS: Project[] = [
  {
    name: 'hux',
    tagline: 'Self-hosted webhook broker in Go + PostgreSQL',
    description:
      'A lightweight, single-binary webhook broker with an embedded React UI. Uses PostgreSQL LISTEN/NOTIFY, FOR UPDATE SKIP LOCKED, and daily range partitions instead of an external message broker.',
    stack: ['Go', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    githubUrl: 'https://github.com/slupx/hux',
    blogSlug: 'building-hux-webhook-broker',
    year: '2026',
  },
  {
    name: 'skematic',
    tagline: 'Visual diagramming & architecture workspace',
    description:
      'A clean web app for creating and sharing technical diagrams and system schemas. Built with a focus on minimalist UX, fast interactions, and project organization.',
    stack: ['TypeScript', 'React', 'Go', 'PostgreSQL'],
    year: '2026',
  },
  {
    name: 'Project Boilerplate',
    tagline: 'Replace with your next backend or full-stack project',
    description:
      'Add a short summary of the problem solved, architecture highlights, and measurable impact (e.g., throughput, latency improvements, or deployment simplicity).',
    stack: ['Go', 'PostgreSQL', 'Docker'],
    year: '2025',
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Backend / Full-Stack Developer (Boilerplate)',
    company: 'Company Name',
    period: '2024 — Present',
    location: 'Remote',
    summary:
      'Replace this boilerplate entry with your real work experience, freelance engagements, or team projects.',
    highlights: [
      'Designed and maintained Go microservices and PostgreSQL schemas powering core product workflows.',
      'Improved API response times and reliability through query indexing, connection pooling, and structured observability.',
      'Built internal dashboards and customer-facing features in React and TypeScript.',
    ],
  },
  {
    role: 'Junior Software Engineer (Boilerplate)',
    company: 'Previous Company / Freelance',
    period: '2023 — 2024',
    location: 'Ukraine / Remote',
    summary:
      'Add details about earlier backend or full-stack work, internships, or key technical milestones.',
    highlights: [
      'Implemented RESTful APIs, authentication flows, and third-party webhook integrations.',
      'Containerized services with Docker Compose and automated testing in CI pipelines.',
    ],
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  notes?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Sc. in Computer Science / Software Engineering (Boilerplate)',
    institution: 'Your University Name',
    period: '2021 — 2025',
    notes: 'Replace with your actual degree, university, and relevant coursework or honors.',
  },
];
