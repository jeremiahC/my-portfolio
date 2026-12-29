# Inventory app: notes

**Who:** Nib & Nettle, a **fictional** stationery shop. Used as a demo of the Custom Business App service. The owner should be able to see what to reorder and create the order.
**Guiding line:** orderly, calm, exact.
**Direction:** a stock book on screen: rows, plain labels, one ink-blue action (2026-12-29, draft until the plan PR is merged).
**Source of truth:** `ai/plans/inventory-app.md`.

## Colour use
- White (`paper`) for work areas, cool grey (`paper-2`) for the side menu and table headings.
- Ink blue (`accent`) goes on the one main button, the current menu item's marker, links and focus rings. Under 5% of a screen.
- Status colours are signals, not accents: only in the status label, and always with the word In stock, Low or Out.

## Checked contrast pairings (WCAG AA)
| Text on background | Contrast | Allowed for |
| --- | --- | --- |
| ink on paper | 16.74:1 | All text |
| ink on paper-2 | 15.22:1 | All text |
| ink-2 on paper | 6.83:1 | Secondary text |
| ink-2 on paper-2 | 6.21:1 | Secondary text |
| label-on-accent on accent | 8.18:1 | Main button label |
| accent on paper | 8.18:1 | Links, focus ring |
| accent on paper-2 | 7.44:1 | Links, focus ring |
| status-ok on status-ok-ground | 6.32:1 | In stock label |
| status-low on status-low-ground | 6.56:1 | Low label |
| status-out on status-out-ground | 6.41:1 | Out label |
| error on paper | 7.52:1 | Form errors |
| muted-on-ink on ink | 9.93:1 | Demo bar |
| faint-on-ink on ink | 6.14:1 | Small notes on dark |
| accent-on-ink on ink | 9.05:1 | Links and focus ring on dark |
| field-border on paper | 3.86:1 | Field outlines (needs 3:1), not text |

`rule`, `sand` and `line-on-ink` are for decoration only.

## Imagery and video
- None. Simple menu icons, always beside a text label.

## Voice
- The fact first, then what to do. Numbers as figures. "On hand", "on order", "reorder at": the same words on every screen.
- Avoid: SKU (say "code"), PAR level, stockout, insights, and the filler list in `design-rules.md`.

## Rules this system overrides
- Default content width: 1240px, because tables need the room.
- "One accent colour" stays true; the three status pairs are functional and listed as their own tokens.
- "A contact section at the end" is for websites. Here the way out is the demo bar, which is on every screen.
- Eyebrow: not used, so the eyebrow tokens match small text.
