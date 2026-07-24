# CLAUDE.md

Personal developer portfolio site.

## Stack

- **Astro** — static output only (`output: 'static'` in `astro.config.mjs`). No SSR, no adapters, no API routes.
- **Tailwind CSS** for styling.
- Plain HTML/CSS/minimal JS — avoid pulling in a UI framework (React/Vue/Svelte) unless explicitly asked. Astro components (`.astro`) are the default.

## Build & dev

- `npm run dev` — local dev server
- `npm run build` — outputs static files to `dist/`
- `npm run preview` — preview the built `dist/` output
- Always verify `npm run build` succeeds before considering a change done — this is what gets deployed.

## Deployment

- Deployed by copying/rsyncing the built `dist/` directory to the Ubuntu VPS, served directly by **nginx**. No Docker, no containers, no Node process running in production.
- Domain: **crystalmind.academy**
- Since output is fully static, don't introduce anything requiring a Node runtime at request time (middleware, SSR endpoints, image optimization services, etc.).
- Nginx config lives outside this repo (system config) — if a change requires an nginx directive (redirects, headers, caching rules), call that out explicitly rather than assuming it's handled.

## Conventions

- Keep dependencies minimal — this is a static portfolio, not an app; prefer Astro/Tailwind built-ins over adding new packages.
- Content (projects, bio, etc.) should be easy to update — prefer Astro content collections or simple data files over hardcoding across multiple pages.
- Images: use Astro's built-in `<Image />`/asset handling where practical, but confirm output stays static (no on-demand image endpoints).
- Keep it simple: no unnecessary abstractions, no premature componentization for a small number of pages.
