// Renders every project demo to apps/web/public/videos/<slug>.mp4 plus a <slug>.jpg poster.
// Usage: npm run video:render [-- slug1 slug2]
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects } from '../../content/index';
import { TIMING } from '../src/timing';

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, '../../apps/web/public/videos');
const only = process.argv.slice(2);

// Poster: the first feature scene once its UI has settled.
const POSTER_FRAME = TIMING.title + TIMING.problem + 100;

const serveUrl = await bundle({ entryPoint: path.resolve(here, '../src/index.ts') });

for (const project of projects) {
  if (only.length && !only.includes(project.slug)) continue;
  const composition = await selectComposition({ serveUrl, id: project.slug });

  console.log(`▶ ${project.slug}: rendering ${composition.durationInFrames} frames`);
  await renderMedia({
    serveUrl,
    composition,
    codec: 'h264',
    crf: 26,
    pixelFormat: 'yuv420p',
    outputLocation: path.join(outDir, `${project.slug}.mp4`),
    onProgress: ({ progress }) => process.stdout.write(`\r  ${Math.round(progress * 100)}%`),
  });
  await renderStill({
    serveUrl,
    composition,
    frame: POSTER_FRAME,
    imageFormat: 'jpeg',
    jpegQuality: 85,
    output: path.join(outDir, `${project.slug}.jpg`),
  });
  console.log(`\n✓ ${project.slug}`);
}
