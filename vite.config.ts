import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { HOME_DESCRIPTION, HOME_TITLE, PAGES } from './src/lib/routes.ts';

// Public site URL (no trailing slash), used for absolute og:image / og:url tags.
// Set by the GitHub Pages workflow; empty for local builds.
const siteUrl = (process.env.SITE_URL ?? '').replace(/\/$/, '');

// Repository URL, used for the contact link in the privacy notice.
const repoUrl = process.env.REPO_URL || 'https://github.com/13turtles/endangered-languages';

// Copies the built index.html to <slug>/index.html with that page's title, description and URL,
// so each view is a real page on a static host.
const viewPages = (): Plugin => ({
  name: 'view-pages',
  generateBundle: {
    order: 'post',
    handler(_, bundle) {
      const index = bundle['index.html'];
      if (index?.type !== 'asset') this.error('index.html is missing from the build');
      for (const { slug, title, description } of Object.values(PAGES)) {
        let html = String(index.source);
        const swap = (from: string, to: string) => {
          if (!html.includes(from)) this.error(`view-pages: "${from}" not found in index.html`);
          html = html.replaceAll(from, to);
        };
        swap('="./assets/', '="../assets/');
        swap(HOME_TITLE, title);
        swap(HOME_DESCRIPTION, description);
        swap(`rel="canonical" href="${siteUrl}/"`, `rel="canonical" href="${siteUrl}/${slug}/"`);
        swap(`property="og:url" content="${siteUrl}/"`, `property="og:url" content="${siteUrl}/${slug}/"`);
        this.emitFile({ type: 'asset', fileName: `${slug}/index.html`, source: html });
      }
    },
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  // Relative asset paths work for any GitHub Pages location
  // (user site, project site under /<repo>/, or custom domain).
  base: './',
  define: { 'import.meta.env.VITE_REPO_URL': JSON.stringify(repoUrl) },
  plugins: [
    react(),
    viewPages(),
    {
      name: 'inject-urls',
      transformIndexHtml: (html) =>
        html
          .replaceAll('%HOME_DESCRIPTION%', HOME_DESCRIPTION)
          .replaceAll('%SITE_URL%', siteUrl)
          .replaceAll('%REPO_URL%', repoUrl),
    },
    {
      name: 'sitemap',
      generateBundle() {
        if (!siteUrl) return;
        const urls = ['/', ...Object.values(PAGES).map((p) => `/${p.slug}/`)].map((p) => `<url><loc>${siteUrl}${p}</loc></url>`).join('');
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
