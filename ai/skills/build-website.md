---
name: build-website
description: Build or change a website or page for any business using this repo's design harness. Picks (or creates) a design system in ai/design-systems/, follows the shared rules in ai/rules/, builds, and saves screenshots and notes to mockups/<design-system>-<date>/.
---

# Build a website

## 1. Pick the design system
- List `ai/design-systems/`. Use the one that matches the business (`portfolio` for Jeremiah's own site).
- If none fits, copy `ai/design-systems/_template/` to `ai/design-systems/<industry>/` (kebab-case, e.g. `coffee-shop`) and fill in `tokens.json`, `components.md`, `notes.md` and `references/` from the client's brief and references. Every token gets a value; check contrast pairings and list them in `notes.md`.

## 2. Read, in this order
1. `ai/rules/design-rules.md`: rules every build follows.
2. `ai/design-systems/<name>/notes.md`, `components.md`, `tokens.json`.
3. `ai/design-systems/<name>/references/` for background.

The client's request wins, then the shared rules, then the design system (design-rules.md section 1).

## 3. Build
- **Portfolio:** change `site/` (copy in `site/content/site.ts`, layout in `site/app/page.tsx`, styles in `site/app/globals.css`). Tokens come from `ai/design-systems/portfolio/tokens.json`; after editing it run `npm run tokens` (it also runs before `dev` and `build`).
- **Any other design system:** build a self-contained mock-up in `mockups/<name>-<YYYY-MM-DD>/site/` (plain `index.html` + CSS, with CSS variables generated from that system's `tokens.json`), unless the user asks for a separate app.
- Mark unfinished content in `[brackets]` and hide it on the page. Never invent proof.

## 4. Check and save
- Run the build (`npm run build` from the repo root for the portfolio).
- Screenshot at 1440, 1280 and 390 wide, first screen and full page (deviceScaleFactor 2), into `mockups/<name>-<YYYY-MM-DD>/`.
- Write `mockups/<name>-<YYYY-MM-DD>/README.md`: what was built, the design system used, what changed, and the ticked `ai/rules/checklist.md`.
