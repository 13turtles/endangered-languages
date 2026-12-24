import { LANGUAGES } from '@/data/languages';
import type { LanguageData } from '@/data/types';

export const ISOLATE = 'Language Isolate';

/** The top-level family: "Indo-European" for "Indo-European, Celtic". */
export const familyGroup = (l: LanguageData) => l.family.split(',')[0];

export const FAMILIES = [...new Set(LANGUAGES.map(familyGroup))]
  .sort((a, b) => a.localeCompare(b))
  .map((value) => ({ value, count: LANGUAGES.filter((l) => familyGroup(l) === value).length }));

/** Other languages of the same family, those of the same branch first. Isolates have none. */
export function relatedTo(language: LanguageData): LanguageData[] {
  if (language.family === ISOLATE) return [];
  const branch = (l: LanguageData) => (l.family === language.family ? 0 : 1);
  return LANGUAGES.filter((l) => l.id !== language.id && familyGroup(l) === familyGroup(language)).sort(
    (a, b) => Number(!!a.short) - Number(!!b.short) || branch(a) - branch(b) || a.name.localeCompare(b.name),
  );
}
