import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { LANGUAGES } from './src/data/languages.ts';
import { HOME_DESCRIPTION, HOME_TITLE, PAGES, languageDescription, languageSlug, languageTitle } from './src/lib/routes.ts';

// Public site URL (no trailing slash), used for absolute og:image / og:url tags.
// Set by the GitHub Pages workflow; empty for local builds.
const siteUrl = (process.env.SITE_URL ?? '').replace(/\/$/, '');

// Repository URL, used for the contact link in the privacy notice.
const repoUrl = process.env.REPO_URL || 'https://github.com/13turtles/endangered-languages';

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The site's own folder: "/endangered-languages/" on GitHub Pages, "/" locally.
const siteRoot = `${siteUrl ? new URL(siteUrl).pathname.replace(/\/$/, '') : ''}/`;

// GitHub Pages serves 404.html for any unknown address, however deep, so it cannot use relative paths.
const notFoundPage = (): Plugin => ({
  name: 'not-found-page',
  generateBundle: {
    order: 'post',
    handler(_, bundle) {
      const page = bundle['404.html'];
      if (page?.type !== 'asset') this.error('404.html is missing from the build');
      page.source = String(page.source).replaceAll('="./assets/', `="${siteRoot}assets/`);
    },
  },
});

// Copies the built index.html to <slug>/index.html with that page's title, description and URL,
// so each view is a real page on a static host.
// Each language gets language/<slug>/index.html, with its summary readable without JavaScript.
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

      const slugs = new Set<string>();
      for (const language of LANGUAGES) {
        const slug = `language/${languageSlug(language)}`;
        if (slugs.has(slug)) this.error(`view-pages: two languages share the address ${slug}`);
        slugs.add(slug);
        const url = `${siteUrl}/${slug}/`;
        const title = escapeHtml(languageTitle(language));
        const description = escapeHtml(languageDescription(language));
        let html = String(index.source);
        // Function replacements, so a "$" in the text is not read as a pattern.
        const swap = (from: string | RegExp, to: string) => {
          if (typeof from === 'string' ? !html.includes(from) : !from.test(html)) {
            this.error(`view-pages: "${from}" not found in index.html`);
          }
          html = typeof from === 'string' ? html.replaceAll(from, () => to) : html.replace(from, () => to);
        };
        const data = { '@context': 'https://schema.org', '@type': 'WebPage', name: languageTitle(language), url, inLanguage: 'en', description: languageDescription(language) };
        swap('="./assets/', '="../../assets/');
        swap(
          /<div id="root">[\s\S]*?<\/div>/,
          `<div id="root">
      <h1>${escapeHtml(language.name)}</h1>
      <p>${description}</p>
      <p>${escapeHtml(`${language.egidsLabel}. ${language.family}. ${language.country}.`)}</p>
      <p><a href="../../grid/">All languages in the atlas</a></p>
    </div>`,
        );
        swap(/(?<=<script type="application\/ld\+json">)[\s\S]*?(?=<\/script>)/, JSON.stringify(data).replace(/</g, '\\u003c'));
        swap(HOME_TITLE, title);
        swap(HOME_DESCRIPTION, description);
        // Too thin to be worth a search result: kept out of search engines and the sitemap.
        if (language.short) swap('<title>', '<meta name="robots" content="noindex" />\n    <title>');
        swap(`rel="canonical" href="${siteUrl}/"`, `rel="canonical" href="${url}"`);
        swap(`property="og:url" content="${siteUrl}/"`, `property="og:url" content="${url}"`);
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
    notFoundPage(),
    {
      name: 'inject-urls',
      transformIndexHtml: (html) =>
        html
          .replaceAll('%HOME_DESCRIPTION%', HOME_DESCRIPTION)
          .replaceAll('%SITE_URL%', siteUrl)
          .replaceAll('%ROOT%', siteRoot)
          .replaceAll('%REPO_URL%', repoUrl),
    },
    {
      name: 'sitemap',
      generateBundle() {
        if (!siteUrl) return;
        const paths = [
          '/',
          ...Object.values(PAGES).map((p) => `/${p.slug}/`),
          ...LANGUAGES.filter((l) => !l.short).map((l) => `/language/${languageSlug(l)}/`),
        ];
        const urls = paths.map((p) => `<url><loc>${siteUrl}${p}</loc></url>`).join('');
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
        notFound: fileURLToPath(new URL('./404.html', import.meta.url)),
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
