import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// Public site URL (no trailing slash), used for absolute og:image / og:url tags.
// Set by the GitHub Pages workflow; empty for local builds.
const siteUrl = (process.env.SITE_URL ?? '').replace(/\/$/, '');

// https://vitejs.dev/config/
export default defineConfig({
  // Relative asset paths work for any GitHub Pages location
  // (user site, project site under /<repo>/, or custom domain).
  base: './',
  plugins: [
    react(),
    {
      name: 'inject-site-url',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
