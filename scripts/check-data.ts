// Fails when the atlas data contradicts itself or the Glottolog reference. It cannot tell
// whether a claim is true: that still needs a person and the sources.
import { readFileSync } from 'node:fs';
import { LANGUAGES } from '../src/data/languages.ts';
import { EGIDS_CONFIG, type EgidsLevel } from '../src/data/types.ts';
import { FACTS } from '../src/data/facts.ts';
import { GLOSSARY } from '../src/data/glossary.ts';
import { languageSlug } from '../src/lib/routes.ts';

interface Reference {
  codes: Record<string, { name: string; family: string | null; isolate: boolean; aes: number | null }>;
}
const glottolog: Reference = JSON.parse(readFileSync(new URL('./glottolog.json', import.meta.url), 'utf8'));

const ISOLATE = 'Language Isolate';

// Entries that knowingly differ from Glottolog's family.
const FAMILY_EXCEPTIONS: Record<string, string> = {
  'nuu-chah-nulth-8a': ISOLATE, // Haida: Glottolog counts it as a small family of its own.
};

// Glottolog's endangerment status (1 to 6) as EGIDS levels.
const LEVELS_FOR_AES: Record<number, EgidsLevel[]> = {
  2: ['6b'],
  3: ['7'],
  4: ['8a'],
  5: ['8b'],
  6: ['9', '10'],
};

const problems: string[] = [];
const seen = new Set<string>();

for (const l of LANGUAGES) {
  const problem = (text: string) => problems.push(`${l.name} (${l.id}): ${text}`);

  for (const key of [`id ${l.id}`, `page address ${languageSlug(l)}`]) {
    if (seen.has(key)) problem(`shares its ${key} with another entry`);
    seen.add(key);
  }

  if (EGIDS_CONFIG[l.egidsLevel].label !== l.egidsLabel) {
    problem(`level ${l.egidsLevel} is not labelled "${l.egidsLabel}"`);
  }
  if (l.short && l.summary) problem('is a short entry with a summary');
  if (!l.short && !l.summary) problem('has no summary');
  if (l.speakerCount !== null && !l.speakerSource) problem('has a speaker figure without a source');
  const last = l.lastSpeaker;
  if (last) {
    if (l.speakerCount !== 0) problem('has a last speaker but not zero speakers');
    if ((last.year === undefined) === (last.about === undefined)) problem('lastSpeaker needs a year or a period, not both');
    if (last.year !== undefined && last.year > new Date().getFullYear()) problem(`last speaker year ${last.year} is in the future`);
    if (!l.wikipedia) problem('has a last speaker without a source article');
    const stated = l.speakerSource?.match(/died (?:in )?(\d{4})\b(?!s)/)?.[1];
    if (stated && Number(stated) !== last.year) problem(`speaker source says ${stated}, lastSpeaker says ${last.year ?? last.about}`);
  }
  if ((l.family === ISOLATE) !== l.characteristics.includes(ISOLATE)) {
    problem(`family "${l.family}" and the "${ISOLATE}" characteristic disagree`);
  }
  for (const trait of l.characteristics) {
    if (!GLOSSARY.some((t) => t.traits?.includes(trait))) problem(`"${trait}" has no glossary entry`);
  }

  const reference = glottolog.codes[l.glottocode];
  if (!reference) {
    problem(`glottocode ${l.glottocode} is not in scripts/glottolog.json`);
    continue;
  }
  const family = l.family.split(',')[0];
  const expected = FAMILY_EXCEPTIONS[l.id] ?? (reference.isolate ? ISOLATE : reference.family);
  if (family !== expected) problem(`family is "${family}", Glottolog gives "${expected}"`);

  // Other level sources are named in levelSource and may rightly differ.
  if (l.levelSource.startsWith('Glottolog') && !LEVELS_FOR_AES[reference.aes ?? 0]?.includes(l.egidsLevel)) {
    problem(`level ${l.egidsLevel} does not match Glottolog's status ${reference.aes}`);
  }
}

for (const fact of FACTS) {
  const language = LANGUAGES.find((l) => l.id === fact.languageId);
  if (!language) problems.push(`Fact: no language has the id ${fact.languageId}`);
  else if (fact.trait && !language.characteristics.includes(fact.trait)) {
    problems.push(`Fact about ${language.name}: it does not have "${fact.trait}"`);
  }
}

for (const term of GLOSSARY) {
  const example = term.example?.languageId;
  if (example && !LANGUAGES.some((l) => l.id === example)) problems.push(`Glossary "${term.term}": no language has the id ${example}`);
  for (const trait of term.traits ?? []) {
    if (!LANGUAGES.some((l) => l.characteristics.includes(trait))) {
      problems.push(`Glossary "${term.term}": no language has "${trait}"`);
    }
  }
}

if (problems.length) {
  console.error(`${problems.length} problem(s) in the data:\n- ${problems.join('\n- ')}`);
  process.exitCode = 1;
} else {
  console.log(`Data check passed: ${LANGUAGES.length} languages, ${FACTS.length} facts, ${GLOSSARY.length} glossary terms.`);
}
