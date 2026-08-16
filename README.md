# DownloadHub

A mobile-first download portal for verified apps, games, software and tools —
built with React 19, Vite 6 and Tailwind CSS 4.

## Run locally

**Prerequisites:** Node.js 20+

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Script            | Description                                          |
| ----------------- | ---------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server on port 3000               |
| `npm run build`   | Production build into `dist/`                        |
| `npm run preview` | Serve the production build locally                   |
| `npm run lint`    | Type-check the project with `tsc --noEmit`           |
| `npm run sitemap` | Regenerate `public/sitemap.xml` from the catalogue   |

Regenerate the sitemap for your own domain:

```bash
npm run sitemap -- https://your-domain.example
```

## Routing

Navigation is reflected in the URL so pages can be refreshed, shared, indexed
and navigated with the browser back/forward buttons:

- `/` — catalogue
- `/?page=privacy`, `/?page=contact`, `/?page=dmca` — static pages
- `/?app=<slug>` — a download detail page (e.g. `/?app=vlc-media-player-pro`)

Unknown pages and slugs fall back to the catalogue.

## Project structure

```
src/
  App.tsx              App shell, routing, filtering and sorting
  data/downloads.ts    Download catalogue, categories and seed reviews
  components/          UI components
  hooks/               Shared behaviour (modal escape / scroll lock)
  types.ts             Shared TypeScript types
scripts/
  generate-sitemap.mjs Sitemap generator driven by the catalogue
```

## Ads

Ad placements are configured at runtime through the in-app **Adsterra Ads**
panel and persisted to `localStorage`. Leave *demo mode* on to preview the
layout with placeholder units, or turn it off and paste your real Adsterra
snippets to serve live ads.

## Deployment

`netlify.toml` is preconfigured (build `npm run build`, publish `dist`, SPA
redirect plus security headers), so the repository can be deployed to Netlify
as-is.
