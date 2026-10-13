import { projects } from '../../../content/index';

export const siteUrl = 'https://adrianpelayo.com';

export function pageMetadata(pathname: string) {
  const path = pathname.replace(/\/$/, '') || '/';
  const project = projects.find((p) => path === `/projects/${p.slug}`);
  const found = path === '/' || Boolean(project);
  return {
    found,
    title: project ? `${project.title} · Adrian Pelayo` : found ? 'Adrian Pelayo · Full-Stack & Mobile Engineer' : 'Page not found · Adrian Pelayo',
    description: project ? project.tagline : 'Adrian Pelayo: full-stack and mobile engineer with 15+ years of experience. Explore production projects, case studies, skills and demo videos.',
    url: `${siteUrl}${path === '/' ? '/' : path}`,
    image: `${siteUrl}/videos/${project?.slug ?? 'fullstack-orchestrator'}.jpg`,
    imageAlt: project ? `${project.title} demo preview` : 'Fullstack Orchestrator project by Adrian Pelayo',
  };
}
