// Home-only presentation copy: order, short lines, image alt text and stack selections.
// Every fact here comes from content/index.ts; titles and full stacks stay in the data layer.

export type HomeImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type HomeProjectCopy = {
  slug: string;
  line: string;
  image: HomeImage;
  stack: string[];
};

export type HomeLinkedProjectCopy = HomeProjectCopy & {
  cta: string;
};

export type HomeSkillGroup = {
  title: string;
  category: string;
  note?: string;
  proofSlugs: string[];
};

const WORK_IMAGE_WIDTH = 1200;
const WORK_IMAGE_HEIGHT = 674;

const workImage = (slug: string, alt: string): HomeImage => ({
  src: `${import.meta.env.BASE_URL}work/${slug}.jpg`,
  width: WORK_IMAGE_WIDTH,
  height: WORK_IMAGE_HEIGHT,
  alt,
});

export const homeIntro = {
  heading:
    "I'm Adrian, a senior software developer. I build web, mobile and automation software and keep it running.",
  summary: (profile: { yearsExperience: number; location: string }) =>
    `${profile.yearsExperience} years of experience building and running software, based in the ${profile.location}.`,
} as const;

export const homeNav = {
  work: 'Work',
  skills: 'Skills',
} as const;

export const homeWork = {
  title: 'Selected work',
  note: 'Demo screens use sample data.',
  loading: 'Loading projects…',
  error: 'I could not load the projects. Check your connection and try again.',
  reload: 'Reload projects',
  reloading: 'Reloading projects…',
  empty: 'No projects to show yet.',
} as const;

export const leadProjectCopy: HomeLinkedProjectCopy & { fact: string } = {
  slug: 'sparklms',
  line: 'Enrolment, course management and progress tracking for universities across the Philippines.',
  image: workImage('sparklms', 'LMS course dashboard with six courses and module progress bars'),
  stack: ['React', 'PHP', 'MySQL'],
  fact: '12,000+ university users',
  cta: 'Read the case study',
};

export const featuredProjectsCopy: HomeLinkedProjectCopy[] = [
  {
    slug: 'petops',
    line: 'Runs a pet grooming business end to end, from bookings and billing to customer messages and an AI assistant.',
    image: {
      src: `${import.meta.env.BASE_URL}work/petops.jpg`,
      width: 1280,
      height: 684,
      alt: 'Booking page for Paws & Suds Grooming with a Full Groom service card and an Ask our assistant button',
    },
    stack: ['React', 'Express', 'PostgreSQL'],
    cta: 'Read the case study',
  },
  {
    slug: 'greenwoods',
    line: 'A community website plus resident, admin and gate portals for an HOA, with dues, visitor passes and an AI assistant.',
    image: {
      src: `${import.meta.env.BASE_URL}work/greenwoods.jpg`,
      width: 1600,
      height: 820,
      alt: 'Greenwoods community website with the Ask the HOA assistant answering a question about clubhouse hours',
    },
    stack: ['Next.js', 'Express', 'PostgreSQL'],
    cta: 'Read the case study',
  },
  {
    slug: 'nz-company-website',
    line: 'A consulting firm’s website with a built-in CMS, so its team can edit pages, photos and search settings themselves.',
    image: workImage(
      'nz-company-website',
      'Visual page editor with a list of blocks and a mountain photo placed on a sample consulting website',
    ),
    stack: ['React', 'Express', 'PostgreSQL', 'Docker', 'nginx', 'Cloudflare'],
    cta: 'Read the case study',
  },
];

export const listProjectsCopy: HomeProjectCopy[] = [
  {
    slug: 'universe-ai',
    line: 'Lead, territory and opportunity management for sales teams.',
    image: workImage(
      'universe-ai',
      'Universe AI territory assignment screen with regions, school counts and assigned account manager',
    ),
    stack: ['React', 'Express', 'MySQL 8'],
  },
  {
    slug: 'secure-saver',
    line: 'An encrypted vault for env files, passwords and API keys.',
    image: workImage(
      'secure-saver',
      'Secure Saver vault listing environment files, API keys and certificates with an encryption status bar',
    ),
    stack: ['React', 'Express', 'PostgreSQL'],
  },
  {
    slug: 'bills-tracker',
    line: 'Monthly bill tracking with spreadsheet import and an installable PWA.',
    image: workImage(
      'bills-tracker',
      'Bills Tracker dashboard for October 2026 with total due, paid, unpaid and overdue amounts and a bill list',
    ),
    stack: ['React', 'Express', 'PostgreSQL'],
  },
  {
    slug: 'video-generator',
    line: 'Turns raw screen recordings into narrated tutorials with captions and click highlights.',
    image: workImage(
      'video-generator',
      'ScreenCraft Studio new tutorial screen with an uploaded screen recording and sampled video frames',
    ),
    stack: ['React', 'FastAPI', 'FFmpeg'],
  },
  {
    slug: 'monitoring-portal',
    line: 'Contract lifecycle management rewritten as a React 18 SPA and PHP 8 API.',
    image: workImage(
      'monitoring-portal',
      'Monitoring contracts table with contract numbers, customers, terms, values and status labels',
    ),
    stack: ['React 18', 'PHP 8', 'MySQL'],
  },
  {
    slug: 'fullstack-orchestrator',
    line: 'A multi-agent skill where one model plans, another codes and a rival vendor reviews.',
    image: workImage(
      'fullstack-orchestrator',
      'Fullstack Orchestrator board showing the orchestrator, developer and reviewer roles',
    ),
    stack: ['Claude Code', 'Codex', 'OpenCode'],
  },
];

export const homeSkills: { title: string; seeItIn: string; groups: HomeSkillGroup[] } = {
  title: 'Technical expertise',
  seeItIn: 'See it in',
  groups: [
    {
      title: 'Web',
      category: 'Frontend',
      proofSlugs: ['petops', 'greenwoods', 'secure-saver'],
    },
    {
      title: 'Mobile',
      category: 'Mobile',
      proofSlugs: [],
    },
    {
      title: 'Back end and data',
      category: 'Backend',
      proofSlugs: ['sparklms', 'petops', 'video-generator'],
    },
    {
      title: 'Servers and releases',
      category: 'DevOps',
      proofSlugs: ['secure-saver', 'bills-tracker', 'universe-ai'],
    },
    {
      title: 'AI and automation',
      category: 'Automation & AI',
      proofSlugs: ['video-generator', 'fullstack-orchestrator', 'petops'],
      note: 'I review and test AI-assisted changes before they ship.',
    },
    {
      title: 'Security',
      category: 'Security',
      proofSlugs: ['secure-saver', 'monitoring-portal', 'greenwoods'],
    },
  ],
};

export const homeContact = {
  heading: 'Reach me at',
} as const;
