export type SocialLink = { id: number; label: string; url: string };

export type Profile = {
  name: string;
  title: string;
  headline: string;
  yearsExperience: number;
  bio: string[];
  location: string;
  email: string;
  resumeUrl: string;
  avatarUrl: string;
  socials: SocialLink[];
};

export type Project = {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  problem: string;
  description: string;
  highlights: string[];
  techStack: string[];
  architecture: string[];
  repoUrl: string;
  liveUrl: string;
  walkthroughUrl: string;
  isPrivate: boolean;
  videoUrl: string;
  posterUrl: string;
  accent: string;
  featured: boolean;
};

export type Skill = { id: number; name: string; category: string; proficiency: number };

export type Experience = {
  id: number;
  role: string;
  company: string;
  start: string;
  end: string;
  bullets: string[];
};
