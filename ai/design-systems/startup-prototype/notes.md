# Startup prototype: notes

**Who:** Pedalhand, a **fictional** startup that sends bike mechanics to riders. Used as a demo of the Idea to Prototype service. Testers should book a repair.
**Guiding line:** capable, quick, plain.
**Direction:** a phone-first app on white with one hi-vis accent (2026-12-29, draft until the plan PR is merged).
**Source of truth:** `ai/plans/startup-prototype.md`.

## Colour use
- White (`paper`) inside the app. Light grey-green (`paper-2`) behind the phone frame and for unselected areas.
- Hi-vis (`accent`) goes on the main button, the selected choice's marker and the current progress step. Under 5% of a screen. Never as text, a line or a focus ring on a light ground (1.27:1 fails), so selection also gets a 2px ink outline and a tick.
- Dark ground (`ink`) is for the demo note only.

## Checked contrast pairings (WCAG AA)
| Text on background | Contrast | Allowed for |
| --- | --- | --- |
| ink on paper | 16.77:1 | All text |
| ink on paper-2 | 14.84:1 | All text |
| ink-2 on paper | 7.16:1 | Secondary text |
| ink-2 on paper-2 | 6.34:1 | Secondary text |
| label-on-accent on accent | 13.20:1 | Main button label |
| accent-on-ink on ink | 13.20:1 | Focus ring on dark |
| muted-on-ink on ink | 9.08:1 | Demo note |
| faint-on-ink on ink | 6.11:1 | Small notes on dark |
| error on paper | 6.57:1 | Errors, "Cancel repair" |
| field-border on paper | 3.88:1 | Field outlines (needs 3:1), not text |

`rule`, `sand` and `line-on-ink` are for decoration only.

## Imagery and video
- Line drawings in ink, with one part in hi-vis. Mechanics are shown as a letter in a square.
- No photos, no generated people, no video.

## Voice
- Say what the bike is doing, then the fix. "You" for the rider, first names for mechanics.
- Buttons say what happens: "Confirm booking", never "Next" or "Submit".
- Avoid: on-demand, hassle-free, revolutionise, and the filler list in `design-rules.md`.

## Rules this system overrides
- Default radius: 8px on fields and 32px on the phone frame, because it's an app screen.
- "A contact section at the end" is for websites. Here the way out is the demo note, which is on every screen.
- Eyebrow: not used, so the eyebrow tokens match small text.
