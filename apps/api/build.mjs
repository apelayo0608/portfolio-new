import { build } from 'esbuild';

// Bundle the server and the seed script; content/ (outside this package) is inlined.
await build({
  entryPoints: { index: 'src/index.ts', seed: 'prisma/seed.ts' },
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  outdir: 'dist',
  packages: 'external',
  logLevel: 'info',
});
