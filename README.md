# Jeremiah Caballero · portfolio

| Folder | What |
| --- | --- |
| [`ai/`](ai/) | Design harness: the skill, design system rules, references and tokens used to build the site |
| [`mockups/`](mockups/) | Mock-ups and approved screenshots |
| [`site/`](site/) | The website: Next.js app, ready for Vercel ([details](site/README.md)) |

## Run it

```bash
npm run setup         # installs site/ dependencies
npm run dev           # http://localhost:3000
npm run build         # production build of site/
npm run check:tokens  # ai/ tokens match site/app/globals.css
```

Or work inside `site/` directly with `npm install`, `npm run dev`, `npm run build`.

## Vercel

The app now lives in `site/`. In Vercel → Project → Settings → Build and Deployment, set **Root Directory** to `site`. The Next.js preset needs no other change. This hasn't been changed in Vercel, and nothing is deployed.
