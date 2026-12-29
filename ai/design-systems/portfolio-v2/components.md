# Portfolio v2: components

Navy, white and one orange button. Values from `tokens.json`.

## Type styles
| Style | Desktop | Mobile | Font | Used for |
| --- | --- | --- | --- | --- |
| hero | up to 88px, line height 1.02, -3.5% | 40px | Inter Tight 700 | Hero headline |
| h2 | up to 48px, line height 1.1, -3% | 32px | Inter Tight 700 | Section headings |
| h3 | 24 / 30 | 22 / 28 | Inter Tight 600 | Service names, milestones, card titles |
| lead | 20 / 32 | 18 / 28 | Inter 400 | Hero sub-line, intro text |
| body | 16 / 26 | 16 / 26 | Inter 400 | Descriptions |
| ui | 16 | 16 | Inter 600 | Buttons, nav |
| eyebrow | 13, +8%, uppercase | 12 | Inter 600 | Section labels |
| small | 14 | 14 | Inter 400 | Meta, time estimates, footer |

## Components
| Component | Rule | Don't |
| --- | --- | --- |
| Header | Navy bar, sticky; name left, nav and "Book a call" text link right. | Filled button in the header |
| Main button | Orange fill, navy label, Inter 600 16, pill, 52px high, trailing →. Arrow nudges 4px on hover. The only orange UI. | White text on orange, a second orange element |
| Text link | Underlined, current text colour; ↗ for another site. | Orange text links |
| Hero | Navy full-bleed; eyebrow with the three services, headline, lead, main button, "or book a call" link. No photo. | Background images, two buttons |
| Section head | Eyebrow then h2, left aligned, max 20ch. | Numbered labels |
| Service card | Name, one line, "From $X" and time estimate. Three in a row on desktop, separated by space and a hairline top border. | Icons, "Most popular" badges |
| Work card | 16:9 line-art image (white, hairline frame, 8px radius), title, type. Lifts 4px on hover. | Hover zoom, shadows |
| Roadmap | Start line, navy path that draws on scroll, orange marker, five milestone flags that pop in, finish line with the main button. | Process jargon, spinning or bouncing |
| FAQ | Four `details` items with hairlines; + / −. | More than about four |
| About | Photo (4:5, 8px radius), short line, contact links. | Stock photos |
| Closing | Navy band: headline, the three estimate steps, main button. | Background images |
| Footer | Navy, name, links, © line. | Colour social icons |
