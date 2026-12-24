import { Globe2, Map, BarChart3, MessageCircleHeart, Sun, Moon, Home, Lightbulb, BookOpen } from 'lucide-react';
import { EGIDS_CONFIG, EGIDS_ORDER } from '@/data/types';
import type { LanguageData } from '@/data/types';
import { rootPath, type PageView } from '@/lib/routes';
import { formatCompact, countByLevel, totalSpeakers } from '@/lib/stats';

export type ViewMode = 'home' | PageView;
export type Theme = 'dark' | 'light';

interface HeaderProps {
  languages: LanguageData[];
  filteredCount: number;
  view: ViewMode;
  onViewChange: (v: ViewMode) => void;
  theme: Theme;
  onThemeChange: (t: Theme) => void;
}

const VIEWS: { id: ViewMode; label: string; icon: typeof Map }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'map', label: 'Map', icon: Map },
  { id: 'list', label: 'Grid', icon: Globe2 },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'facts', label: 'Did you know', icon: Lightbulb },
  { id: 'glossary', label: 'Glossary', icon: BookOpen },
];

export function Header({
  languages,
  filteredCount,
  view,
  onViewChange,
  theme,
  onThemeChange,
}: HeaderProps) {
  const byLevel = countByLevel(languages);
  const speakers = totalSpeakers(languages);

  return (
    <header className="border-b border-ink-700/80 bg-ink-900/80 backdrop-blur-md sticky top-0 z-1000">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        {/* Title row */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          <button onClick={() => onViewChange('home')} className="flex items-center gap-3 text-left">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-orange-600 to-red-700 shadow-xs">
              <MessageCircleHeart className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-semibold leading-tight text-slate-100 sm:text-xl sm:leading-7">
                Endangered Tongues
              </h1>
              <p className="text-xs text-slate-400">Last words? Not while we&rsquo;re still talking.</p>
            </div>
          </button>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')}
              className="grid h-9 w-9 place-items-center rounded-lg border border-ink-600/60 text-slate-300 transition hover:bg-ink-700 hover:text-slate-100"
              aria-label="Toggle theme"
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* View switcher */}
            <div className="inline-flex rounded-xl bg-ink-800 p-1 ring-1 ring-slate-400/10">
              {VIEWS.map((v) => {
                const Icon = v.icon;
                const active = view === v.id;
                return (
                  <button
                    key={v.id}
                    onClick={() => onViewChange(v.id)}
                    title={v.label}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm sm:px-3 font-medium transition-all ${
                      active
                        ? 'bg-ink-700 text-slate-100 shadow-xs ring-1 ring-slate-400/15'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="sr-only xl:not-sr-only">{v.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        {(view === 'map' || view === 'list' || view === 'analytics') && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink-700/60 py-2.5 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-base font-semibold text-slate-100">{languages.length}</span>
            <span className="text-slate-400">languages in the atlas</span>
          </div>
          <div className="hidden h-4 w-px bg-ink-600 sm:block" />
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-base font-semibold text-slate-100">{formatCompact(speakers)}</span>
            <span className="text-slate-400">speakers, where known</span>
          </div>
          <div className="hidden h-4 w-px bg-ink-600 sm:block" />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {EGIDS_ORDER.map((lvl) => (
              <div key={lvl} className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: EGIDS_CONFIG[lvl].hex }} />
                <span className="text-slate-300">{byLevel[lvl]}</span>
                <span className="hidden text-slate-500 md:inline">{EGIDS_CONFIG[lvl].label}</span>
              </div>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-1.5 text-slate-400">
            <span className="font-mono text-slate-200">{filteredCount}</span>
            <span>shown</span>
            <a href={`${rootPath(window.location.pathname)}privacy.html`} className="ml-3 underline hover:text-slate-200">
              Privacy
            </a>
          </div>
        </div>
        )}
      </div>
    </header>
  );
}
