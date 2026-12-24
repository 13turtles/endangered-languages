# Endangered Tongues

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

Language entries are hand-curated in [`src/data/languages.ts`](src/data/languages.ts)
(see `src/data/types.ts` for the schema). Speaker counts, EGIDS levels and coordinates
are approximate and meant for exploration, not as an authoritative source. For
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

[MIT](LICENSE)
