import { useEffect, useMemo, useState } from 'react';
import { LANGUAGES } from '@/data/languages';
import { HOME_TITLE, PAGES, pathFor, viewFromPath } from '@/lib/routes';
import { EGIDS_ORDER } from '@/data/types';
import type { LanguageData } from '@/data/types';
import { Header, type ViewMode, type Theme } from '@/components/Header';
import { FilterPanel, type FilterState } from '@/components/FilterPanel';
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

function App() {
  const [view, setViewState] = useState<ViewMode>(() => viewFromPath(window.location.pathname));
  const [theme, setTheme] = useState<Theme>('light');
  const [selected, setSelected] = useState<LanguageData | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    levels: new Set(EGIDS_ORDER),
    region: 'all',
    query: '',
  });

  useEffect(() => {
    const onPopState = () => setViewState(viewFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = view === 'home' ? HOME_TITLE : PAGES[view].title;
  }, [view]);

  // Switches view without reloading, so filters and theme are kept.
  const setView = (v: ViewMode) => {
    if (v !== view) window.history.pushState(null, '', pathFor(v, window.location.pathname));
    setViewState(v);
  };

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return LANGUAGES.filter((lang) => {
      if (!filters.levels.has(lang.egidsLevel)) return false;
      if (filters.region !== 'all' && lang.region !== filters.region) return false;
      if (q) {
        const hay = `${lang.name} ${lang.autonym} ${lang.country} ${lang.family}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [filters]);

  return (
    <div className={`flex h-screen flex-col bg-ink-900 text-slate-200 ${theme === 'dark' ? 'theme-dark' : ''}`}>
      <Header
        languages={LANGUAGES}
        filteredCount={filtered.length}
        view={view}
        onViewChange={setView}
        theme={theme}
        onThemeChange={setTheme}
      />

      <div className="flex min-h-0 flex-1">
        {/* Desktop sidebar */}
        {view !== 'home' && (
        <aside className="hidden w-72 shrink-0 overflow-y-auto border-r border-ink-700/70 bg-ink-900/40 p-3 lg:block xl:w-80">
          <FilterPanel filters={filters} onChange={setFilters} resultCount={filtered.length} />
        </aside>
        )}

        {/* Mobile filter toggle */}
        {view !== 'home' && (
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
            <div className="h-full overflow-y-auto pr-1">
              <HomeView count={LANGUAGES.length} onNavigate={setView} />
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
            <div className="h-full overflow-y-auto pr-1">
              <ListView languages={filtered} onSelect={setSelected} />
            </div>
          )}
          {view === 'analytics' && (
            <div className="h-full overflow-y-auto pr-1">
              <AnalyticsView languages={filtered} />
            </div>
          )}
        </main>
      </div>

      <DetailDrawer language={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export default App;
