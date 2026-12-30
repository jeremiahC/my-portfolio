# Coffee industry: notes

**Who:** cafés, coffee shops and small roasters whose visitors should come in, book or order. First used by the **fictional** Quoll Street Café demo (`ai/plans/cafe-website.md`).
**Guiding line:** warm, slow morning light.
**Direction:** photo-led cream and espresso with a high-contrast serif (2026-12-30, from references Jeremiah picked; approved with the café plan).
**Source of truth:** `references/README.md` for the look; each site's plan for its content.

## What changes per business
- **Keep:** colours, type, spacing, corners, component rules.
- **Change:** logo, photos, copy, which sections are used. A client's own brand colour can replace `accent` if it passes the contrast checks below.

## Colour use
- Cream (`paper`) is the main ground, with deeper cream (`paper-2`) for the menu or booking section.
- Espresso (`ink`) is for text, one story band and the footer. Two dark areas per page at most, never touching.
- Copper (`accent`) goes on the last words of the hero headline and selected details, under 5% of a screen. On dark use `accent-on-ink`; plain copper on espresso fails (2.42:1).
- Green comes from plants in the photos, not from the interface. `open` is for the "Open" status text only, always with the word.

## Checked contrast pairings (WCAG AA)
| Text on background | Contrast | Allowed for |
| --- | --- | --- |
| ink on paper | 15.41:1 | All text |
| ink on paper-2 | 13.63:1 | All text |
| ink-2 on paper | 6.29:1 | Secondary text |
| ink-2 on paper-2 | 5.56:1 | Secondary text |
| label-on-accent on accent | 6.36:1 | Main button label |
| accent on paper | 6.36:1 | Hero word, links |
| accent on paper-2 | 5.62:1 | Links |
| paper on ink | 15.41:1 | All text on dark bands |
| accent-on-ink on ink | 7.45:1 | Accents and focus ring on dark |
| muted-on-ink on ink | 9.61:1 | Secondary text on dark |
| faint-on-ink on ink | 5.53:1 | Small notes on dark |
| open on paper | 6.79:1 | Open status |
| open on paper-2 | 6.01:1 | Open status |
| error on paper | 6.56:1 | Form errors |
| field-border on paper | 3.80:1 | Field outlines (needs 3:1), not text |

`rule`, `sand` and `line-on-ink` are for decoration only.

## Imagery and video
- Photos do most of the work: low window light, soft leaf shadows, dark timber, speckled stoneware, a real plant or two.
- Dish photos in a set share the same angle, table and light.
- Real photos for real clients. Generated stand-ins only for demos or mockups, labelled, with no people or hands.

## Voice
- Warm and specific. Name the dish, the day, the time.
- Avoid: crafted, artisan, curated, passion, moments, elevated, and the filler list in `design-rules.md`.

## Rules this system overrides
- Default radius: 12px on photos and 8px on fields, to match the softer look of the references.
- Eyebrow: 13px spaced capitals, below the usual 15px, for short labels only. Never for anything a visitor needs to read to act.
- Fades: allowed only from a page colour into a photo, so text on it stays readable. No decorative gradients.
- Changed 2026-12-30, after Jeremiah said the first mockup wasn't close enough to his references: full-width hero photo, text on photo cards, three-panel story band, facts row.
