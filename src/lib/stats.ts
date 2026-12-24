import { EGIDS_ORDER, type EgidsLevel } from '@/data/types';
import type { LanguageData } from '@/data/types';

export function formatSpeakers(count: number | null): string {
  if (count === null) return 'Speakers unknown';
  if (count === 0) return 'No speakers';
  if (count < 100) return `~${count} speakers`;
  if (count < 1000) return `${count} speakers`;
  if (count < 1_000_000) return `${(count / 1000).toFixed(count % 1000 === 0 ? 0 : 1)}K speakers`;
  return `${(count / 1_000_000).toFixed(1)}M speakers`;
}

export function countByLevel(languages: LanguageData[]): Record<EgidsLevel, number> {
  const acc = {} as Record<EgidsLevel, number>;
  for (const level of EGIDS_ORDER) acc[level] = 0;
  for (const lang of languages) acc[lang.egidsLevel] += 1;
  return acc;
}

export function totalSpeakers(languages: LanguageData[]): number {
  return languages.reduce((sum, l) => sum + (l.speakerCount ?? 0), 0);
}

export function formatCompact(n: number): string {
  if (n < 1000) return String(n);
  if (n < 1_000_000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K`;
  return `${(n / 1_000_000).toFixed(1)}M`;
}

export type DeclineCategory =
  | 'Colonial Policy'
  | 'Forced Assimilation'
  | 'Economic Displacement'
  | 'Global Dominance'
  | 'Urbanization'
  | 'War & Conflict';

export const DECLINE_CATEGORIES: DeclineCategory[] = [
  'Colonial Policy',
  'Forced Assimilation',
  'Economic Displacement',
  'Global Dominance',
  'Urbanization',
  'War & Conflict',
];

export const DECLINE_CATEGORY_COLORS: Record<DeclineCategory, string> = {
  'Colonial Policy': '#DC2626',
  'Forced Assimilation': '#DB2777',
  'Economic Displacement': '#D97706',
  'Global Dominance': '#2563EB',
  Urbanization: '#0891B2',
  'War & Conflict': '#7C3AED',
};

export function countDeclineCategories(
  languages: LanguageData[],
): { category: DeclineCategory; count: number }[] {
  const counts = {} as Record<DeclineCategory, number>;
  for (const c of DECLINE_CATEGORIES) counts[c] = 0;
  for (const lang of languages) {
    // An entry can give several reasons of one category; it still counts once, as in the grid filter.
    for (const category of new Set(lang.reasonsForDecline.map((r) => r.category))) {
      counts[category] += 1;
    }
  }
  return DECLINE_CATEGORIES.map((c) => ({ category: c, count: counts[c] }));
}
