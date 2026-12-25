import { QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { projects } from '../../../content/index';
import { App } from './App';
import { createQueryClient } from './api/query-client';
export { pageMetadata, siteUrl } from './seo';

export const basePath = import.meta.env.BASE_URL;
export const paths = ['/', ...projects.map((p) => `/projects/${p.slug}`)];

export function render(path: string) {
  const client = createQueryClient();
  const html = renderToString(
    <QueryClientProvider client={client}>
      <MotionConfig reducedMotion="user">
        <StaticRouter basename={basePath} location={basePath + path.slice(1)}><App /></StaticRouter>
      </MotionConfig>
    </QueryClientProvider>,
  );
  client.clear();
  return html;
}
