// Rewrites scripts/glottolog.json from a download of Glottolog's CLDF data (CC BY 4.0,
// https://github.com/glottolog/glottolog-cldf), for the codes used in the atlas.
//
//   npm run update:glottolog -- <folder with languages.csv and values.csv> <version>
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { LANGUAGES } from '../src/data/languages.ts';
import { readCsv } from './csv.ts';

const [folder, version] = process.argv.slice(2);
if (!folder || !version) throw new Error('Usage: npm run update:glottolog -- <cldf folder> <version>');

const languoids = new Map(readCsv(join(folder, 'languages.csv')).map((l) => [l.ID, l]));
const endangerment = new Map(
  readCsv(join(folder, 'values.csv'))
    .filter((v) => v.Parameter_ID === 'aes')
    .map((v) => [v.Language_ID, Number(v.Value)]),
);

const codes: Record<string, object> = {};
for (const code of [...new Set(LANGUAGES.map((l) => l.glottocode))].sort()) {
  const languoid = languoids.get(code);
  if (!languoid) {
    console.warn(`Not in Glottolog: ${code}`);
    continue;
  }
  codes[code] = {
    name: languoid.Name,
    family: languoids.get(languoid.Family_ID)?.Name ?? null,
    isolate: languoid.Is_Isolate === 'true',
    aes: endangerment.get(code) ?? null,
  };
}

const lines = Object.entries(codes).map(([code, entry]) => `    ${JSON.stringify(code)}: ${JSON.stringify(entry)}`);
writeFileSync(
  new URL('./glottolog.json', import.meta.url),
  `{
  "source": "Glottolog ${version}, https://glottolog.org, CC BY 4.0",
  "codes": {
${lines.join(',\n')}
  }
}
`,
);
console.log(`Wrote ${lines.length} codes.`);
