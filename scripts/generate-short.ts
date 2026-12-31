// Writes src/data/short-languages.ts: entries without researched text, built only from
// Glottolog and ELCat (both CC BY 4.0). A language qualifies only when both rate it at the same
// level. Each macro-area and level is filled up to 30%, counting the hand-written entries first.
// Short entries already published stay as long as they qualify, so that their pages do not vanish.
//
//   npm run generate:short -- <Glottolog cldf folder> <ELCat cldf folder>
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CURATED_LANGUAGES } from '../src/data/languages.ts';
import { SHORT_LANGUAGES } from '../src/data/short-languages.ts';
import { slugify } from '../src/lib/slug.ts';
import { readCsv } from './csv.ts';

const [glottologDir, elcatDir] = process.argv.slice(2);
if (!glottologDir || !elcatDir) throw new Error('Usage: npm run generate:short -- <Glottolog cldf> <ELCat cldf>');

const TARGET = 0.3;
const EDITIONS: Record<string, number> = JSON.parse(
  readFileSync(new URL('./wikipedia-editions.json', import.meta.url), 'utf8'),
).editions;

// Left out by hand: what else is published about them contradicts the level.
const EXCLUDE: Record<string, string> = {
  taro1264: 'Seediq: nearly extinct, but about 20,000 speakers reported',
  hadz1240: 'Hadza: shifting, but most children learn it',
  nafu1238: 'Nafusi: moribund, but about 300,000 speakers reported',
  domp1238: 'Dompo: moribund, but reported extinct',
  okie1245: 'Okiek: moribund, but 79,000 speakers reported',
  egaa1242: 'Ega: moribund, but speaker numbers reported to be rising',
  yeyi1239: 'Yeyi: moribund, but 55,000 speakers reported',
};

// Not spoken languages, or not classified: left out of the count altogether.
const SKIP_FAMILIES = ['Unattested', 'Artificial', 'Unclassifiable', 'Bookkeeping', 'Mixed Language', 'Speech Register', 'Sign Language', 'Pidgin'];

// ELCat's endangerment terms as Glottolog statuses (2 threatened to 6 extinct).
const ELCAT_AES: Record<string, number[]> = {
  'at risk': [2],
  vulnerable: [2],
  threatened: [2, 3],
  endangered: [3],
  'severely endangered': [4],
  'critically endangered': [5],
  dormant: [6],
  awakening: [6],
};

const LEVELS = {
  2: ['6b', 'Threatened'],
  3: ['7', 'Shifting'],
  4: ['8a', 'Moribund'],
  5: ['8b', 'Nearly Extinct'],
  6: ['9', 'Dormant'],
} as const;

const EUROPE = new Set('AD AL AT BA BE BG BY CH CZ DE DK EE ES FI FR GB GG GR HR HU IE IM IS IT JE LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SJ SK SM UA VA XK AX FO GI'.split(' '));
const PACIFIC_ASIA = new Set(['BN', 'CN', 'ID', 'MY', 'PH', 'TL', 'TW']);

/** The site's five regions, from Glottolog's macro-area, country and longitude. */
function region(area: string, country: string, lon: number) {
  if (area === 'Africa') return 'Africa';
  if (area.endsWith('America')) return 'Americas';
  if (area.startsWith('Australia')) return 'Oceania';
  if (area === 'Papunesia') return PACIFIC_ASIA.has(country) && lon < 130 ? 'Asia' : 'Oceania';
  return EUROPE.has(country) || (country === 'RU' && lon > 0 && lon < 60) ? 'Europe' : 'Asia';
}

