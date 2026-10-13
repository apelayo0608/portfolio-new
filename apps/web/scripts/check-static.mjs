import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { paths, pageMetadata } from '../dist-server/entry-server.js';

for (const path of paths) {
  const html = await readFile(path === '/' ? 'dist/index.html' : `dist${path}/index.html`, 'utf8');
  const meta = pageMetadata(path);
  assert(html.includes(`<link rel="canonical" href="${meta.url}"`), `Missing canonical: ${path}`);
  for (const tag of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:card', 'twitter:image']) {
    assert(html.includes(`"${tag}"`), `Missing ${tag}: ${path}`);
  }
  assert(/<h1[^>]*>/.test(html), `Empty rendered content: ${path}`);
  assert(!/<img[^>]+alt=""/.test(html), `Empty image description: ${path}`);
  assert(!html.includes('opacity:0'), `Content hidden without JavaScript: ${path}`);
  if (path !== '/') assert(html.includes('The solution'), `Missing case study: ${path}`);
}
const home = await readFile('dist/index.html', 'utf8');
for (const section of ['Selected work', 'Contact', 'Skills']) assert(home.includes(section));
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
assert.equal((sitemap.match(/<loc>/g) ?? []).length, paths.length);
assert((await readFile('dist/robots.txt', 'utf8')).includes('Sitemap: https://adrianpelayo.com/sitemap.xml'));
assert((await readFile('dist/404.html', 'utf8')).includes('noindex,follow'));
assert.equal(pageMetadata('/projects/unknown').found, false);
console.log(`Static SEO checks passed for ${paths.length} pages.`);
