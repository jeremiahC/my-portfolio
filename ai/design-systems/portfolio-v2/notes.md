# Portfolio v2: notes

**Who:** Jeremiah Caballero, building websites, prototypes and business apps for small businesses (AU, US and other English-speaking countries) and non-technical founders.
**Guiding line:** professional, strong first impression, sparse.
**Direction:** navy, white and one orange button (plan approved 2026-12-29). See `ai/plans/portfolio.md`.
**Source of truth:** the Claude Doc "Portfolio site plan".
**Status:** used by `mockups/portfolio-2026-12-29/`. `site/` still reads `ai/design-systems/portfolio/` until the deploy stage moves the app to this system.

## Colour use
- White ground everywhere except the navy hero, the navy closing band and the footer.
- Orange only on the main button ("Get a free estimate") and as small accents in line art and the roadmap marker. Never on text on white (3.56:1 fails AA).
- `text-2` for secondary text on white; `muted-on-navy` for secondary text on navy.

## Checked contrast pairings (WCAG AA)
| Text on background | Contrast | Allowed for |
| --- | --- | --- |
| navy on white | 16.5:1 | All text |
| text-2 on white | 7.6:1 | All text |
| white on navy | 16.5:1 | All text |
| muted-on-navy on navy | 9.3:1 | All text |
| orange-on-navy on navy | 7.3:1 | Accents, focus ring on navy |
| navy on orange | 4.6:1 | Main button label (white on orange is 3.56:1: not allowed) |
| error on white | 6.6:1 | Form errors |
| line on white | 1.2:1 | Decoration only |

## Imagery
- Line art: thin navy outlines, small orange accents, soft orange offset shadows, no fill, white ground, lots of space, 16:9. Prompts in the plan.
- His own photo in About only; no photo in the hero.

## Motion
- Calm: 400 to 600ms, `ease` token. Sections fade and rise once on scroll; cards lift 4px on hover (no shadow); button arrow nudges 4px.
- "How it works" is a roadmap: path draws on scroll, orange marker travels, milestones pop in, finish line shows the button.
- Everything visible and still under `prefers-reduced-motion`.

## Voice
- Results first, then how. Calm, reliable, full of ideas. Sell speed, not the tool (no "because AI"), no process names like "agile".