const countryName = new Intl.DisplayNames(['en-GB'], { type: 'region' });
function countries(codes: string[]) {
  const names = codes.map((c) => countryName.of(c) ?? c);
  if (names.length === 1) return names[0];
  if (names.length > 3) return `${names.slice(0, 3).join(', ')} and ${names.length - 3} more`;
  return `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
}

const glottolog = new Map(readCsv(join(glottologDir, 'languages.csv')).map((l) => [l.ID, l]));
const aes = new Map(
  readCsv(join(glottologDir, 'values.csv'))
    .filter((v) => v.Parameter_ID === 'aes')
    .map((v) => [v.Language_ID, Number(v.Value)]),
);

// ELCat can hold several records for one Glottolog code.
const elcatRecords = readCsv(join(elcatDir, 'languages.csv')).filter((r) => r.Glottocode);
const preferred = new Map(
  readCsv(join(elcatDir, 'values.csv'))
    .filter((v) => v.Parameter_ID === 'speakers' && v.preferred === 'yes')
    .map((v) => [v.Language_ID, JSON.parse(v.Value) as Record<string, string>]),
);
const elcat = new Map<string, { ratings: Set<string>; ids: string[]; bands: string[] }>();
for (const record of elcatRecords) {
  const entry = elcat.get(record.Glottocode) ?? { ratings: new Set(), ids: [], bands: [] };
  if (record.endangerment) entry.ratings.add(record.endangerment);
  entry.ids.push(record.ID);
  entry.bands.push(preferred.get(record.ID)?.['Speaker Number'] ?? '');
  elcat.set(record.Glottocode, entry);
}

/** Moribund or nearly extinct, yet ELCat's preferred figure is 10,000 speakers or more. */
const tooManySpeakers = (code: string, status: number) =>
  (status === 4 || status === 5) && elcat.get(code)!.bands.some((b) => Number(b.split('-')[0]) >= 10_000);

/**
 * ELCat's preferred figure, when it is a plain number or a range (stored as its midpoint).
 * "<10", "50?" and the like are not turned into numbers. With several records for one code a
 * figure may belong to only one variety, so none is used.
 */
function figure(code: string) {
  const { ids } = elcat.get(code)!;
  const value = ids.length === 1 ? preferred.get(ids[0]) : undefined;
  const text = value?.['Speaker Number Text']?.trim() ?? '';
  const match = text.match(/^(?:~|Approximately )? ?(\d[\d,]*)(?: ?- ?(\d[\d,]*))?$/);
  if (!match) return null;
  const [low, high] = [match[1], match[2]].map((n) => (n === undefined ? undefined : Number(n.replaceAll(',', ''))));
  const count = high === undefined ? low! : Math.round((low! + high) / 2);
  const year = value!['Date Of Info']?.match(/\b(19|20)\d\d\b/g)?.at(-1);
  const range = high === undefined ? '' : ', stored as the midpoint';
  return { count, source: `ELCat: ${text}${range} (${year ?? 'year not given'})` };
}

/** Whether a speaker figure is hard to believe at this level. */
function contradicts(status: number, count: number) {
  if (status === 6) return count > 0;
  if (status === 5) return count === 0 || count >= 1000;
  if (status === 4) return count === 0 || count >= 10_000;
  return count < 10;
}

const written = new Set(CURATED_LANGUAGES.map((l) => l.glottocode));
const published = new Set(SHORT_LANGUAGES.map((l) => l.glottocode));
const cells = new Map<string, { area: string; status: number; codes: string[] }>();
for (const [code, l] of glottolog) {
  const status = aes.get(code) ?? 0;
  if (l.Level !== 'language' || status < 2 || status > 6) continue;
  if (SKIP_FAMILIES.includes(glottolog.get(l.Family_ID)?.Name ?? '')) continue;
  const key = `${l.Macroarea}|${status}`;
  const cell = cells.get(key) ?? { area: l.Macroarea, status, codes: [] };
  cell.codes.push(code);
  cells.set(key, cell);
}

const picked: { code: string; status: number; area: string }[] = [];
const short = new Map<string, number>();
for (const { area, status, codes } of cells.values()) {
  const needed = Math.max(0, Math.ceil(codes.length * TARGET) - codes.filter((c) => written.has(c)).length);
  const agreed = codes
    .filter((c) => {
      const l = glottolog.get(c)!;
      return (
        !written.has(c) && !EXCLUDE[c] && l.Latitude && l.Countries &&
        [...(elcat.get(c)?.ratings ?? [])].some((r) => ELCAT_AES[r]?.includes(status)) &&
        !tooManySpeakers(c, status)
      );
    })
    .sort(
      (a, b) =>
        Number(published.has(b)) - Number(published.has(a)) ||
        (EDITIONS[b] ?? 0) - (EDITIONS[a] ?? 0) ||
        a.localeCompare(b),
    );
  const kept = agreed.filter((c) => published.has(c)).length;
  picked.push(...agreed.slice(0, Math.max(needed, kept)).map((code) => ({ code, status, area })));
  if (needed > agreed.length) short.set(area, (short.get(area) ?? 0) + needed - agreed.length);
}

const withheld: string[][] = [];
const taken = new Set(CURATED_LANGUAGES.map((l) => slugify(l.name)));
const rows = picked
  .sort((a, b) => glottolog.get(a.code)!.Name.localeCompare(glottolog.get(b.code)!.Name, 'en') || a.code.localeCompare(b.code))
  .map(({ code, status, area }) => {
    const l = glottolog.get(code)!;
    const name = l.Name;
    let slug = slugify(name);
    if (!slug || taken.has(slug)) slug = `${slug}-${code}`.replace(/^-/, '');
    taken.add(slug);
    const codes = l.Countries.split(';');
    const lat = Number(Number(l.Latitude).toFixed(2));
    const lon = Number(Number(l.Longitude).toFixed(2));
    const family = l.Is_Isolate === 'true' ? '' : glottolog.get(l.Family_ID)!.Name;
    const [level, label] = LEVELS[status as keyof typeof LEVELS];
    let speakers = figure(code);
    if (speakers && contradicts(status, speakers.count)) {
      withheld.push([code, name, level, speakers.source]);
      speakers = null;
    }
    return [
      code, name, slug, level, label, region(area, codes[0], lon), countries(codes), lat, lon, family,
      speakers?.count ?? null, speakers?.source ?? '',
    ];
  });

const shortfall = [...short.values()].reduce((sum, n) => sum + n, 0);

writeFileSync(
  new URL('../src/data/short-languages.ts', import.meta.url),
  `// Generated by scripts/generate-short.ts from Glottolog and ELCat (CC BY 4.0). Do not edit.
import type { EgidsLabel, EgidsLevel, LanguageData, Region } from './types';

/** Languages missing from the 30% aim because too few have two agreeing sources. */
export const SHORTFALL: number = ${shortfall};

// code, name, slug, level, label, region, country, latitude, longitude, family ('' for an isolate),
// speakers, speaker source
type Row = [string, string, string, EgidsLevel, EgidsLabel, Region, string, number, number, string, number | null, string];

const ROWS: Row[] = [
${rows.map((r) => `  ${JSON.stringify(r)},`).join('\n')}
];

export const SHORT_LANGUAGES: LanguageData[] = ROWS.map(
  ([code, name, slug, egidsLevel, egidsLabel, region, country, lat, lon, family, speakers, source]) => ({
    id: code,
    short: true,
    name,
    slug,
    autonym: '',
    glottocode: code,
    egidsLevel,
    egidsLabel,
    levelSource: 'Glottolog 5.4 endangerment status, matching ELCat',
    speakerCount: speakers,
    ...(source && { speakerSource: source }),
    region,
    country,
    coordinates: [lat, lon],
    family: family || 'Language Isolate',
    characteristics: family ? [] : ['Language Isolate'],
    summary: '',
    reasonsForDecline: [],
  }),
);
`,
);
console.log(`Wrote ${rows.length} short entries. Below target:`, Object.fromEntries(short));
const figures = rows.filter((r) => r[10] !== null).length;
console.log(`${figures} with a speaker figure. ${withheld.length} withheld as contradicting the level:`);
for (const row of withheld) console.log(row.map((cell) => `"${cell}"`).join(','));
