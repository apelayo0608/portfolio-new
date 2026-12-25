import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages project sites use a subpath; custom domains use the root.
const pagesPath = (process.env.PAGES_BASE_PATH ?? '/portfolio-new').replace(/^\/+|\/+$/g, '');
const pagesBase = pagesPath ? `/${pagesPath}/` : '/';

export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? pagesBase : '/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:4000' },
  },
}));
