# Jeremiah Caballero · portfolio

| Folder | What |
| --- | --- |
| [`ai/`](ai/) | Design harness: shared rules, one design system per site or industry, and the build skill |
| [`mockups/`](mockups/) | One folder per build, each plain HTML, CSS and JS, e.g. `mockups/coffee-shop-2026-12-29/` |
| [`site/`](site/) | The website: Next.js app built with DRY, KISS and atomic design, ready for Vercel ([details](site/README.md)) |

## Run it

```bash
npm run setup         # installs site/ dependencies
npm run dev           # http://localhost:3000
npm run build         # production build of site/
npm run tokens        # regenerate site/app/tokens.css and site/lib/tokens.ts from ai/design-systems/portfolio-v2/tokens.json
```

Or work inside `site/` directly with `npm install`, `npm run dev`, `npm run build`.

## Vercel

The app now lives in `site/`. In Vercel → Project → Settings → Build and Deployment, set **Root Directory** to `site`. The Next.js preset needs no other change. Keep "Include files outside the Root Directory" on (Vercel's default) so the build can read `ai/design-systems/portfolio-v2/tokens.json`; if it is off, the build uses the committed `site/app/tokens.css` and `site/lib/tokens.ts`. This hasn't been changed in Vercel, and nothing is deployed.
