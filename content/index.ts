// Single source of truth for portfolio content.
// The API seed (apps/api/prisma/seed.ts) and the demo videos (video/) both read from here.
// Fields marked TODO are drafts. Please confirm or replace them.

export type ProjectContent = {
  slug: string;
  title: string;
  tagline: string;
  category: 'Security' | 'Fintech' | 'AI' | 'EdTech' | 'Enterprise';
  problem: string;
  description: string;
  highlights: string[];
  techStack: string[];
  architecture: string[]; // top-to-bottom layers for the architecture diagram
  repoUrl: string;
  liveUrl: string; // public URL of the running app
  walkthroughUrl: string; // optional long-form screen recording shown in the case study
  isPrivate: boolean;
  featured: boolean;
  accent: string; // brand color used in cards and videos
};

export const profile = {
  name: 'Adrian Pelayo',
  title: 'Senior Software Developer',
  yearsExperience: 18,
  headline:
    'Senior Software Developer for web, mobile and automation. 18 years building and running software, including LMS for 12,000+ university users.',
  bio: [
    'I have spent 18 years building and running software, from web and mobile applications to Linux servers and automated releases.',
    'I built and run LMS, a learning platform used by 12,000+ university users. I use GPT, Claude and Gemini with Cursor, OpenCode and OpenRouter, review and test AI-assisted changes, and build n8n workflows for recurring tasks.',
    'I work with React, TypeScript, Node.js, PHP, PostgreSQL and MySQL, plus React Native and Flutter for mobile apps. I manage Linux servers, deploy with Docker, configure nginx and automate releases with GitHub Actions.',
  ],
  location: 'Philippines',
  email: 'apelayo0608@gmail.com',
  resumeUrl: '',
  avatarUrl: '',
  socials: [
    { label: 'GitHub', url: 'https://github.com/apelayo0608' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/apelayo0608/' },
  ],
};

export const skills: { name: string; category: string; proficiency: number }[] = [
  // Proficiency is 1–5. TODO: adjust the levels to how you'd rate yourself.
  { name: 'React', category: 'Frontend', proficiency: 5 },
  { name: 'TypeScript', category: 'Frontend', proficiency: 5 },
  { name: 'Tailwind CSS', category: 'Frontend', proficiency: 5 },
  { name: 'TanStack Query / Zustand', category: 'Frontend', proficiency: 4 },
  { name: 'React Native', category: 'Mobile', proficiency: 5 },
  { name: 'Android · Kotlin & Jetpack Compose', category: 'Mobile', proficiency: 4 },
  { name: 'iOS · SwiftUI', category: 'Mobile', proficiency: 4 },
  { name: 'Flutter', category: 'Mobile', proficiency: 4 },
  { name: 'PHP / Laravel', category: 'Backend', proficiency: 5 },
  { name: 'Node.js / Express', category: 'Backend', proficiency: 4 },
  { name: 'Python / FastAPI', category: 'Backend', proficiency: 3 },
  { name: 'PostgreSQL', category: 'Backend', proficiency: 4 },
  { name: 'MySQL', category: 'Backend', proficiency: 4 },
  { name: 'Docker', category: 'DevOps', proficiency: 5 },
  { name: 'Linux', category: 'DevOps', proficiency: 4 },
  { name: 'Cloudflare', category: 'DevOps', proficiency: 4 },
  { name: 'GitHub Actions CI/CD', category: 'DevOps', proficiency: 4 },
  { name: 'nginx', category: 'DevOps', proficiency: 3 },
  { name: 'Claude Code / Codex / Cursor agents', category: 'Automation & AI', proficiency: 5 },
  { name: 'Spec-driven & agentic workflows', category: 'Automation & AI', proficiency: 5 },
  { name: 'Multi-agent orchestration & agent skills', category: 'Automation & AI', proficiency: 4 },
  { name: 'n8n automation', category: 'Automation & AI', proficiency: 5 },
  { name: 'Vision LLMs (Ollama, OpenRouter)', category: 'Automation & AI', proficiency: 3 },
  { name: 'FFmpeg / OpenCV', category: 'Automation & AI', proficiency: 3 },
  { name: 'AES-256-GCM / Argon2id', category: 'Security', proficiency: 4 },
  { name: 'JWT, RBAC & audit logging', category: 'Security', proficiency: 4 },
  { name: 'TOTP / MFA', category: 'Security', proficiency: 3 },
];

// Employment history is intentionally not published on the site.
export const experience: { role: string; company: string; start: string; end: string; bullets: string[] }[] = [];

export const projects: ProjectContent[] = [
  {
    slug: 'greenwoods',
    title: "Homeowner's Association Management System",
    tagline: 'Subdivision management with resident, admin and gate portals plus built-in AI',
    category: 'Enterprise',
    problem: 'An HOA needs one place to manage residents, lots, dues, visitor access and community requests while keeping household information private.',
    description:
      'Brings a public community website and role-based portals together for the Greenwoods subdivision in Dasmariñas, Cavite. Residents can view their lots and dues, register visitors, book amenities and submit requests. Administrators manage community operations, while built-in AI answers public questions, helps residents with their own information and lets officers query operational data.',
    highlights: [
      'Public community website with announcements, projects, amenities and an AI information assistant',
      'Resident portal for lot and household information, dues, documents and support requests',
      'QR visitor passes, gate workflows and amenity booking',
      'Admin tools for residents, lots, dues, payments, expenses and reports',
      'AI-assisted request triage and read-only operational queries, with officers making the decisions',
      'Mandatory email MFA, server-side sessions and AES-256-GCM encryption for personal data',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'TanStack Query', 'Zustand', 'Express', 'PostgreSQL', 'Claude API', 'AES-256-GCM', 'Docker'],
    architecture: ['Next.js public site · Resident, admin and gate portals', 'Express API · MFA · Role-based access · AI tools', 'PostgreSQL · Encrypted personal data'],
    repoUrl: '',
    liveUrl: 'https://greenwoods.adrianpelayo.com',
    walkthroughUrl: '/videos/greenwoods-walkthrough.mp4',
    isPrivate: true,
    featured: true,
    accent: '#15803d',
  },
  {
    slug: 'nz-company-website',
    title: 'New Zealand Company Website with Built-in CMS',
    tagline: 'A consulting firm’s website its own team can edit, with a visual page builder and a secure admin',
    category: 'Enterprise',
    problem: 'A New Zealand consulting firm needs a professional website its own team can update, without calling a developer for every change.',
    description:
      'A public company website and its content management system, built as one product for a New Zealand project delivery and consulting firm. The team edits pages in a visual builder, drags in photos, previews drafts and publishes when ready. They also manage menus, colours, fonts, branding, legal pages and search settings. It runs in Docker on a VPS, with nginx serving the site behind Cloudflare.',
    highlights: [
      'Visual page builder with 12 block types, drag-and-drop photos and a free layout block',
      'Drafts, publishing and page revisions that can be restored',
      'Media library, menus, theme, fonts, branding and legal pages, all managed in the CMS',
      'Per-page search titles and descriptions, structured data, a sitemap and crawler-ready HTML',
      'Admin and editor roles, optional MFA, AES-256-GCM encryption for personal data and a tamper-evident audit log',
      'Deployed on a VPS with Docker and nginx, behind Cloudflare',
    ],
    techStack: ['React', 'Vite', 'TypeScript', 'Express', 'PostgreSQL', 'AES-256-GCM', 'Docker', 'nginx', 'Cloudflare', 'Linux VPS'],
    architecture: ['Cloudflare', 'VPS · Docker · nginx', 'React public site · Visual CMS admin', 'Express API · MFA · Audit log', 'PostgreSQL · Encrypted personal data'],
    repoUrl: '',
    liveUrl: 'https://albatross.nz',
    walkthroughUrl: '',
    isPrivate: true,
    featured: true,
    accent: '#38bdf8',
  },
  {
    slug: 'secure-saver',
    title: 'Secure Saver',
    tagline: 'An encrypted vault for env files, passwords and API keys',
    category: 'Security',
    problem: 'Teams pass .env files and API keys around in chat and notes, in plaintext, with no audit trail.',
    description:
      'Secure Saver is a private, Keep-style workspace for environment files, passwords, API keys and certificates. The API encrypts every secret with AES-256-GCM before it reaches PostgreSQL. The browser never receives the master key and never stores decrypted values.',
    highlights: [
      'AES-256-GCM encryption in the API, so the database only ever holds ciphertext',
      'Short-lived JWT access tokens kept in memory, with rotating, revocable HttpOnly refresh cookies',
      'Argon2id password hashing, Zod validation, Helmet hardening and parameterized SQL',
      'RBAC and an audit log. Admins can manage accounts without seeing anyone else\'s secrets',
      'CI/CD: GitHub Actions runs typecheck, tests and build, then deploys over SSH with Docker Compose',
    ],
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind', 'Zustand', 'TanStack Query', 'Express', 'PostgreSQL', 'Zod', 'Argon2id', 'Docker', 'GitHub Actions'],
    architecture: ['React + Vite + Tailwind', 'Express API · Auth · RBAC · Audit · Encryption', 'PostgreSQL (ciphertext only)'],
    repoUrl: 'https://github.com/apelayo0608/env-saver',
    liveUrl: 'https://env.adrianpelayo.com',
    walkthroughUrl: '',
    isPrivate: true,
    featured: true,
    accent: '#22d3ee',
  },
  {
    slug: 'bills-tracker',
    title: 'Bills Tracker',
    tagline: 'Monthly bill tracking with spreadsheet import and an installable PWA',
    category: 'Fintech',
    problem: 'Household bills lived in a different spreadsheet every month, so it was hard to see what was paid or overdue.',
    description:
      'A multi-account bills tracker. You can start a new month by copying the previous month\'s bills forward, import legacy XLS/XLSX workbooks with a full preview step, and install the app on your phone as a PWA.',
    highlights: [
      'A "New month" flow copies bills forward with shifted due dates and resets payment status',
      'XLS/XLSX import parses month-named sheets and shows a row-by-row preview with warnings before saving',
      'Installable PWA with a manifest, icons and a service-worker app shell',
      'Express + Prisma API, PostgreSQL, Playwright end-to-end tests and API integration tests',
      'Pushes to main deploy automatically and are checked with a /healthz probe',
    ],
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind', 'TanStack Query', 'Zustand', 'Express', 'Prisma', 'PostgreSQL', 'Playwright', 'Docker'],
    architecture: ['React PWA (Vite + Tailwind)', 'Express + Prisma API · Sessions · Import parser', 'PostgreSQL'],
    repoUrl: 'https://github.com/apelayo0608/bills-tracker',
    liveUrl: 'https://bills.adrianpelayo.com',
    walkthroughUrl: '',
    isPrivate: true,
    featured: true,
    accent: '#34d399',
  },
  {
    slug: 'video-generator',
    title: 'Video Generator',
    tagline: 'ScreenCraft Studio turns raw screen recordings into narrated tutorials',
    category: 'AI',
    problem: 'Producing a polished tutorial video means writing a script, recording narration, adding captions and highlighting clicks by hand.',
    description:
      'ScreenCraft Studio takes an MP4 screen recording (with or without a transcript). A vision model drafts the narration script and finds clicked UI components. You review everything on a synchronized timeline, then export a narrated MP4 with burned-in captions and yellow click highlights.',
    highlights: [
      'A vision LLM (Ollama, OpenRouter) drafts the narration script from sampled video frames',
      'Automatic yellow click highlights with a second component-localization pass and confidence filtering',
      'Edge TTS narration with voice selection, pace control and word-level subtitle timing',
      'FFmpeg time-stretching keeps speech in sync without changing pitch',
      'FastAPI + Redis background worker, encrypted provider keys, and an optional n8n webhook on completion',
    ],
    techStack: ['React', 'Vite', 'TypeScript', 'Python', 'FastAPI', 'OpenCV', 'FFmpeg', 'Edge TTS', 'Redis', 'Ollama', 'n8n', 'Docker'],
    architecture: ['React timeline editor', 'FastAPI · Auth · Uploads · Vision AI', 'Redis worker · OpenCV · Edge TTS · FFmpeg'],
    repoUrl: 'https://github.com/apelayo0608/video-generation',
    liveUrl: 'https://video-editor.adrianpelayo.com',
    walkthroughUrl: '',
    isPrivate: true,
    featured: true,
    accent: '#facc15',
  },
  {
    slug: 'sparklms',
    title: 'LMS',
    tagline: 'Enrolment, course management and progress tracking for universities across the Philippines.',
    category: 'EdTech',
    problem: 'Universities needed one place to run courses, enrol sections and track learner progress for more than 12,000 users.',
    description:
      'LMS is a learning management platform used by 12,000+ university users across the Philippines. It covers course delivery, sections and enrolment, activity logging and retention operations, with automated database backups to Google Drive.',
    highlights: [
      'Multi-university course and section management with enrolment workflows',
      'Learner progress tracking and activity logs',
      'OTP-based login and account activation emails',
      'Section retention operations, including low-population request handling',
      'Automated MySQL backups to Google Drive',
    ],
    techStack: ['React', 'Vite', 'JavaScript', 'PHP', 'MySQL', 'Python', 'Google Drive API'],
    architecture: ['React + Vite SPA', 'PHP REST API · OTP auth · Activity logs', 'MySQL · Google Drive backups'],
    repoUrl: 'https://github.com/admin-spark/sparklms',
    liveUrl: 'https://spark.fitacademy.ph',
    walkthroughUrl: '',
    isPrivate: true,
    featured: false,
    accent: '#f97316',
  },
  {
    slug: 'monitoring-portal',
    title: 'Monitoring Portal',
    tagline: 'Contract-lifecycle management, rewritten as React 18 + PHP 8',
    category: 'Enterprise',
    problem: 'A legacy PHP monolith managed contracts, approvals and billing. It used MD5 passwords and had no MFA and an unnormalized schema.',
    description:
      'A full rewrite of a legacy monitoring system as a React 18 SPA and a clean-architecture PHP 8 REST API. It covers customers, contracts, implementations, approvals, billing, collections and reports, on a redesigned normalized MySQL schema with a legacy-data migration.',
    highlights: [
      'Clean architecture (Controller → Service → Repository) with a custom router and DI container',
      'JWT with a refresh-on-401 queue, plus TOTP or email-OTP multi-factor authentication',
      'Transparent upgrade of legacy MD5 passwords to bcrypt on first login',
      'Field-level edit logs, approval workflows and role-aware navigation',
      'One-time migration script that maps every legacy row to the new schema',
    ],
    techStack: ['React 18', 'TypeScript', 'TanStack Query', 'Zustand', 'Tailwind', 'PHP 8', 'MySQL', 'JWT', 'TOTP'],
    architecture: ['React 18 SPA · role-aware shell', 'PHP 8 REST · Controller → Service → Repository', 'MySQL (normalized schema)'],
    repoUrl: 'https://github.com/admin-spark/fit-monitorint-react',
    liveUrl: 'https://v2.monitoring.fitacademy.ph',
    walkthroughUrl: '',
    isPrivate: true,
    featured: false,
    accent: '#a78bfa',
  },
  {
    slug: 'universe-ai',
    title: 'Universe AI',
    tagline: 'Lead, territory and opportunity management for sales teams',
    category: 'Enterprise',
    problem: 'Account managers tracked thousands of schools, contacts and product opportunities in scattered spreadsheets.',
    description:
      'Universe AI (LEADS) is a sales-generation platform. It covers territory assignment by region and province, a searchable school universe with priority cards, product opportunities, and a lead task engine that drives next actions and meeting schedules.',
    highlights: [
      'Territory assignment with province expansion, partial selection and versioned saves',
      'School universe with seven filters, grouping, key accounts and a detail drawer',
      'Opportunities derived from offered vs. active products, plus a lead-status task state engine',
      'AES-256-GCM encryption at rest, JWT sessions and immutable audit-log triggers',
      'Production Docker stack: nginx with CSP headers, Express API and an internal MySQL',
    ],
    techStack: ['React', 'Vite', 'Tailwind', 'TanStack Query', 'Zustand', 'Express', 'MySQL 8', 'JWT', 'AES-256-GCM', 'nginx', 'Docker'],
    architecture: ['React + Vite SPA', 'nginx (CSP) → Express API · JWT · Encryption', 'MySQL 8 (immutable logs)'],
    repoUrl: 'https://github.com/admin-spark/LEADS',
    liveUrl: 'https://leads.fitacademy.ph',
    walkthroughUrl: '',
    isPrivate: true,
    featured: false,
    accent: '#f472b6',
  },
  {
    slug: 'fullstack-orchestrator',
    title: 'Fullstack Orchestrator',
    tagline: 'A multi-agent skill: one model plans, one codes, a rival vendor reviews',
    category: 'AI',
    problem: 'A single coding agent writes code and then grades its own work, so its blind spots ship with the code.',
    description:
      'Fullstack Orchestrator is an agent skill for Claude Code, Codex, Cursor and Qoder. It turns the host into an orchestrator that only plans, writes task briefs, triages findings and verifies. DeepSeek writes all the code through OpenCode, and a model from the other vendor reviews every task read-only. Security rules and starter templates are built in, so the code starts secure.',
    highlights: [
      'Strict roles: the orchestrator may only write plan.md and task briefs, never application code',
      'Cross-vendor review: GPT reviews when Claude orchestrates and Opus reviews under Codex. The run fails if the reviewer edits a file',
      'Fix loop in one persistent dev session per task, escalating to a human after 3 failed review rounds',
      'Built-in security rules: AES-256-GCM field encryption, IDOR-safe owner-scoped data access, email OTP + TOTP MFA',
      'Starter templates for a Clean Architecture Express + PostgreSQL server and a React client, with an IDOR test suite',
      'One-command install with doctor and uninstall; model routing lives in a single config file',
    ],
    techStack: ['Claude Code', 'Codex', 'OpenCode', 'Agent Skills', 'Bash', 'Express', 'PostgreSQL', 'React', 'AES-256-GCM'],
    architecture: ['Orchestrator (Opus / GPT) · plan, brief, triage, verify', 'Developer: DeepSeek via OpenCode → Reviewer: other vendor, read-only', 'Your repo + .orchestrator/ (plan, tasks, reviews, logs)'],
    repoUrl: 'https://github.com/apelayo0608/fullstack-orchestrator',
    liveUrl: '',
    walkthroughUrl: '',
    isPrivate: false,
    featured: true,
    accent: '#818cf8',
  },
  {
    slug: 'petops',
    title: 'Pet Grooming Booking System',
    tagline: 'AI-powered operations platform for pet grooming businesses',
    category: 'AI',
    problem: 'Grooming shops juggle bookings, grooming status, billing and customer messages across paper, chat apps and spreadsheets.',
    description:
      'A multi-tenant SaaS that runs a pet grooming business end to end: customers and pets, staff schedules, overlap-proof appointments, a grooming board, billing with PH VAT, a customer booking portal, multi-channel messaging and automations. The AI assistant answers questions from live data with tables and charts, and proposes bookings, moves and reminders that run only after you confirm.',
    highlights: [
      'Shared-schema multi-tenancy with PostgreSQL row-level security and IDOR tests in CI',
      'Overlap-proof booking via database exclusion constraints, optimistic concurrency and idempotency keys',
      'The AI assistant calls the same use cases as the API under the user\'s permissions; consequential actions need confirmation',
      'Messaging over Email, Telegram and WhatsApp Cloud API through a transactional outbox and BullMQ',
      'Runs on Claude or any OpenAI-compatible model (OpenRouter, Ollama, …), plus n8n webhooks and API keys',
      'Clean Architecture modular monolith, enforced by lint boundaries and architecture tests',
    ],
    techStack: ['React', 'Vite', 'TypeScript', 'TanStack Query', 'Zustand', 'Tailwind', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Claude API', 'Docker'],
    architecture: ['React staff app + customer booking portal', 'Express API · AI assistant tools · Worker (outbox → BullMQ)', 'PostgreSQL (RLS) · Redis'],
    repoUrl: 'https://github.com/apelayo0608/pet-grooming',
    liveUrl: 'https://petops.adrianpelayo.com',
    walkthroughUrl: '/videos/petops-walkthrough.mp4',
    isPrivate: true,
    featured: true,
    accent: '#2dd4bf',
  },
];
