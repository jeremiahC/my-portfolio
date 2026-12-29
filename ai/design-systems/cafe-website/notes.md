# Café website: notes

**Who:** Quoll Street Café, a **fictional** neighbourhood café used as a demo of the Custom Website service. Visitors should book a table.
**Guiding line:** warm, quick, unfussy.
**Direction:** big plain type, a printed-style menu, quoll spots as the only decoration (2026-12-29, draft until the plan PR is merged).
**Source of truth:** `ai/plans/cafe-website.md`.

## Colour use
- Milk (`paper`) is the main ground. Pale sage (`paper-2`) marks the menu. Roast (`ink`) is for the booking band and footer.
- Yolk (`accent`) goes on the main button and the logo spots only, under 5% of a screen. Never as text or a focus ring on a light ground (1.69:1 fails).
- `open` green is for the "Open" status text only, always with the word.

## Checked contrast pairings (WCAG AA)
| Text on background | Contrast | Allowed for |
| --- | --- | --- |
| ink on paper | 15.51:1 | All text |
| ink on paper-2 | 13.55:1 | All text |
| ink-2 on paper | 6.37:1 | Secondary text |
| ink-2 on paper-2 | 5.57:1 | Secondary text |
| label-on-accent on accent | 9.18:1 | Main button label |
| paper on ink | 15.51:1 | All text on dark bands |
| accent-on-ink on ink | 9.18:1 | Logo spots, focus ring on dark |
| muted-on-ink on ink | 9.62:1 | Secondary text on dark |
| faint-on-ink on ink | 5.60:1 | Small notes on dark |
| open on paper | 6.01:1 | Open status |
| error on paper | 6.53:1 | Form errors on light grounds only |
| field-border on paper | 3.94:1 | Field outlines (needs 3:1), not text |

`rule`, `sand` and `line-on-ink` are for decoration only. The booking form sits on a `paper` panel inside the dark band, so field and error colours keep these pairings.

## Imagery and video
- Food and the room in window light, dark timber, pale sage ceramics. One photo per section at most.
- Generated stand-ins are allowed because the café is fictional. No people or hands, no stock photos, no video.

## Voice
- "We", present tense, short. Name the dish, the day, the time.
- Avoid: artisan, curated, passion, crafted with love, and the filler list in `design-rules.md`.

## Rules this system overrides
- Eyebrow: not used. Headings stand alone, so the eyebrow tokens match small text.
