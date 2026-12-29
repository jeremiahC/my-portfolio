# Rallyo (demo startup prototype): notes

**Who:** Rallyo, a fictional Australian startup that lets players book pickleball and tennis courts at small local clubs in a few taps, and gives each club one simple screen for the day's bookings.
**Guiding line:** quick, friendly, sporty (without looking like a sports drink ad).
**Direction:** 2026-12-29, light paper ground, deep court green, one lime accent.
**Source of truth:** `../plan.md`.

## Colour use
- Paper `#F7F6F1` is the ground everywhere; sand `#ECEAE0` for app cards and quiet panels.
- Court green `#1E5B45` is the brand colour: primary buttons, selected states, the landing page's one dark band.
- Lime `#D7F25A` is the one accent, under 5% of a screen: the selected time slot, the "booked" tick, the ball dot in the logo. Lime is only ever on green or ink, or behind ink text, never as text on paper.
- Ink `#13201B` for text and the footer band.

## Checked contrast pairings (WCAG AA)
| Text on background | Contrast | Allowed for |
| --- | --- | --- |
| ink on paper | 15.5:1 | all text |
| ink on sand | 13.9:1 | all text |
| text-2 on paper | 6.0:1 | body, captions |
| text-2 on sand | 5.4:1 | body, captions |
| green on paper | 7.4:1 | links, headings, outline buttons |
| green on sand | 6.6:1 | links, labels |
| paper on green | 7.4:1 | primary button text, dark band text |
| lime on green | 6.4:1 | selected slot label, small accents |
| ink on lime | 13.4:1 | selected slot chip |
| lime on ink | 13.4:1 | footer accents |
| muted-on-ink on ink | 7.9:1 | footer body |
| error on paper | 6.1:1 | form errors |

## Imagery
- The product is the image: the landing page shows the prototype's own screens in phone frames, not stock photos.
- One small line-art illustration set (court, paddle, ball) for empty states; generated, flagged as placeholders.
- No photos or generated images of people. Player and club avatars are initials on sand.

## Voice
- Second person, short, upbeat and plain: "Book a court in 30 seconds." Not "Revolutionising racquet sports".
- Sports words are fine ("court", "rally", "match"); no puns in headlines.
- Every sample name, price, rating and club is marked "Sample data" in the prototype.
