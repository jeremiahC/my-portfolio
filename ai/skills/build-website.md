---
name: build-website
description: Build or change a website or page for any business using this repo's design harness. Picks (or creates) a design system in ai/design-systems/, follows the shared rules in ai/rules/, and saves each build as a plain HTML, CSS and JS mock-up in mockups/<site>-<date>/.
---

# Build a website

## 1. Pick the design system
- Open `ai/design-systems/README.md`. Use the system for the business's industry (`portfolio-v2` for Jeremiah's own site).
- If none fits, copy `ai/design-systems/_template/` to `ai/design-systems/<industry>/` (named after the industry, e.g. `coffee` or `construction`, never the client) and fill in `tokens.json`, `components.md`, `notes.md` and `references/` from the client's brief and references. Every token gets a value; check contrast pairings and list them in `notes.md`. Then add the industry to `ai/design-systems/README.md`.

## 2. Read, in this order
1. `ai/rules/design-rules.md` and `ai/rules/coding-rules.md`: rules every build follows.
2. `ai/design-systems/<name>/notes.md`, `components.md`, `tokens.json`.
3. `ai/design-systems/<name>/references/` for background.

The client's request wins, then the shared rules, then the design system (design-rules.md section 1).

## 3. Build
- **Mock-up (every build):** plain `index.html`, `styles.css` and, only if needed, `script.js` in `mockups/<site>-<YYYY-MM-DD>/`. No framework, no build step; it opens from the file system. Put the design system's tokens as CSS variables at the top of `styles.css`. Keep it basic: DRY, KISS and atomic design don't apply to mock-ups.
- **The app (portfolio only, when asked to change the site):** change `site/`, following DRY, KISS and atomic design (`ai/rules/coding-rules.md`): copy in `site/content/site.ts`; atoms, molecules, organisms and templates in `site/components/`; the page in `site/app/page.tsx`; styles in `site/app/globals.css`. Tokens come from `ai/design-systems/portfolio-v2/tokens.json`; after editing it run `npm run tokens` (it also runs before `dev` and `build`).
- Mark unfinished content in `[brackets]` and hide it on the page. Never invent proof.

## 4. Check and save
- App changes: run `npm run build` from the repo root.
- Open the mock-up (and the app, if changed) at 1440, 1280 and 390 wide; check for overflow and console errors. Screenshots are for review in chat only: mock-ups are strictly HTML, so don't store images in `mockups/`.
- Write `mockups/<name>-<YYYY-MM-DD>/README.md`: what was built, the design system used, what changed, and the ticked `ai/rules/checklist.md`.
