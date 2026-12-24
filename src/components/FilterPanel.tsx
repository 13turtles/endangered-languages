import { Search, X, Filter, ChevronDown } from 'lucide-react';
import { LANGUAGES } from '@/data/languages';
import { EGIDS_CONFIG, EGIDS_ORDER, REGIONS } from '@/data/types';
import type { EgidsLevel } from '@/data/types';
import { defaultFilters, hasActiveFilters, type FilterState } from '@/lib/filters';
import { FAMILIES } from '@/lib/families';
import { SPEAKER_GROUPS, speakerGroup } from '@/lib/speakers';
import { countDeclineCategories, type DeclineCategory } from '@/lib/stats';

const TRAITS = [...new Set(LANGUAGES.flatMap((l) => l.characteristics))]
  .sort((a, b) => a.localeCompare(b))
  .map((t) => ({ value: t, count: LANGUAGES.filter((l) => l.characteristics.includes(t)).length }));
const CAUSES = countDeclineCategories(LANGUAGES).map((c) => ({ value: c.category, count: c.count }));

const ENTRIES = [
  { value: 'full', label: 'Full entries', count: LANGUAGES.filter((l) => !l.short).length },
  { value: 'short', label: 'Short entries', count: LANGUAGES.filter((l) => l.short).length },
];

const SPEAKERS = SPEAKER_GROUPS.map(({ value, label }) => ({
  value,
  label,
  count: LANGUAGES.filter((l) => speakerGroup(l) === value).length,
}));

interface FilterPanelProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  resultCount: number;
}

export function FilterPanel({ filters, onChange, resultCount }: FilterPanelProps) {
  const toggleLevel = (lvl: EgidsLevel) => {
    const next = new Set(filters.levels);
    if (next.has(lvl)) next.delete(lvl);
    else next.add(lvl);
    onChange({ ...filters, levels: next });
  };

  const allLevelsOn = EGIDS_ORDER.every((l) => filters.levels.has(l));

  const toggleAll = () => {
    onChange({
      ...filters,
      levels: allLevelsOn ? new Set() : new Set(EGIDS_ORDER),
    });
  };

  const clearAll = () => onChange(defaultFilters());

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-ink-700/70 bg-ink-800/70 p-3.5 ring-1 ring-white/5 backdrop-blur-sm">
      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          value={filters.query}
          onChange={(e) => onChange({ ...filters, query: e.target.value })}
          placeholder="Name, country or family…"
          className="w-full rounded-lg border border-ink-600/70 bg-ink-900/60 py-2 pl-9 pr-3 text-sm text-slate-200 placeholder-slate-500 outline-hidden transition focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20"
        />
      </div>

      {/* EGIDS levels */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <Filter className="h-3.5 w-3.5" />
            EGIDS Status
          </div>
          <button
            onClick={toggleAll}
            className="text-[11px] font-medium text-slate-400 transition hover:text-slate-200"
          >
            {allLevelsOn ? 'Clear' : 'All'}
          </button>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {EGIDS_ORDER.map((lvl) => {
            const cfg = EGIDS_CONFIG[lvl];
            const active = filters.levels.has(lvl);
            return (
              <button
                key={lvl}
                onClick={() => toggleLevel(lvl)}
                className={`group flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-all ${
                  active
                    ? 'border-transparent bg-ink-700/80 ring-1'
                    : 'border-ink-600/50 bg-ink-900/40 hover:border-ink-500'
                }`}
                style={active ? { boxShadow: `inset 0 0 0 1px ${cfg.hex}66` } : undefined}
              >
                <span
                  className="h-3 w-3 shrink-0 rounded-full transition"
                  style={{
                    backgroundColor: active ? cfg.hex : `${cfg.hex}33`,
                    boxShadow: active ? `0 0 6px ${cfg.hex}88` : 'none',
                  }}
                />
                <span className="flex min-w-0 flex-col leading-tight">
                  <span className={`text-xs font-semibold ${active ? 'text-slate-100' : 'text-slate-400'}`}>
                    {lvl}
                  </span>
                  <span className="truncate text-[10px] text-slate-500">{cfg.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Region */}
      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Region</div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onChange({ ...filters, region: 'all' })}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              filters.region === 'all'
                ? 'bg-slate-200 text-ink-900'
                : 'bg-ink-900/50 text-slate-400 ring-1 ring-ink-600/60 hover:text-slate-200'
            }`}
          >
            All
          </button>
          {REGIONS.map((r) => (
            <button
              key={r}
              onClick={() => onChange({ ...filters, region: r })}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                filters.region === r
                  ? 'bg-slate-200 text-ink-900'
                  : 'bg-ink-900/50 text-slate-400 ring-1 ring-ink-600/60 hover:text-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <FilterSelect
        label="Entries"
        value={filters.entry}
        options={ENTRIES}
        onChange={(entry) => onChange({ ...filters, entry: entry as FilterState['entry'] })}
      />
      <FilterSelect
        label="Speakers"
        value={filters.speakers}
        options={SPEAKERS}
        onChange={(speakers) => onChange({ ...filters, speakers })}
      />
      <FilterSelect
        label="Language family"
        value={filters.family}
        options={FAMILIES}
        onChange={(family) => onChange({ ...filters, family })}
      />
      <FilterSelect
        label="Characteristic"
        value={filters.trait}
        options={TRAITS}
        onChange={(trait) => onChange({ ...filters, trait })}
      />
      <FilterSelect
        label="Cause of decline"
        value={filters.cause}
        options={CAUSES}
        onChange={(cause) => onChange({ ...filters, cause: cause as DeclineCategory | 'all' })}
      />

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-ink-700/60 pt-2.5">
        <span className="text-xs text-slate-400">
          <span className="font-mono font-semibold text-slate-200">{resultCount}</span> matches
        </span>
        {hasActiveFilters(filters) && (
          <button
            onClick={clearAll}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition hover:text-red-400"
          >
            <X className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label?: string; count: number }[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</span>
      {/* Our own arrow: the browser's sits hard against the edge. */}
      <span className="relative block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-lg border border-ink-600/70 bg-ink-900/60 py-2 pl-2.5 pr-9 text-sm text-slate-200 outline-hidden focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20"
        >
          <option value="all">All</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label ?? o.value} ({o.count})
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
      </span>
    </label>
  );
}
