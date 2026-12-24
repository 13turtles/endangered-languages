import type { LanguageData } from '@/data/types';

/** How many people still speak a language, in broad groups: the figures are not exact. */
export const SPEAKER_GROUPS = [
  { value: 'none', label: 'No speakers', test: (n: number | null) => n === 0 },
  { value: 'under-100', label: 'Fewer than 100', test: (n: number | null) => n !== null && n > 0 && n < 100 },
  { value: '100-10k', label: '100 to 9,999', test: (n: number | null) => n !== null && n >= 100 && n < 10_000 },
  { value: '10k-plus', label: '10,000 or more', test: (n: number | null) => n !== null && n >= 10_000 },
  { value: 'unknown', label: 'Unknown', test: (n: number | null) => n === null },
];

export const speakerGroup = (l: LanguageData) => SPEAKER_GROUPS.find((g) => g.test(l.speakerCount))!.value;
