// One real page per view, so URLs need no "#". Used by the app and by vite.config.ts,
// which writes an HTML file for each page at build time.
import { LANGUAGES } from '../data/languages.ts';
import type { LanguageData } from '../data/types.ts';
import { slugify } from './slug.ts';

export type PageView = 'map' | 'list' | 'analytics' | 'facts' | 'glossary';

export const HOME_TITLE = 'Endangered Tongues: a map of endangered and sleeping languages';
export const HOME_DESCRIPTION = `Explore ${LANGUAGES.length} threatened, dormant and extinct languages on a world map: where they are spoken, why they are fading and who is bringing them back.`;

export const PAGES: Record<PageView, { slug: string; title: string; description: string }> = {
  map: {
    slug: 'map',
    title: 'Map of endangered languages | Endangered Tongues',
    description: 'A world map showing where threatened, dormant and extinct languages are spoken.',
  },
  list: {
    slug: 'grid',
    title: 'All languages | Endangered Tongues',
    description: 'Browse threatened, dormant and extinct languages one by one, with their own names.',
  },
  analytics: {
    slug: 'analytics',
    title: 'Analytics | Endangered Tongues',
    description: 'How endangered the languages in the atlas are, where they are and why they are fading.',
  },
  facts: {
    slug: 'did-you-know',
    title: 'Did you know? | Endangered Tongues',
    description: 'Titbits about threatened, dormant and extinct languages.',
  },
  glossary: {
    slug: 'glossary',
    title: 'Glossary | Endangered Tongues',
    description: 'The linguistic terms used in the atlas, explained in plain words.',
  },
};

const VIEWS = Object.keys(PAGES) as PageView[];
const PAGE_PATH = new RegExp(`(?<=/)(${VIEWS.map((v) => PAGES[v].slug).join('|')}|language/[^/]+)(/(index\\.html)?)?$`);

/** The site root, whatever folder the site is served from. */
export const rootPath = (pathname: string) => pathname.replace(PAGE_PATH, '').replace(/index\.html$/, '');

export const viewFromPath = (pathname: string): PageView | 'home' => {
  const slug = pathname.match(PAGE_PATH)?.[1];
  // A language's own page shows the grid behind its details.
  if (slug?.startsWith('language/')) return 'list';
  return VIEWS.find((v) => PAGES[v].slug === slug) ?? 'home';
};

export const pathFor = (view: PageView | 'home', pathname: string) =>
  rootPath(pathname) + (view === 'home' ? '' : `${PAGES[view].slug}/`);

export const languageSlug = (l: LanguageData) => l.slug ?? slugify(l.name);

export const languageTitle = (l: LanguageData) => `${l.name} language | Endangered Tongues`;

/** Short entries have no summary, so their page is described by what is known. */
export const languageDescription = (l: LanguageData) =>
  l.summary || `${l.name}: ${l.egidsLabel.toLowerCase()} (level ${l.egidsLevel}), ${l.family}, ${l.country}.`;

export const languageHref = (l: LanguageData, pathname: string) => `${rootPath(pathname)}language/${languageSlug(l)}/`;

/** The language whose own page this is. `?lang=` links from earlier still work. */
export const languageFromUrl = (pathname: string, search: string) => {
  const slug = pathname.match(PAGE_PATH)?.[1];
  const id = new URLSearchParams(search).get('lang');
  return LANGUAGES.find((l) => slug === `language/${languageSlug(l)}` || l.id === id) ?? null;
};
