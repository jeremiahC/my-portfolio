# Portfolio: notes

**Who:** Jeremiah Caballero, full-stack developer and former tech lead, building websites and business apps for small and growing businesses.
**Guiding line:** professional and cool. Professional wins when the two pull apart.
**Direction:** bold and sparse (Dec 18, 2026). See `references/direction.md`.
**Source of truth:** the private "Portfolio design system rules" doc; `references/design-system-rules.md` is a snapshot (rev 15).
**Built in:** `site/`, which generates its CSS variables from `tokens.json` (`npm run tokens`).

## Colour use
- About 80% of a screen is paper and ink; the forest green accent stays under 5%.
- One solid green panel per page (direct client offer). Only the closing section and footer are ink.
- `rule` is decoration only, never text or field borders. `muted-on-ink` and `faint-on-ink` only on ink.

## Checked contrast pairings (WCAG AA)
| Text on background | Contrast | Allowed for |
| --- | --- | --- |
| ink on paper | 16.5:1 | All text |
| ink-2 on paper | 5.2:1 | All text |
| ink-2 on sand | 4.3:1 | 18px and up, or 14px bold |
| accent on paper | 8.7:1 | Text, links, focus ring |
| error on paper | 6.2:1 | Error messages |
| paper on ink | 16.5:1 | All text |
| accent-on-ink on ink | 9.8:1 | Emphasis, focus ring |
| muted-on-ink on ink | 8.6:1 | All text |
| faint-on-ink on ink | 4.9:1 | Small print |

## Imagery and video
- His own photos, natural light, one warm grade matching the paper. Portrait 4:5; working shots 3:2.
- Real product screens at 16:10 on sand or in a thin device frame; blur client data.
- Intro video 60 to 90 seconds, 16:9, warm grade, captions on, poster frame showing his face.
- Icons: arrows (→ ↗) only; Lucide line icons at 1.5px if truly needed.

## Voice
- First person, to a business owner who wants a result, not a tech stack. Tech stack only in meta lines and case studies.
- Specific numbers ("9 years", "30 days of care"). No "exclusive", "elite" or hidden prices.

## Beyond the website
| Format | Canvas | Margins | Headline | Body |
| --- | --- | --- | --- | --- |
| Social post | 1080 × 1350 or 1080 × 1080 | 64px | Newsreader 72 to 96 | Inter 28 to 32 |
| Carousel | 1080 × 1350, numbered 01/05 | 64px | Newsreader 64 to 80 | Inter 28 |
| Slide | 1920 × 1080 | 120px | Newsreader 72 | Inter 28+ |
| Video thumbnail | 1280 × 720 | 48px | Newsreader 88, three to five words | None |
