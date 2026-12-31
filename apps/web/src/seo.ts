import { projects } from '../../../content/index';

export const siteUrl = 'https://adrianpelayo.com';

const workImages = new Set(['petops', 'greenwoods', 'nz-company-website']);

export function pageMetadata(pathname: string) {
  const path = pathname.replace(/\/$/, '') || '/';
  const project = projects.find((p) => path === `/projects/${p.slug}`);
  const found = path === '/' || Boolean(project);
  const imagePath = project ? (workImages.has(project.slug) ? `/work/${project.slug}.jpg` : `/videos/${project.slug}.jpg`) : '/work/petops.jpg';
  return {
    found,
    title: project
      ? `${project.title} · Adrian Pelayo`
      : found
        ? 'Adrian Pelayo · Senior Software Developer'
        : 'Page not found · Adrian Pelayo',
    description: project
      ? project.tagline
      : 'Adrian Pelayo, Senior Software Developer building web, mobile and automation. 18 years of experience, including LMS for 12,000+ university users.',
    url: `${siteUrl}${path === '/' ? '/' : path}`,
    image: `${siteUrl}${imagePath}`,
    imageAlt: project ? `${project.title} preview` : 'Paws & Suds Grooming booking site by Adrian Pelayo',
  };
}
