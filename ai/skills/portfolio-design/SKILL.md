---
name: portfolio-design
description: Build or change any page, section, graphic or slide for Jeremiah Caballero's portfolio so it follows the design system (professional and cool, bold and sparse). Use before touching site/ styles or layout, or making social graphics and slides.
---

# Portfolio design

Read these first, in order:

1. `ai/rules/design-system-rules.md`: the full rules (tokens, type, spacing, components, voice, accessibility). Section 7b is the visual direction.
2. `ai/references/direction.md`: the current layout direction (bold and sparse) and what was taken out.
3. `ai/tokens/tokens.css` / `tokens.json`: the token values as built.

## Rules that matter most

- **Professional wins over cool.** A client must understand the offer in the first screen.
- **Bold and sparse.** Short oversized Newsreader Medium headline, one primary button, one big intro video still at the top. Lots of space.
- **Only token colours.** Paper and ink cover about 80% of a screen; forest green accent under 5%; one green panel per page (the direct-client offer).
- **Two families:** Newsreader (headlines, emphasis) and Inter (body, UI, never above 18px).
- **Flat:** no shadows, glows, gradients, glass or 3D. Radius is 4px on media and fields, pill on buttons.
- **Keep it quiet:** few hairlines, few numerals, no circle arrow buttons, no icon cards.
- **Placeholders** stay in `[square brackets]` in `site/content/site.ts` and are hidden on the page (`site/lib/placeholder.ts`). Never invent proof, quotes or numbers.
- **Copy:** first person, outcome first, sentence case headlines ending in a full stop, no filler words (list in rules section 1).

## Workflow

1. Change copy in `site/content/site.ts`, styles in `site/app/globals.css`, layout in `site/app/page.tsx`.
2. If you change a token, change `ai/tokens/tokens.css` too and run `npm run check:tokens` from the repo root.
3. Run `npm run build` from the repo root.
4. Screenshot at 1440, 1280 and 390 wide (deviceScaleFactor 2) and check against the rules' checklist (section 10). Save approved screens to `mockups/screens/`.
