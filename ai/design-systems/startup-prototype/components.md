# Startup prototype: components

Phone-first, white, with one hi-vis accent that shows where to act. Values come from `tokens.json`.

## Type styles

| Style | Desktop | Mobile | Font | Used for |
| --- | --- | --- | --- | --- |
| hero | 36 / 38, -2% | same | Archivo 800 | Home headline |
| display-l | 32 / 36 | same | Archivo 800 | Booked title |
| h2 | 28 / 32 | same | Archivo 700 | Screen titles (the screen's h1) |
| h3 | 20 / 26 | same | Archivo 700 | Groups in a screen |
| h4 | 17 / 24 | same | Archivo 600 | Choice names |
| lead | 18 / 27 | same | Archivo 400 | Home line |
| body | 16 / 24 | same | Archivo 400 | Text |
| ui | 16 | same | Archivo 600 | Buttons, fields, tabs |
| eyebrow | not used | not used | | |
| small | 15 / 21 | same | Archivo 400 | Prices' notes, helper text |

Sizes don't change with the window, because the app is always about 390px wide.

## Components

| Component | Rule | Don't |
| --- | --- | --- |
| Demo note | Beside the phone on desktop, a 44px bar above the app on phones. Always visible. | A dismiss button |
| Phone frame | Desktop only: 390 × 780px, 32px corners, 2px ink outline. | Fake notch, shadow, tilt |
| Screen list | Beside the phone on desktop: screen names as links, current one in bold with `aria-current`. | Numbered circles |
| App header | Back button left, step as text ("Step 2 of 4"). | A progress bar on its own |
| Primary button | Hi-vis fill, ink label, pill, 52px, full width, fixed to the bottom of the screen. One per screen. | Disabled state with no reason given |
| Secondary button | Ink outline, same size. | Hi-vis |
| Choice row | Full-width radio row: drawing, name, description, price and time. Selected: 2px ink outline and a hi-vis tick box. | Colour alone to show selection |
| Day picker | Seven days in a row that scrolls sideways inside its own area, 56px wide each. | A full calendar |
| Time slot | Two per row, 48px high; taken ones say "Taken". | Grey with no words |
| Mechanic | Letter in a square, name, what they work on. | Star ratings, faces |
| Summary row | Label, value, "Change" link. | |
| Field | Label above, `field-border` outline, 48px high, error under it. | Placeholder text as a label |
| Progress | Four named steps in a vertical list; current one bold with a hi-vis marker. | A fake live map |
| Tab bar | Home and Bookings, 64px high, text labels. Hidden while booking. | Icons with no text |
| Confirm step | Panel at the bottom of the screen that traps focus and closes with Escape. | Browser pop-ups |
