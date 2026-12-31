import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';
import { paths, pageMetadata, basePath } from '../dist-server/entry-server.js';

const forbidden = ['SparkLMS', '15+ years', '15 years', 'FIT Academy', 'class="dark"', 'PetOps', 'Greenwoods HOA', 'Email Adrian'];
const decode = (html) =>
  html
    .replaceAll('&#x27;', "'")
    .replaceAll('&#39;', "'")
    .replaceAll('&quot;', '"')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');

for (const path of paths) {
  const html = await readFile(path === '/' ? 'dist/index.html' : `dist${path}/index.html`, 'utf8');
  const meta = pageMetadata(path);
  assert(html.includes(`<link rel="canonical" href="${meta.url}"`), `Missing canonical: ${path}`);
  for (const tag of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:card', 'twitter:image']) {
    assert(html.includes(`"${tag}"`), `Missing ${tag}: ${path}`);
  }
  const head = html.slice(0, html.indexOf('</head>'));
  const themeScriptAt = head.indexOf(`<script src="${basePath}theme.js"></script>`);
  assert(themeScriptAt !== -1, `Missing /theme.js in head: ${path}`);
  const stylesheetAt = head.indexOf('<link rel="stylesheet"');
  assert(stylesheetAt === -1 || themeScriptAt < stylesheetAt, `theme.js must load before styles: ${path}`);
  assert(/<h1[^>]*>/.test(html), `Empty rendered content: ${path}`);
  assert(!/<img[^>]+alt=""/.test(html), `Empty image description: ${path}`);
  assert(!html.includes('opacity:0'), `Content hidden without JavaScript: ${path}`);
  for (const term of forbidden) assert(!html.includes(term), `Forbidden legacy text "${term}" in ${path}`);
  const footer = html.slice(html.indexOf('<footer class="site-footer"'));
  assert(footer.includes('href="mailto:apelayo0608@gmail.com"'), `Missing footer mailto link: ${path}`);
  if (path !== '/') {
    const title = meta.title.replace(/ · Adrian Pelayo$/, '');
    const decodedHtml = decode(html);
    assert(decodedHtml.includes(`<h1>${title}</h1>`), `Missing project title: ${path}`);
    for (const section of ['The problem', 'The solution', 'Highlights', 'Architecture', 'Tech stack']) {
      assert(html.includes(section), `Missing case study section ${section}: ${path}`);
    }
  }
}

const homeRaw = await readFile('dist/index.html', 'utf8');
const home = decode(homeRaw);

const brandMatch = homeRaw.match(/<a class="brand"[^>]*>([\s\S]*?)<\/a>/);
assert(brandMatch, 'Home is missing the header name link');
const brandText = decode(brandMatch[1].replace(/<[^>]+>/g, ''));
assert.equal(brandText, 'Adrian Pelayo', 'Header name must read "Adrian Pelayo"');
assert(home.includes('Android (Kotlin & Jetpack Compose)'), 'Skill names must show Android (Kotlin & Jetpack Compose)');
assert(home.includes('iOS (SwiftUI)'), 'Skill names must show iOS (SwiftUI)');
assert(home.includes('Ask the HOA assistant'), 'Greenwoods alt text must name Ask the HOA');

for (const text of [
  "I'm Adrian, a senior software developer. I build web, mobile and automation software and keep it running.",
  '18 years',
  'Philippines',
  'Selected work',
  'Demo screens use sample data.',
  '12,000+ university users',
  'Read the case study',
  'aria-label="Read the case study: LMS"',
  'Pet Grooming Booking System',
  "Homeowner's Association Management System",
  'A community website plus resident, admin and gate portals for an HOA, with dues, visitor passes and an AI assistant.',
  'New Zealand Company Website with Built-in CMS',
  'Technical expertise',
  'Back end and data',
  'Servers and releases',
  'AI and automation',
  'I review and test AI-assisted changes',
  'See it in',
  'Reach me at',
  'GitHub',
  'LinkedIn',
  'apelayo0608@gmail.com',
  'id="work"',
  'id="skills"',
  'rel="noreferrer"',
]) {
  assert(home.includes(text), `Home is missing "${text}"`);
}

