export interface ReasonForDecline {
  category:
    | 'Colonial Policy'
    | 'Forced Assimilation'
    | 'Economic Displacement'
    | 'Global Dominance'
    | 'Urbanization'
    | 'War & Conflict';
  description: string;
}

export type EgidsLevel = '6b' | '7' | '8a' | '8b' | '9' | '10';

export type EgidsLabel =
  | 'Threatened'
  | 'Shifting'
  | 'Moribund'
  | 'Nearly Extinct'
  | 'Dormant'
  | 'Extinct';

/** Date of the latest check of entry data against its sources. */
export const LAST_CHECKED = '24 December 2026';

export type Region = 'Africa' | 'Americas' | 'Asia' | 'Europe' | 'Oceania';

export interface LanguageData {
  id: string;
  /** Generated from Glottolog and ELCat alone: no researched text or speaker figure. */
  short?: true;
  /** The address of the language's page, where the name alone would not do. */
  slug?: string;
  name: string;
  autonym: string;
  glottocode: string;
  egidsLevel: EgidsLevel;
  egidsLabel: EgidsLabel;
  /** Where egidsLevel comes from, or why it is not confirmed. */
  levelSource: string;
  /** null when no source gives a usable figure. */
  speakerCount: number | null;
  /** Where speakerCount comes from, with year. Absent only when the count is unknown. */
  speakerSource?: string;
  /**
   * When the last first-language or fluent speaker died, from the Wikipedia article. `year` when it
   * gives one, `about` for a rough period. Absent when it gives neither.
   */
  lastSpeaker?: { year?: number; about?: string; name?: string };
  /** Article the text was compared with; not every claim is confirmed by it. */
  wikipedia?: string;
  region: Region;
  country: string;
  coordinates: [number, number];
  family: string;
  characteristics: string[];
  summary: string;
  reasonsForDecline: ReasonForDecline[];
  revitalizationEfforts?: string;
}

export interface EgidsConfig {
  level: EgidsLevel;
  label: EgidsLabel;
  color: string;
  hex: string;
  description: string;
  rank: number;
}

export const EGIDS_CONFIG: Record<EgidsLevel, EgidsConfig> = {
  '6b': {
    level: '6b',
    label: 'Threatened',
    color: 'yellow',
    hex: '#EAB308',
    description:
      'The language is used by all generations, but some child users are shifting to another language.',
    rank: 1,
  },
  '7': {
    level: '7',
    label: 'Shifting',
    color: 'orange',
    hex: '#F97316',
    description:
      'The child-bearing generation can use the language, but children are not being taught it as a first language.',
    rank: 2,
  },
  '8a': {
    level: '8a',
    label: 'Moribund',
    color: 'red',
    hex: '#EF4444',
    description:
      'Only the grandparent generation speaks the language fluently; parents may have partial understanding.',
    rank: 3,
  },
  '8b': {
    level: '8b',
    label: 'Nearly Extinct',
    color: 'darkred',
    hex: '#B91C1C',
    description:
      'Only a few elderly speakers remain, typically of the grandparent generation or older.',
    rank: 4,
  },
  '9': {
    level: '9',
    label: 'Dormant',
    color: 'purple',
    hex: '#A855F7',
    description:
      'The ethnic community retains a distinct identity, but no fluent speakers remain; revival efforts may use archival records.',
    rank: 5,
  },
  '10': {
    level: '10',
    label: 'Extinct',
    color: 'gray',
    hex: '#6B7280',
    description:
      'No speakers remain and the language is no longer tied to a living ethnic community.',
    rank: 6,
  },
};

export const EGIDS_ORDER: EgidsLevel[] = ['6b', '7', '8a', '8b', '9', '10'];

export const REGIONS: Region[] = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

export interface RegionJump {
  label: string;
  coordinates: [number, number];
  zoom: number;
}

export const REGION_JUMPS: RegionJump[] = [
  { label: 'Pacific Northwest', coordinates: [55, -127], zoom: 4 },
  { label: 'Amazon Basin', coordinates: [-4, -62], zoom: 4 },
  { label: 'Sub-Saharan Africa', coordinates: [3, 22], zoom: 4 },
  { label: 'Caucasus', coordinates: [42.5, 44], zoom: 6 },
  { label: 'Southeast Asia', coordinates: [2, 115], zoom: 4 },
  { label: 'Northern Australia', coordinates: [-19, 134], zoom: 4 },
  { label: 'Arctic & Subarctic', coordinates: [68, -90], zoom: 3 },
  { label: 'World View', coordinates: [25, 10], zoom: 2 },
];
