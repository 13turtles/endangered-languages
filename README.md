# Endangered Tongues

*A private, non-commercial hobby project, put together on a best-effort basis. Spotted a mistake or see
something differently? [Open an issue](https://github.com/13turtles/endangered-languages/issues).*

**Last words? Not while we're still talking.**
[Visit the atlas](https://13turtles.github.io/endangered-languages/)

A map of threatened, dormant and extinct languages: where they are spoken, why they are
fading and who is bringing them back. Inspired by Sophia Smith Galer's book
*How to Kill a Language* (not affiliated with the author or publisher).

## What's inside

- **Map**: every language at its own spot, coloured by
  [EGIDS](https://en.wikipedia.org/wiki/Expanded_Graded_Intergenerational_Disruption_Scale) level
- **Grid**: one card per language, with details, causes of decline and revival efforts
- **Analytics**: levels, speakers, families, regions, causes and a timeline of last speakers; select a bar to see those languages in the grid
- **Did you know?**: titbits from the entries (`src/data/facts.ts`)
- **Glossary**: linguistic terms in plain words, linked to the grid's filters (`src/data/glossary.ts`)
- **Filters**: level, region, speakers, language family, characteristic and cause of decline, kept in the URL
- **Language pages**: each language has its own page (`language/manx/`) with related languages; characteristics lead to the glossary, causes to the grid
- Search and filters, light and dark themes

## Tech

React 19, TypeScript, Vite 8, Tailwind CSS 4 and Leaflet. Fully static, no backend.
`map/`, `grid/`, `analytics/`, `did-you-know/` and `glossary/` are real pages, generated from `index.html` at build time
(titles and descriptions are in `src/lib/routes.ts`), as is one page per language under `language/` and a `404.html`.
Needs a recent browser (Safari 16.4+, Chrome 111+, Firefox 128+).

## Develop

Requires Node 22.13 or newer.

```bash
npm install
```

```bash
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`, `npm run typecheck`.

## Data checks

`npm run check:data` runs on every pull request and before each deploy. It fails if entries
contradict each other (ids, levels and labels, isolate tags, speaker sources, last-speaker dates, facts, glossary) or
differ from the Glottolog families and levels saved in `scripts/glottolog.json`. It cannot tell
whether a claim is true.

When Glottolog publishes a release, or when you add a language with a new code, download
[glottolog-cldf](https://github.com/glottolog/glottolog-cldf) and run
`npm run update:glottolog -- <path to its cldf folder> <version>`.
Once a year, also check speaker figures, summaries and source links by hand, then update
`LAST_CHECKED` in `src/data/types.ts`.

Pull requests run lint, type-check and build (`.github/workflows/ci.yml`). Dependabot checks
for updates (`.github/dependabot.yml`).

## Data

**Coverage: a selection, not a complete list.** Glottolog 5.4 rates about 5,000 languages from threatened
to extinct. The aim is to cover 30% of each world area and endangerment level. There are two kinds of entry:

- **Full entries** are written by hand, in [`src/data/languages.ts`](src/data/languages.ts).
- **Short entries** are generated into `src/data/short-languages.ts` (do not edit it) where Glottolog and
  ELCat give the same level. They hold name, level, family, country and map position, plus ELCat's
  preferred speaker figure where it is a plain number or range and does not contradict the level. Where too few
  languages pass that rule, the 30% aim is not reached. Short entries already published are kept as long as they
  qualify, so new full entries do not push them out.

To regenerate, pass the folders of the two CLDF downloads, then update the Glottolog reference:

```bash
npm run generate:short -- <glottolog cldf> <elcat cldf>
```

```bash
npm run update:glottolog -- <glottolog cldf> 5.4
```

The order in which languages are picked comes from `scripts/wikipedia-editions.json` (Wikidata, CC0).

**Aim: only show what can be verified.** Every statement should be traceable to a published source;
what cannot be should be removed or shown as unknown.

**The data is not there yet: it is partly unverified.** Each entry lists its sources, what has not been
checked and the date of the last check (`LAST_CHECKED` in `src/data/types.ts`). Full entries live in
[`src/data/languages.ts`](src/data/languages.ts) (see `src/data/types.ts` for the schema).
Speaker counts, levels, coordinates and descriptions may be wrong. Most language codes
were corrected against Glottolog 5.4 (Hammarström, Forkel, Haspelmath & Bank, 2026,
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Every speaker figure has a `speakerSource`;
where no usable figure was found it is `null` and shown as unknown. Those marked "ELCat" come from the
[Catalogue of Endangered Languages, CLDF v2024](https://zenodo.org/records/10794044) (CC BY 4.0);
a published range is stored as its midpoint. Characteristic tags are shown only where Glottolog,
[WALS](https://wals.info), [Grambank](https://grambank.clld.org), [PHOIBLE](https://phoible.org)
(all CC BY 4.0) or the entry's Wikipedia article supports them.

Summaries, causes of decline, revitalization notes and some speaker figures were checked against
the Wikipedia article in each entry's `wikipedia` field; what it did not support was cut or
rewritten from it ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), by Wikipedia
contributors). A missing cause or revitalization note means none was confirmed, not that none
exists. Endangerment levels follow Glottolog 5.4's endangerment status mapped onto EGIDS
(threatened 6b, shifting 7, moribund 8a, nearly extinct 8b, extinct 9 or 10), with exceptions named
in each entry's `levelSource`. Names, families, countries and coordinates have not all been checked. For
authoritative data see [Glottolog](https://glottolog.org), [Ethnologue](https://www.ethnologue.com)
and the [UNESCO Atlas of the World's Languages in Danger](https://www.unesco.org/languages-atlas/).

## Deploy (GitHub Pages)

1. Push to `main`.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The workflow in `.github/workflows/deploy.yml` lints, type-checks, builds and publishes
`dist/`. Asset paths are relative, so the site works at
[13turtles.github.io/endangered-languages](https://13turtles.github.io/endangered-languages/)
or on a custom domain without configuration.

## Credits

- Map tiles © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, served by the OSM tile servers under their [tile usage policy](https://operations.osmfoundation.org/policies/tiles/) (fine for a small site; switch to a keyed provider such as MapTiler or Stadia Maps if traffic grows)
- Icons by [Lucide](https://lucide.dev)

## License

[MIT](LICENSE) for the code. Data taken from Glottolog and ELCat remains under CC BY 4.0; entry text adapted from Wikipedia is under CC BY-SA 4.0.
