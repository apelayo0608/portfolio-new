import { QueryClient } from '@tanstack/react-query';
import { experience, profile, projects, skills } from '../../../../content/index';

const assetUrl = (path: string) =>
  path.startsWith('/') ? import.meta.env.BASE_URL + path.slice(1) : path;

const projectData = projects.map((p, i) => ({
  ...p, id: i + 1, videoUrl: assetUrl(`/videos/${p.slug}.mp4`),
  posterUrl: assetUrl(`/videos/${p.slug}.jpg`),
  walkthroughUrl: assetUrl(p.walkthroughUrl),
}));
export const publicContent = {
  profile: { ...profile, socials: profile.socials.map((s, i) => ({ ...s, id: i + 1 })) },
  projects: projectData,
  skills: skills.map((s, i) => ({ ...s, id: i + 1 })),
  experience: experience.map((e, i) => ({ ...e, id: i + 1 })),
};

// Use the same public content snapshot for static rendering and hydration.
export function createQueryClient() {
  const client = new QueryClient({
    defaultOptions: { queries: { staleTime: import.meta.env.MODE === 'pages' ? Infinity : 5 * 60_000, retry: 1, refetchOnWindowFocus: false } },
  });
  client.setQueryData(['profile'], publicContent.profile);
  client.setQueryData(['projects'], publicContent.projects);
  for (const p of publicContent.projects) client.setQueryData(['projects', p.slug], p);
  client.setQueryData(['skills'], publicContent.skills);
  client.setQueryData(['experience'], publicContent.experience);
  return client;
}
