import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { LANGUAGES } from '@/data/languages';
import { HOME_TITLE, PAGES, languageFromUrl, languageHref, languageTitle, pathFor, viewFromPath } from '@/lib/routes';
import { applyFilters, filtersFromSearch, searchFromFilters, type FilterState } from '@/lib/filters';
import type { LanguageData } from '@/data/types';
import { Header, type ViewMode, type Theme } from '@/components/Header';
import { FilterPanel } from '@/components/FilterPanel';
import { FactsView } from '@/components/FactsView';
import { GlossaryView } from '@/components/GlossaryView';
import { MapView } from '@/components/MapView';
import { ListView } from '@/components/ListView';
import { AnalyticsView } from '@/components/AnalyticsView';
import { DetailDrawer } from '@/components/DetailDrawer';
import { HomeView } from '@/components/HomeView';
import { SlidersHorizontal, X } from 'lucide-react';


// Links shared before each view had its own page look like /#map.
const oldHash = window.location.hash.slice(1);
if (oldHash === 'map' || oldHash === 'list' || oldHash === 'analytics') {
  window.history.replaceState(null, '', pathFor(oldHash, window.location.pathname));
}

/** The views that show the filtered list of languages. */
const isBrowse = (v: ViewMode) => v === 'map' || v === 'list' || v === 'analytics';

/** What a history entry remembers, since a language's address says nothing about the view behind it. */
interface Entry {
  view: ViewMode;
  search: string;
}

const readUrl = () => {
  const entry = window.history.state as Entry | null;
  const { pathname, search } = window.location;
  return {
    view: entry?.view ?? viewFromPath(pathname),
    search: entry?.search ?? search,
    selected: languageFromUrl(pathname, search),
  };
};

const FULL = LANGUAGES.filter((l) => !l.short);
const randomLanguage = () => FULL[Math.floor(Math.random() * FULL.length)];

function App() {
  const [view, setViewState] = useState<ViewMode>(() => readUrl().view);
  const [theme, setTheme] = useState<Theme>('light');
  const [selected, setSelected] = useState<LanguageData | null>(() => readUrl().selected);
  // The glossary entry to scroll to. A new object scrolls again, even to the same entry.
  const [anchor, setAnchor] = useState(() => ({ id: window.location.hash.slice(1) }));
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [filters, setFilters] = useState<FilterState>(() => filtersFromSearch(readUrl().search));

  useEffect(() => {
    const onPopState = () => {
      const next = readUrl();
      setViewState(next.view);
      setSelected(next.selected);
      const id = window.location.hash.slice(1);
      setAnchor((a) => (a.id === id ? a : { id }));
      // The search text is not in the URL, so keep it.
      if (isBrowse(next.view)) setFilters((f) => ({ ...filtersFromSearch(next.search), query: f.query }));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (selected) document.title = languageTitle(selected);
    else document.title = view === 'home' ? HOME_TITLE : PAGES[view].title;
  }, [view, selected]);

  // Keeps the address shareable: an open language has its own page, browse views carry the filters.
  useEffect(() => {
    const { pathname, hash } = window.location;
    const query = isBrowse(view) ? searchFromFilters(filters) : '';
    const url = selected ? languageHref(selected, pathname) : pathFor(view, pathname) + query + hash;
    window.history.replaceState({ view, search: query } satisfies Entry, '', url);
  }, [view, filters, selected]);

  // From one language to another: a new history entry, so Back returns to the first.
  const followLanguage = (lang: LanguageData) => {
    const state = window.history.state as Entry | null;
    window.history.pushState(state, '', languageHref(lang, window.location.pathname));
    setSelected(lang);
  };

  // Switches view without reloading, so filters and theme are kept. Leaving an open language
  // adds a history entry even on the same view, so Back returns to it.
  const setView = (v: ViewMode, nextFilters = filters, hash = '') => {
    if (v !== view || selected) {
      const search = isBrowse(v) ? searchFromFilters(nextFilters) : '';
      window.history.pushState(null, '', pathFor(v, window.location.pathname) + search + (hash && `#${hash}`));
    }
    setSelected(null);
    setAnchor({ id: hash });
    setFilters(nextFilters);
    setViewState(v);
  };
  const openGrid = (next: FilterState) => setView('list', next);

  const filtered = useMemo(() => applyFilters(LANGUAGES, filters), [filters]);
  // The grid is slow to redraw with every entry in it, so typing in the search box does not wait for it.
  const gridLanguages = useDeferredValue(filtered);

  return (
    <div className={`flex h-screen flex-col bg-ink-900 text-slate-200 ${theme === 'dark' ? 'theme-dark' : ''}`}>
      <Header
        languages={LANGUAGES}
        filteredCount={filtered.length}
        view={view}
        onViewChange={(v) => setView(v)}
        theme={theme}
        onThemeChange={setTheme}
      />

      <div className="flex min-h-0 flex-1">
        {/* Desktop sidebar */}
        {isBrowse(view) && (
        <aside className="hidden w-72 shrink-0 overflow-y-auto border-r border-ink-700/70 bg-ink-900/40 p-3 lg:block xl:w-80">
          <FilterPanel filters={filters} onChange={setFilters} resultCount={filtered.length} />
        </aside>
        )}

        {/* Mobile filter toggle */}
        {isBrowse(view) && (
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="fixed bottom-4 left-4 z-900 inline-flex items-center gap-2 rounded-full bg-ink-700 px-4 py-2.5 text-sm font-medium text-slate-100 shadow-xl ring-1 ring-slate-400/15 lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </button>
        )}

        {/* Mobile filter drawer */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-1000 lg:hidden">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setMobileFiltersOpen(false)} />
            <div className="absolute left-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto border-r border-ink-700 bg-ink-900 p-3 animate-slideIn">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-200">Filters</span>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-ink-700 hover:text-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <FilterPanel filters={filters} onChange={setFilters} resultCount={filtered.length} />
            </div>
          </div>
        )}

        {/* Main content */}
        <main className="relative min-h-0 flex-1 p-3 sm:p-4">
          {view === 'home' && (
            <div className="relative h-full overflow-y-auto pr-1">
              <HomeView count={LANGUAGES.length} onNavigate={(v) => setView(v)} onSurprise={() => setSelected(randomLanguage())} />
            </div>
          )}
          {view === 'map' && (
            <MapView
              languages={filtered}
              onSelect={setSelected}
              selectedId={selected?.id ?? null}
            />
          )}
          {view === 'list' && (
            <div className="relative h-full overflow-y-auto pr-1">
              <ListView languages={gridLanguages} onSelect={setSelected} />
            </div>
          )}
          {view === 'analytics' && (
            <div className="relative h-full overflow-y-auto pr-1">
              <AnalyticsView languages={filtered} filters={filters} onOpenGrid={openGrid} onSelect={setSelected} />
            </div>
          )}
          {view === 'facts' && (
            <div className="relative h-full overflow-y-auto pr-1">
              <FactsView onSelect={setSelected} onOpenGrid={openGrid} />
            </div>
          )}
          {view === 'glossary' && (
            <div className="relative h-full overflow-y-auto pr-1">
              <GlossaryView anchor={anchor} onSelect={setSelected} onOpenGrid={openGrid} />
            </div>
          )}
        </main>
      </div>

      <DetailDrawer
        language={selected}
        onClose={() => setSelected(null)}
        onOpenGrid={openGrid}
        onSelect={followLanguage}
        onOpenTerm={(id) => setView('glossary', filters, id)}
      />
    </div>
  );
}

export default App;