for (const removed of [
  'More projects',
  "Let's talk",
  'Let’s talk',
  'Hiring for a role? Email me.',
  'Read the LMS case study',
  'Read the PetOps case study',
  'Read the Greenwoods HOA case study',
  'Application development',
  'Server management',
  'AI & automation',
  '<details',
  '↗',
  '←',
]) {
  assert(!home.includes(removed), `Home should not contain "${removed}"`);
}
assert(!home.includes('<details'), 'No project may be hidden in a details element');

assert.equal((homeRaw.match(/name="theme-color"/g) ?? []).length, 2, 'Home needs light and dark theme-color meta tags');
const lightThemeColor = ['#', 'fdfaf5'].join('');
assert(
  homeRaw.includes(`name="theme-color" content="${lightThemeColor}" media="(prefers-color-scheme: light)"`),
  'Light theme-color must match the page token',
);
assert(homeRaw.includes('media="(prefers-color-scheme: dark)"'), 'Home needs a dark theme-color meta tag');
assert(
  homeRaw.includes('<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"'),
  'Viewport must allow zoom and cover safe areas',
);

const imgTags = homeRaw.match(/<img\b[^>]*>/g) ?? [];
assert.equal(imgTags.length, 10, 'Home should show one image for each of the ten projects');
for (const tag of imgTags) {
  assert(/\balt="[^"]+"/.test(tag), `Image is missing alt text: ${tag}`);
  assert(/\bwidth="\d+"/.test(tag) && /\bheight="\d+"/.test(tag), `Image is missing width and height: ${tag}`);
}
const leadImage = imgTags.find((tag) => tag.includes(`src="${basePath}work/sparklms.jpg"`));
assert(leadImage, 'Home is missing the lead LMS image');
assert(!leadImage.includes('loading="lazy"'), 'The lead image must not be lazy-loaded');
for (const tag of imgTags.filter((tag) => tag !== leadImage)) {
  assert(tag.includes('loading="lazy"'), `Below-the-fold image should be lazy-loaded: ${tag}`);
}

for (const path of paths.filter((p) => p !== '/')) {
  assert(home.includes(`href="${basePath}${path.slice(1)}"`), `Home does not link to ${path}`);
  const slug = path.replace('/projects/', '');
  assert(home.includes(`src="${basePath}work/${slug}.jpg"`), `Home is missing work image /work/${slug}.jpg`);
  await access(`dist/work/${slug}.jpg`);
}

const packageJson = await readFile('package.json', 'utf8');
assert(packageJson.includes('@fontsource-variable/bricolage-grotesque'), 'Bricolage Grotesque font is missing');
assert(packageJson.includes('@fontsource-variable/figtree'), 'Figtree font is missing');
assert(!packageJson.includes('@fontsource-variable/inter'), 'Inter font must be removed from apps/web');
assert(!packageJson.includes('jetbrains-mono'), 'JetBrains Mono must be removed from apps/web');
const builtAssets = await readdir('dist/assets');
assert(!builtAssets.some((name) => /inter|jetbrains/i.test(name)), 'Old font assets were still built');

await access('dist/theme.js');
assert.equal(pageMetadata('/').title, 'Adrian Pelayo · Senior Software Developer');
assert.equal(pageMetadata('/projects/sparklms').title, 'LMS · Adrian Pelayo');
assert.equal(pageMetadata('/projects/greenwoods').title, "Homeowner's Association Management System · Adrian Pelayo");
assert.equal(pageMetadata('/projects/petops').title, 'Pet Grooming Booking System · Adrian Pelayo');
assert(!home.includes('href="/resume'), 'Home must not link to a CV');

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
assert.equal((sitemap.match(/<loc>/g) ?? []).length, paths.length);
assert((await readFile('dist/robots.txt', 'utf8')).includes('Sitemap: https://adrianpelayo.com/sitemap.xml'));
assert((await readFile('dist/404.html', 'utf8')).includes('noindex,follow'));
assert.equal(pageMetadata('/projects/unknown').found, false);
console.log(`Static SEO checks passed for ${paths.length} pages.`);
