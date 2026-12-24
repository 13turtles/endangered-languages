# Endangered Tongues

*A private, non-commercial hobby project, put together on a best-effort basis. Spotted a mistake or see
something differently? [Open an issue](https://github.com/13turtles/endangered-languages/issues).*

An interactive atlas of endangered, dormant, and extinct languages, classified by
[EGIDS](https://en.wikipedia.org/wiki/Expanded_Graded_Intergenerational_Disruption_Scale)
level. Explore languages on a map, browse them as a list, or view aggregate analytics.

Built with React, TypeScript, Vite, Tailwind CSS and Leaflet. Fully static — no backend.

## Develop

Requires Node 22.12 or newer.

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`, `npm run typecheck`.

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
