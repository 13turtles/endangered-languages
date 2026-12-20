import { Globe2, Map, BarChart3, Languages, Sun, Moon, BookOpen } from 'lucide-react';
import { EGIDS_CONFIG, EGIDS_ORDER } from '@/data/types';
import type { LanguageData } from '@/data/types';
import { formatSpeakers, countByLevel, totalSpeakers } from '@/lib/stats';

export type ViewMode = 'map' | 'list' | 'analytics';
export type Theme = 'dark' | 'light';

interface HeaderProps {
  languages: LanguageData[];
  filteredCount: number;
  globalTotal: number;
  view: ViewMode;
  onViewChange: (v: ViewMode) => void;
  theme: Theme;
  onThemeChange: (t: Theme) => void;
  onShowIntro: () => void;
}

const VIEWS: { id: ViewMode; label: string; icon: typeof Map }[] = [
  { id: 'map', label: 'Map', icon: Map },
  { id: 'list', label: 'Grid', icon: Globe2 },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export function Header({
  languages,
  filteredCount,
  globalTotal,
  view,
  onViewChange,
  theme,
  onThemeChange,
  onShowIntro,
}: HeaderProps) {
  const byLevel = countByLevel(languages);
  const speakers = totalSpeakers(languages);

  return (
    <header className="border-b border-ink-700/80 bg-ink-900/80 backdrop-blur-md sticky top-0 z-[1000]">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        {/* Title row */}
        <div className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-yellow-500/20 to-red-500/20 ring-1 ring-slate-400/15">
              <Languages className="h-5 w-5 text-yellow-400" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-semibold leading-tight text-slate-100 sm:text-xl">
                Endangered Tongues
              </h1>
              <p className="text-xs text-slate-400">Global EGIDS Language Atlas</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={onShowIntro}
              className="inline-flex items-center gap-1.5 rounded-lg border border-ink-600/60 px-3 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-ink-700 hover:text-slate-100"
            >
              <BookOpen className="h-4 w-4" />
              <span className="hidden md:inline">About EGIDS</span>
            </button>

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
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
                      active
                        ? 'bg-ink-700 text-slate-100 shadow-sm ring-1 ring-slate-400/15'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{v.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink-700/60 py-2.5 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-base font-semibold text-slate-100">{languages.length}</span>
            <span className="text-slate-400">mapped here</span>
            <span className="ml-1 text-slate-600">/ {globalTotal.toLocaleString()} EGIDS 6b–10 catalogued</span>
          </div>
          <div className="hidden h-4 w-px bg-ink-600 sm:block" />
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-base font-semibold text-slate-100">{formatSpeakers(speakers)}</span>
            <span className="text-slate-400">remaining speakers</span>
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
          </div>
        </div>
      </div>
    </header>
  );
}
