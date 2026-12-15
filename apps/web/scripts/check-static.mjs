import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { paths, pageMetadata } from '../dist-server/entry-server.js';

const forbidden = ['SparkLMS', '15+ years', '15 years', 'FIT Academy', 'class="dark"', 'theme.js', 'Switch to dark theme'];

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
  for (const term of forbidden) assert(!html.includes(term), `Forbidden legacy text "${term}" in ${path}`);
  if (path !== '/') {
    const title = meta.title.replace(/ · Adrian Pelayo$/, '');
    assert(html.includes(`<h1>${title}</h1>`), `Missing project title: ${path}`);
    for (const section of ['The problem', 'The solution', 'Highlights', 'Architecture', 'Tech stack']) {
      assert(html.includes(section), `Missing case study section ${section}: ${path}`);
    }
  }
}

const home = await readFile('dist/index.html', 'utf8');
for (const text of [
  'Senior Software Developer',
  '18 years',
  '12,000+',
  'Selected work',
  'Technical expertise',
  'More projects',
  'AI &amp; automation',
  'Application development',
  'Server management',
  'apelayo0608@gmail.com',
  'id="work"',
  'id="skills"',
]) {
  assert(home.includes(text), `Home is missing "${text}"`);
}
for (const asset of ['/work/petops.jpg', '/work/greenwoods.jpg']) {
  assert(home.includes(`src="${asset}"`), `Home is missing cropped work image ${asset}`);
  await access(`dist${asset}`);
}
for (const path of paths.filter((p) => p !== '/')) {
  assert(home.includes(`href="${path}"`), `Home does not link to ${path}`);
}
assert.equal(pageMetadata('/').title, 'Adrian Pelayo · Senior Software Developer');
assert.equal(pageMetadata('/projects/sparklms').title, 'LMS · Adrian Pelayo');
assert(!home.includes('href="/resume'), 'Home must not link to a CV');

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
assert.equal((sitemap.match(/<loc>/g) ?? []).length, paths.length);
assert((await readFile('dist/robots.txt', 'utf8')).includes('Sitemap: https://adrianpelayo.com/sitemap.xml'));
assert((await readFile('dist/404.html', 'utf8')).includes('noindex,follow'));
assert.equal(pageMetadata('/projects/unknown').found, false);
console.log(`Static SEO checks passed for ${paths.length} pages.`);
