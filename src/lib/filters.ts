// The grid, map and analytics share these filters. All but the search text are kept in the URL,
// so a filtered view can be linked to.
import { EGIDS_ORDER, REGIONS, type EgidsLevel, type LanguageData, type Region } from '@/data/types';
import { familyGroup } from '@/lib/families';
import { speakerGroup } from '@/lib/speakers';
import { DECLINE_CATEGORIES, type DeclineCategory } from '@/lib/stats';

export interface FilterState {
  levels: Set<EgidsLevel>;
  region: Region | 'all';
  trait: string | 'all';
  family: string | 'all';
  speakers: string | 'all';
  cause: DeclineCategory | 'all';
  /** Hand-written entries, generated short ones, or both. */
  entry: 'full' | 'short' | 'all';
  query: string;
}

export const defaultFilters = (): FilterState => ({
  levels: new Set(EGIDS_ORDER),
  region: 'all',
  trait: 'all',
  family: 'all',
  speakers: 'all',
  cause: 'all',
  entry: 'all',
  query: '',
});

export const hasActiveFilters = (f: FilterState) =>
  f.levels.size < EGIDS_ORDER.length ||
  f.region !== 'all' ||
  f.trait !== 'all' ||
  f.family !== 'all' ||
  f.speakers !== 'all' ||
  f.cause !== 'all' ||
  f.entry !== 'all' ||
  f.query.trim() !== '';

export function applyFilters(languages: LanguageData[], f: FilterState): LanguageData[] {
  const q = f.query.trim().toLowerCase();
  return languages.filter(
    (l) =>
      f.levels.has(l.egidsLevel) &&
      (f.region === 'all' || l.region === f.region) &&
      (f.trait === 'all' || l.characteristics.includes(f.trait)) &&
      (f.family === 'all' || familyGroup(l) === f.family) &&
      (f.speakers === 'all' || speakerGroup(l) === f.speakers) &&
      (f.cause === 'all' || l.reasonsForDecline.some((r) => r.category === f.cause)) &&
      (f.entry === 'all' || (f.entry === 'short') === !!l.short) &&
      (!q || `${l.name} ${l.autonym} ${l.country} ${l.family}`.toLowerCase().includes(q)),
  );
}

export function searchFromFilters(f: FilterState): string {
  const p = new URLSearchParams();
  if (f.levels.size < EGIDS_ORDER.length) {
    p.set('levels', EGIDS_ORDER.filter((l) => f.levels.has(l)).join(',') || 'none');
  }
  if (f.region !== 'all') p.set('region', f.region);
  if (f.trait !== 'all') p.set('trait', f.trait);
  if (f.family !== 'all') p.set('family', f.family);
  if (f.speakers !== 'all') p.set('speakers', f.speakers);
  if (f.cause !== 'all') p.set('cause', f.cause);
  if (f.entry !== 'all') p.set('entry', f.entry);
  const s = p.toString();
  return s ? `?${s}` : '';
}

export function filtersFromSearch(search: string): FilterState {
  const p = new URLSearchParams(search);
  const levels = p.get('levels')?.split(',');
  return {
    levels: new Set(levels ? EGIDS_ORDER.filter((l) => levels.includes(l)) : EGIDS_ORDER),
    region: REGIONS.find((r) => r === p.get('region')) ?? 'all',
    trait: p.get('trait') ?? 'all',
    family: p.get('family') ?? 'all',
    speakers: p.get('speakers') ?? 'all',
    cause: DECLINE_CATEGORIES.find((c) => c === p.get('cause')) ?? 'all',
    entry: (['full', 'short'] as const).find((e) => e === p.get('entry')) ?? 'all',
    query: '',
  };
}
