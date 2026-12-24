import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// Public site URL (no trailing slash), used for absolute og:image / og:url tags.
// Set by the GitHub Pages workflow; empty for local builds.
const siteUrl = (process.env.SITE_URL ?? '').replace(/\/$/, '');

// Repository URL, used for the contact link in the privacy notice.
const repoUrl = process.env.REPO_URL || 'https://github.com/13turtles/endangered-languages';

// https://vitejs.dev/config/
export default defineConfig({
  // Relative asset paths work for any GitHub Pages location
  // (user site, project site under /<repo>/, or custom domain).
  base: './',
  define: { 'import.meta.env.VITE_REPO_URL': JSON.stringify(repoUrl) },
  plugins: [
    react(),
    {
      name: 'inject-urls',
      transformIndexHtml: (html) =>
        html.replaceAll('%SITE_URL%', siteUrl).replaceAll('%REPO_URL%', repoUrl),
    },
    {
      name: 'sitemap',
      generateBundle() {
        if (!siteUrl) return;
        const urls = ['/', '/privacy.html'].map((p) => `<url><loc>${siteUrl}${p}</loc></url>`).join('');
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
        });
      },
    },
  ],
  build: {
    rolldownOptions: {
      // Libraries in their own file: they change rarely, so browsers can keep them cached.
      output: {
        codeSplitting: { groups: [{ name: 'vendor', test: /node_modules.*\.[cm]?js$/ }] },
      },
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
