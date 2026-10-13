import { QueryClient } from '@tanstack/react-query';
import { experience, profile, projects, skills } from '../../../../content/index';

// Use the same public content snapshot for static rendering and hydration.
export function createQueryClient() {
  const client = new QueryClient({
    defaultOptions: { queries: { staleTime: 5 * 60_000, retry: 1, refetchOnWindowFocus: false } },
  });
  const projectData = projects.map((p, i) => ({
    ...p, id: i + 1, videoUrl: `/videos/${p.slug}.mp4`, posterUrl: `/videos/${p.slug}.jpg`,
  }));
  client.setQueryData(['profile'], { ...profile, socials: profile.socials.map((s, i) => ({ ...s, id: i + 1 })) });
  client.setQueryData(['projects'], projectData);
  for (const p of projectData) client.setQueryData(['projects', p.slug], p);
  client.setQueryData(['skills'], skills.map((s, i) => ({ ...s, id: i + 1 })));
  client.setQueryData(['experience'], experience.map((e, i) => ({ ...e, id: i + 1 })));
  return client;
}
