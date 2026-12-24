import { useMemo } from 'react';
import { BarChart3, AlertTriangle, Map as MapIcon, TrendingDown } from 'lucide-react';
import type { LanguageData } from '@/data/types';
import { EGIDS_CONFIG, EGIDS_ORDER, REGIONS } from '@/data/types';
import {
  countByLevel,
  countDeclineCategories,
  totalSpeakers,
  formatCompact,
  DECLINE_CATEGORY_COLORS,
} from '@/lib/stats';
import type { FilterState } from '@/lib/filters';
import { familyGroup, ISOLATE } from '@/lib/families';
import { SPEAKER_GROUPS, speakerGroup } from '@/lib/speakers';
import { GridLink } from './GridLink';
import { LastSpeakersTimeline } from './LastSpeakersTimeline';

// The longest bar stops short of the end, so the number beside it stays readable.
const BAR_MAX = 88;

interface AnalyticsViewProps {
  languages: LanguageData[];
  filters: FilterState;
  onOpenGrid: (filters: FilterState) => void;
  onSelect: (lang: LanguageData) => void;
}

export function AnalyticsView({ languages, filters, onOpenGrid, onSelect }: AnalyticsViewProps) {
  // Wraps a chart row in a link to the grid, filtered to what the row counts.
  const row = (key: string, count: number, patch: Partial<FilterState>, label: string, children: React.ReactNode) =>
    count > 0 ? (
      <GridLink
        key={key}
        filters={{ ...filters, ...patch }}
        onOpen={onOpenGrid}
        label={`Show ${label} in the grid`}
        className="flex items-center gap-3 rounded-md transition hover:bg-ink-700/60"
      >
        {children}
      </GridLink>
    ) : (
      <div key={key} className="flex items-center gap-3">
        {children}
      </div>
    );

  // Short entries have no speaker figure or causes, so those charts count full entries only.
  const full = useMemo(() => languages.filter((l) => !l.short), [languages]);

  const byLevel = useMemo(() => countByLevel(languages), [languages]);
  const declineCounts = useMemo(() => countDeclineCategories(full), [full]);
  const speakers = useMemo(() => totalSpeakers(languages), [languages]);

  const maxLevel = Math.max(1, ...EGIDS_ORDER.map((l) => byLevel[l]));
  const maxDecline = Math.max(1, ...declineCounts.map((d) => d.count));

  // Region hotspot: all shown languages per region, and those at 8a-10
  const hotspots = useMemo(() => {
    return REGIONS.map((region) => {
      const inRegion = languages.filter((l) => l.region === region);
      const criticalLevels: LanguageData['egidsLevel'][] = ['8a', '8b', '9', '10'];
      const critical = inRegion.filter((l) => criticalLevels.includes(l.egidsLevel)).length;
      return { region, total: inRegion.length, critical };
    }).sort((a, b) => b.critical - a.critical);
  }, [languages]);

  const maxHotspot = Math.max(1, ...hotspots.map((h) => h.total));

  const maxCell = Math.max(
    1,
    ...REGIONS.flatMap((r) => EGIDS_ORDER.map((lvl) => languages.filter((l) => l.region === r && l.egidsLevel === lvl).length)),
  );

  const speakerRows = SPEAKER_GROUPS.map((g) => ({
    ...g,
    count: full.filter((l) => speakerGroup(l) === g.value).length,
  }));
  const maxSpeakerRow = Math.max(1, ...speakerRows.map((r) => r.count));

  // The largest families. Isolates belong to none, so they are counted apart.
  const isolates = languages.filter((l) => l.family === ISOLATE).length;
  const families = [...new Set(languages.filter((l) => l.family !== ISOLATE).map(familyGroup))]
    .map((family) => ({ family, count: languages.filter((l) => familyGroup(l) === family).length }))
    .sort((a, b) => b.count - a.count || a.family.localeCompare(b.family));
  const maxFamily = Math.max(1, ...families.map((f) => f.count));

  return (
    <div className="space-y-4">
      {/* Top stat cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          icon={<MapIcon className="h-4 w-4" />}
          label="Languages shown"
          value={String(languages.length)}
        />
        <StatCard
          icon={<TrendingDown className="h-4 w-4" />}
          label="Known speakers (shown)"
          value={formatCompact(speakers)}
        />
        <StatCard
          icon={<AlertTriangle className="h-4 w-4" />}
          label="Moribund or nearly extinct"
          value={String(byLevel['8a'] + byLevel['8b'])}
          accent="#B91C1C"
        />
        <StatCard
          icon={<BarChart3 className="h-4 w-4" />}
          label="Dormant / Extinct"
          value={String(byLevel['9'] + byLevel['10'])}
          accent="#A855F7"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* EGIDS distribution */}
        <Panel title="Distribution by EGIDS Level" subtitle="Count of languages at each vitality stage. Select a bar to see them.">
          <div className="space-y-3 pt-2">
            {EGIDS_ORDER.map((lvl) => {
              const cfg = EGIDS_CONFIG[lvl];
              const count = byLevel[lvl];
              const pct = (count / maxLevel) * BAR_MAX;
              return row(lvl, count, { levels: new Set([lvl]) }, `level ${lvl} languages`, (
                <>
                  <div className="flex w-32 shrink-0 items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: cfg.hex }}
                    />
                    <span className="text-xs font-medium text-slate-300">{cfg.level}</span>
                    <span className="truncate text-[10px] text-slate-500">{cfg.label}</span>
                  </div>
                  <div className="relative h-6 flex-1 overflow-hidden rounded-md bg-ink-900/60">
                    <div
                      className="h-full origin-left rounded-md animate-growW"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: cfg.hex,
                        minWidth: count > 0 ? '6px' : 0,
                      }}
                    />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 font-mono text-xs font-semibold text-slate-200">
                      {count}
                    </span>
                  </div>
                </>
              ));
            })}
          </div>
        </Panel>

        {/* Speakers left */}
        <Panel title="Speakers Left" subtitle="Shown full entries by number of speakers, from the latest figure found">
          <div className="space-y-3 pt-2">
            {speakerRows.map((r) =>
              row(r.value, r.count, { speakers: r.value, entry: 'full' }, `languages: ${r.label.toLowerCase()}`, (
                <Bar label={r.label} count={r.count} max={maxSpeakerRow} />
              )),
            )}
          </div>
          <p className="mt-3 border-t border-ink-700/50 pt-2 text-[10px] text-slate-500">
            Figures come from different years. Each entry names its source.
          </p>
        </Panel>

        {/* Language families */}
        <Panel title="Language Families" subtitle="The largest families among the shown languages">
          <div className="space-y-3 pt-2">
            {families.slice(0, 8).map((f) =>
              row(f.family, f.count, { family: f.family }, `${f.family} languages`, (
                <Bar label={f.family} count={f.count} max={maxFamily} />
              )),
            )}
          </div>
          <p className="mt-3 border-t border-ink-700/50 pt-2 text-[10px] text-slate-500">
            {families.length} families in all. Language isolates, which have no known relatives: {isolates}.
          </p>
        </Panel>

        {/* Decline drivers */}
        <Panel title="Primary Drivers of Endangerment" subtitle="Causes confirmed for the shown full entries; many have none">
          <div className="space-y-3 pt-2">
            {declineCounts.map((d) => {
              const color = DECLINE_CATEGORY_COLORS[d.category as keyof typeof DECLINE_CATEGORY_COLORS];
              const pct = (d.count / maxDecline) * BAR_MAX;
              const linkable = filters.cause === 'all' || filters.cause === d.category ? d.count : 0;
              return row(d.category, linkable, { cause: d.category }, `${d.category} languages`, (
                <>
                  <div className="w-40 shrink-0 truncate text-xs font-medium text-slate-300">
                    {d.category}
                  </div>
                  <div className="relative h-6 flex-1 overflow-hidden rounded-md bg-ink-900/60">
                    <div
                      className="h-full origin-left rounded-md animate-growW"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: color,
                        minWidth: d.count > 0 ? '6px' : 0,
                      }}
                    />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 font-mono text-xs font-semibold text-slate-200">
                      {d.count}
                    </span>
                  </div>
                </>
              ));
            })}
          </div>
          <p className="mt-3 border-t border-ink-700/50 pt-2 text-[10px] text-slate-500">
            A single language may have multiple documented drivers.
          </p>
        </Panel>

        {/* Geographic hotspots */}
        <Panel title="Geographic Hotspots" subtitle="Shown languages by world region, with those at levels 8a–10">
          <div className="space-y-3 pt-2">
            {hotspots.map((h) => row(h.region, h.total, { region: h.region }, `${h.region} languages`, (
              <>
                <div className="w-28 shrink-0 text-xs font-medium text-slate-300">{h.region}</div>
                <div className="relative h-6 flex-1 overflow-hidden rounded-md bg-ink-900/60">
                  <div
                    className="h-full origin-left rounded-md bg-slate-600 animate-growW"
                    style={{ width: `${(h.total / maxHotspot) * 100}%`, minWidth: h.total > 0 ? '6px' : 0 }}
                  />
                  <div
                    className="absolute left-0 top-0 h-full rounded-md bg-red-500/80"
                    style={{ width: `${(h.critical / maxHotspot) * 100}%`, minWidth: h.critical > 0 ? '6px' : 0 }}
                  />
                </div>
                {/* Beside the bar, so it never sits on the colour. */}
                <div className="w-24 shrink-0 whitespace-nowrap text-right font-mono text-xs font-semibold text-slate-200">
                  {h.total}
                  {h.critical > 0 && <span className="text-red-400"> ({h.critical}&#8202;*)</span>}
                </div>
              </>
            )))}
          </div>
          <div className="mt-3 flex items-center gap-4 border-t border-ink-700/50 pt-2 text-[10px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-3 rounded-xs bg-slate-600" /> all levels
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-3 rounded-xs bg-red-500/80" /> moribund to extinct (8a–10), marked *
            </span>
          </div>
        </Panel>

        {/* Region × EGIDS heatmap */}
        <Panel title="Region × Status Matrix" subtitle="Where each vitality stage concentrates">
          <div className="overflow-x-auto pt-2">
            <table className="w-full border-collapse text-center text-xs">
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 bg-ink-800 p-2 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Region
                  </th>
                  {EGIDS_ORDER.map((lvl) => (
                    <th key={lvl} className="p-2">
                      <div className="flex flex-col items-center gap-1">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: EGIDS_CONFIG[lvl].hex }}
                        />
                        <span className="font-mono text-[10px] text-slate-400">{lvl}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {hotspots.map((h) => {
                  const inRegion = languages.filter((l) => l.region === h.region);
                  return (
                    <tr key={h.region} className="border-t border-ink-700/40">
                      <td className="sticky left-0 z-10 bg-ink-800 p-2 text-left text-xs font-medium text-slate-300">
                        {h.region}
                      </td>
                      {EGIDS_ORDER.map((lvl) => {
                        const count = inRegion.filter((l) => l.egidsLevel === lvl).length;
                        const intensity = count === 0 ? 0 : Math.min(1, count / maxCell);
                        return (
                          <td key={lvl} className="p-1.5">
                            <div
                              className="grid h-8 w-8 place-items-center rounded-lg font-mono text-xs font-semibold"
                              style={{
                                backgroundColor: count === 0 ? 'rgb(var(--ink-900) / 0.5)' : `${EGIDS_CONFIG[lvl].hex}${Math.round(intensity * 200 + 30).toString(16).padStart(2, '0')}`,
                                color: count === 0 ? 'rgb(var(--slate-600))' : intensity > 0.5 ? '#0F172A' : EGIDS_CONFIG[lvl].hex,
                              }}
                            >
                              {count === 0 ? '·' : count}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      <Panel title="Last Speakers" subtitle="When the shown languages that have fallen silent lost their last speaker. Select one to read more.">
        <LastSpeakersTimeline languages={languages} onSelect={onSelect} />
      </Panel>
    </div>
  );
}

function Bar({ label, count, max }: { label: string; count: number; max: number }) {
  return (
    <>
      <div className="w-40 shrink-0 truncate text-xs font-medium text-slate-300" title={label}>
        {label}
      </div>
      <div className="relative h-6 flex-1 overflow-hidden rounded-md bg-ink-900/60">
        <div
          className="h-full origin-left rounded-md bg-orange-500/70 animate-growW"
          style={{ width: `${(count / max) * BAR_MAX}%`, minWidth: count > 0 ? '6px' : 0 }}
        />
        <span className="absolute right-2 top-1/2 -translate-y-1/2 font-mono text-xs font-semibold text-slate-200">
          {count}
        </span>
      </div>
    </>
  );
}

function StatCard({
  icon,
  label,
  value,
  accent = '#38BDF8',
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-ink-700/70 bg-ink-800/60 p-4">
      <div className="absolute right-0 top-0 h-16 w-16 rounded-full opacity-10 blur-2xl" style={{ backgroundColor: accent }} />
      <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
        <span style={{ color: accent }}>{icon}</span>
        {label}
      </div>
      <div className="font-mono text-2xl font-bold text-slate-100">{value}</div>
    </div>
  );
}

function Panel({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-ink-700/70 bg-ink-800/60 p-4">
      <div className="mb-1">
        <h3 className="text-sm font-semibold text-slate-200">{title}</h3>
        {subtitle && <p className="text-[11px] text-slate-500">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
