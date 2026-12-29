# Rallyo: components

Quick, friendly, app-first. Values come from `tokens.json`. Overrides of shared **defaults**: cards use `radius-card` 16px (app convention) and the phone frame uses `radius-phone`; media keeps 4px.

## Type styles

| Style | Desktop | Mobile | Font | Used for |
| --- | --- | --- | --- | --- |
| hero | text-hero, 700 | 2.5rem, 700 | display | Landing h1 |
| h2 | text-h2, 700 | 1.875rem | display | Landing section heads |
| h3 | text-h3, 600 | 1.25rem | display | App screen titles, step titles |
| lead | text-lead, 400 | 1.125rem | sans | Landing intro lines |
| body | text-body, 400 | 1rem | sans | Paragraphs |
| ui | text-ui, 500 | text-ui | sans | Buttons, chips, list rows |
| eyebrow | text-eyebrow, 600, uppercase, tracking-eyebrow | same | sans | Small labels above heads |
| small | text-small, 400 | same | sans | Captions, "Sample data" tags |

## Components

| Component | Rule | Don't |
| --- | --- | --- |
| Header | Logo left, one text link ("Try the prototype") and one button ("Join the waitlist") right; paper bar, hairline below on scroll | Glass, shadows |
| Hero | Headline and lead left, one green button; right: the prototype home screen in a phone frame, tilted 0° | Floating phones, 3D, glows |
| Primary button | Green pill, paper text, 48px tall; one per view | Lime buttons, gradients |
| Text link | Green, underline on hover | Underline removed on focus |
| Section head | Eyebrow + h2, left aligned | Centred everything |
| Phone frame | 390 × 844 screen inside a 12px ink bezel, `radius-phone` | Real device brand frames |
| App list row | Avatar (initials on sand), name, one fact, chevron; 64px tall, hairline between | Cards inside cards |
| Time slot chip | Pill, ink text on sand; selected = ink text on lime; full = struck through text-2 | Colour alone to show state (add a tick or "Full") |
| Bottom bar | 3 tabs (Book, My bookings, Profile), icons with labels | Icon-only tabs |
| Club table | Today's courts as columns, hours as rows, booked cells in green with player initials | Dense spreadsheet look |
| Waitlist form | Email field + button on one line (stacked on phones), success message replaces the form | Collecting more than email |
| Footer | Ink band, logo in lime dot, "Rallyo is a fictional demo by JC Solutions" line | Fake social links |
