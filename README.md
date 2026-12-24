# Endangered Tongues

*A private, non-commercial hobby project, put together on a best-effort basis. Spotted a mistake or see
something differently? [Open an issue](https://github.com/13turtles/endangered-languages/issues).*

**Last words? Not while we're still talking.**
[Visit the atlas](https://13turtles.github.io/endangered-languages/)

A map of 110 threatened, dormant and extinct languages: where they are spoken, why they are
fading and who is bringing them back. Inspired by Sophia Smith Galer's book
*How to Kill a Language* (not affiliated with the author or publisher).

## What's inside

- **Map**: every language at its own spot, coloured by
  [EGIDS](https://en.wikipedia.org/wiki/Expanded_Graded_Intergenerational_Disruption_Scale) level
- **Grid**: one card per language, with details, causes of decline and revival efforts
- **Analytics**: levels, regions and causes at a glance
- Search and filters, light and dark themes

## Tech

React 19, TypeScript, Vite 8, Tailwind CSS 4 and Leaflet. Fully static, no backend.
`map/`, `grid/` and `analytics/` are real pages, generated from `index.html` at build time
(titles and descriptions are in `src/lib/routes.ts`).
Needs a recent browser (Safari 16.4+, Chrome 111+, Firefox 128+).

## Develop

Requires Node 22.12 or newer.

```bash
npm install
```

```bash
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`, `npm run typecheck`.

Pull requests run lint, type-check and build (`.github/workflows/ci.yml`). Dependabot checks
for updates (`.github/dependabot.yml`).

## Data

**The data is unverified and under review.** Entries live in
[`src/data/languages.ts`](src/data/languages.ts) (see `src/data/types.ts` for the schema).
Speaker counts, EGIDS levels, coordinates and descriptions may be wrong. Most language codes
were corrected against Glottolog 5.4 (Hammarström, Forkel, Haspelmath & Bank, 2026,
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Speaker figures with a
`speakerSource` of "ELCat" come from the
[Catalogue of Endangered Languages, CLDF v2024](https://zenodo.org/records/10794044) (CC BY 4.0);
a published range is stored as its midpoint. Characteristic tags contradicted by
[WALS](https://wals.info), [Grambank](https://grambank.clld.org) or [PHOIBLE](https://phoible.org)
(all CC BY 4.0) were removed; the remaining tags are not all confirmed.

Entry text and some speaker figures were compared with the Wikipedia article in each entry's
`wikipedia` field and partly rewritten from it
([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), by Wikipedia contributors).
Only key passages were compared, so claims the article does not cover remain unchecked. For
authoritative data see [Glottolog](https://glottolog.org), [Ethnologue](https://www.ethnologue.com)
and the [UNESCO Atlas of the World's Languages in Danger](https://www.unesco.org/languages-atlas/).

## Deploy (GitHub Pages)

1. Push to `main`.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The workflow in `.github/workflows/deploy.yml` lints, type-checks, builds and publishes
`dist/`. Asset paths are relative, so the site works at `https://<user>.github.io/<repo>/`
or on a custom domain without configuration.

## Credits

- Map tiles © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, served by the OSM tile servers under their [tile usage policy](https://operations.osmfoundation.org/policies/tiles/) (fine for a small site; switch to a keyed provider such as MapTiler or Stadia Maps if traffic grows)
- Icons by [Lucide](https://lucide.dev)

## License

[MIT](LICENSE) for the code. Data taken from Glottolog and ELCat remains under CC BY 4.0; entry text adapted from Wikipedia is under CC BY-SA 4.0.
