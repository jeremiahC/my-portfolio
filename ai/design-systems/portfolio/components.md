# Portfolio: components

Editorial look: serif headlines on warm paper, bold and sparse. Values come from `tokens.json`; the full original rules are in `references/design-system-rules.md`.

## Type styles

Two families: **Newsreader** (headlines, emphasis, quotes) and **Inter** (body, labels, buttons; never above 18px).

| Style | Desktop | Mobile | Font | Used for |
| --- | --- | --- | --- | --- |
| hero | up to 120px, line height 0.94, -3.5% | 52px | Newsreader Medium + Italic | Hero headline, three lines on desktop |
| closing | up to 92px, line height 1.02, -3% | 44px | Newsreader Medium + Italic | Closing call to action |
| h2 | 44 / 50 / -1.5% | 32 / 36 | Newsreader Regular | Section headings |
| h3 | 36 / 42 / -1% | 28 / 34 | Newsreader Regular | Service names |
| h4 | 32 (featured), 26 (others) | 24 | Newsreader Regular | Case study titles |
| lead | 18 / 29 | 16 / 25 | Inter Regular | Hero sub-line, intro paragraphs |
| body-strong | 18 / 28 | 15 / 23 | Inter Medium | One-line service summary |
| body | 15 / 24 | 15 / 23 | Inter Regular | Descriptions |
| ui | 15 | 15 | Inter Medium; buttons Semi Bold | Nav, prices, buttons |
| eyebrow | 14, +8%, uppercase | 11 | Inter Medium | Section labels, kicker |
| small | 13 to 14 | 12 to 13 | Inter Regular | Meta lines, footer |
| wordmark | 24 | 20 | Newsreader Medium | Name in header and footer |

- Headlines are sentence case and end with a full stop; never bold except the Medium hero and closing.
- Emphasis: Newsreader Italic in the accent on one to three words (the outcome). Two per screen at most.

## Components

| Component | Rule | Don't |
| --- | --- | --- |
| Header | Sticky paper bar, wordmark left with a small tagline, nav in Inter Medium 15, "Book a call ↗" accent text link right, one hairline below. | Logo icons, hamburger on desktop, filled button |
| Hero | Short headline left; lead and the one primary button beside it; one big 16:9 intro video still under them at full content width, starting in the first screen of a 1280×800 laptop. | Full-screen dark photo hero, text over busy images, a second button |
| Primary button | Ink fill, paper text, Inter Semi Bold 15, pill, 48px high, trailing →. On ink: paper fill. One per view. | Gradients, icons both sides, two side by side |
| Text link | Accent, 1px underline offset 3px; → next step, ↗ another site. | Coloured text without underline in body copy |
| Intro video still | 16:9, 4px radius, ink ground until the real still exists, round paper play button (72px), caption in Newsreader Italic 22. Opens a dialog with controls. | Autoplay with sound, timecodes |
| Section head | Eyebrow label (no number) in columns 1 to 3, heading in 4 to 12; stacked on mobile. | "(01)" numbering |
| Service row | Name (h3) left; summary, details and "From $[price]" right. Hairline between rows only. | Numerals, circle arrow buttons, icon cards, "Most popular" badges |
| Offer panel | The one forest green block per page: Newsreader Medium headline with one accent-on-ink italic, a paper text link. | A second button, a second coloured band |
| Case study card | Sand 16:10 picture (featured 21:9, desktop + phone pair), title, "type · stack" meta, result line only when real. Whole card links. | Card numbers, hover zoom, three equal cards |
| About | 4:5 portrait (sand block until real) left, eyebrow, h2 and two paragraphs right. | Stock photos |
| FAQ | Four questions as `details`, first open, hairline between items, + / − in accent. | More than four, a strong top rule |
| Closing | Ink section: Medium headline with one accent-on-ink italic, lead, contact form on paper. | Background images, a second accent |
| Form | Label above (Inter Medium 14); 48px fields, paper fill, 1px ink-2 border, 4px radius; errors in the error colour with a fix-it message. | Placeholder-only labels, red-only errors |
| Footer | On ink: wordmark, profile links only once set, © line in faint-on-ink. No rule. | Colour social icons, newsletter popups |

## Removed in the bold and sparse direction

Project strip under the hero, proof numbers row, process steps, testimonial (until a real quote exists), chat button, section numbers, row and card numerals, circle arrows. See `references/direction.md`.
