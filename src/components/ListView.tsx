import { useState } from 'react';
import { MapPin, Users, Layers, ArrowUpRight, ChevronDown } from 'lucide-react';
import type { LanguageData } from '@/data/types';
import { EGIDS_CONFIG } from '@/data/types';
import { formatSpeakers } from '@/lib/stats';

interface ListViewProps {
  languages: LanguageData[];
  onSelect: (lang: LanguageData) => void;
}

const PAGE_SIZE = 48;

export function ListView({ languages, onSelect }: ListViewProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Back to the first page when the filtered list changes. Adjusted during render
  // rather than in an effect, which would render the stale page first.
  const [pagedList, setPagedList] = useState(languages);
  if (pagedList !== languages) {
    setPagedList(languages);
    setVisibleCount(PAGE_SIZE);
  }

  if (languages.length === 0) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="rounded-2xl border border-ink-700 bg-ink-800/60 px-8 py-6 text-center">
          <p className="text-sm font-medium text-slate-300">No languages match your filters</p>
          <p className="mt-1 text-xs text-slate-500">Try clearing the EGIDS or region filters.</p>
        </div>
      </div>
    );
  }

  const visible = languages.slice(0, visibleCount);
  const hasMore = visibleCount < languages.length;

  return (
    <div className="pb-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs text-slate-500">
          Showing <span className="font-mono font-semibold text-slate-300">{visible.length}</span> of{' '}
          <span className="font-mono font-semibold text-slate-300">{languages.length}</span> languages
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((lang, i) => {
          const cfg = EGIDS_CONFIG[lang.egidsLevel];
          return (
            <button
              key={lang.id}
              onClick={() => onSelect(lang)}
              style={{ animationDelay: `${Math.min(i, 12) * 20}ms` }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-700/70 bg-ink-800/60 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-ink-600 hover:bg-ink-800 animate-riseIn"
            >
              <div className="absolute inset-x-0 top-0 h-0.5 opacity-80" style={{ backgroundColor: cfg.hex }} />
              <div className="mb-3 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-serif text-base font-semibold leading-tight text-slate-100">
                    {lang.name}
                  </h3>
                  {lang.autonym && (
                    <p className="truncate text-xs italic text-slate-500">{lang.autonym}</p>
                  )}
                </div>
                <span
                  className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold"
                  style={{ backgroundColor: `${cfg.hex}1A`, color: cfg.hex, border: `1px solid ${cfg.hex}55` }}
                >
                  {cfg.level}
                </span>
              </div>

              <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-slate-600" />
                  {lang.country}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3 w-3 text-slate-600" />
                  {formatSpeakers(lang.speakerCount)}
                </span>
              </div>

              <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-slate-500">{lang.summary}</p>

              <div className="mt-auto flex items-center justify-between border-t border-ink-700/50 pt-2.5">
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                  <Layers className="h-3 w-3" />
                  <span className="truncate">{lang.family}</span>
                </span>
                <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-slate-400 transition group-hover:text-slate-200">
                  View
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {hasMore && (
        <div className="mt-5 flex justify-center">
          <button
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="inline-flex items-center gap-2 rounded-xl border border-ink-600/60 bg-ink-800/60 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-ink-700 hover:text-slate-100"
          >
            Load more
            <ChevronDown className="h-4 w-4" />
            <span className="font-mono text-xs text-slate-500">
              (+{Math.min(PAGE_SIZE, languages.length - visibleCount)})
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
