import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// Public site URL (no trailing slash), used for absolute og:image / og:url tags.
// Set by the GitHub Pages workflow; empty for local builds.
const siteUrl = (process.env.SITE_URL ?? '').replace(/\/$/, '');

// Repository URL, used for the contact link in the privacy notice.
const repoUrl = process.env.REPO_URL ?? '';

// https://vitejs.dev/config/
export default defineConfig({
  // Relative asset paths work for any GitHub Pages location
  // (user site, project site under /<repo>/, or custom domain).
  base: './',
  plugins: [
    react(),
    {
      name: 'inject-urls',
      transformIndexHtml: (html) =>
        html.replaceAll('%SITE_URL%', siteUrl).replaceAll('%REPO_URL%', repoUrl),
    },
  ],
  build: {
    rolldownOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        privacy: fileURLToPath(new URL('./privacy.html', import.meta.url)),
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
