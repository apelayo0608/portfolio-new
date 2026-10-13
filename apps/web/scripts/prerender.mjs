import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { render, paths, pageMetadata, siteUrl } from '../dist-server/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
for (const path of [...paths, '/404']) {
  const meta = pageMetadata(path);
  const tags = [
    `<link rel="canonical" href="${escape(meta.url)}" />`,
    ...Object.entries({ robots: meta.found ? 'index,follow' : 'noindex,follow',
      'twitter:card': 'summary_large_image', 'twitter:title': meta.title,
      'twitter:description': meta.description, 'twitter:image': meta.image, 'twitter:image:alt': meta.imageAlt,
    }).map(([name, value]) => `<meta name="${name}" content="${escape(value)}" />`),
    ...Object.entries({ 'og:type': 'website', 'og:site_name': 'Adrian Pelayo', 'og:title': meta.title,
      'og:description': meta.description, 'og:url': meta.url, 'og:image': meta.image, 'og:image:alt': meta.imageAlt,
    }).map(([name, value]) => `<meta property="${name}" content="${escape(value)}" />`),
  ].join('\n    ');
  const html = template.replace(/<title>.*?<\/title>/, `<title>${escape(meta.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escape(meta.description)}" />`)
    .replace('<!--page-metadata-->', tags)
    .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
  const directory = path === '/' || path === '/404' ? 'dist' : `dist${path}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/${path === '/404' ? '404.html' : 'index.html'}`, html);
}
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`Prerendered ${paths.length} pages and a 404 page.`);
