# Coffee industry: components

Warm, photo-led, with a high-contrast serif on cream. Values come from `tokens.json`.

## Type styles

| Style | Desktop | Mobile | Font | Used for |
| --- | --- | --- | --- | --- |
| hero | up to 92px, line height 1, -2.5% | 48px | Newsreader 500 | Hero headline |
| display-l | up to 56px, line height 1.08 | 36px | Newsreader 500 | Story and booking headings |
| h2 | up to 48px, line height 1.1 | 32px | Newsreader 500 | Section headings |
| h3 | 24 / 30 | 24 / 30 | Newsreader 500 | Dish names on cards, menu categories |
| h4 | 18 / 26 | 18 / 26 | Instrument Sans 600 | Dish names in the list, questions |
| lead | 20 / 30 | 20 / 30 | Instrument Sans 400 | Hero line, story text |
| body | 17 / 27 | 17 / 27 | Instrument Sans 400 | Text |
| ui | 16 | 16 | Instrument Sans 600 | Buttons, links, filters, fields |
| eyebrow | not used | not used | | |
| small | 15 / 22 | 15 / 22 | Instrument Sans 400 | Notes, tags, footer |

## Components

| Component | Rule | Don't |
| --- | --- | --- |
| Demo bar | Demos only. First thing on the page, 44px high, espresso ground, plain text. | A dismiss button |
| Header | Cream ground, wordmark left, text links right, sticky. | A filled button, a hamburger menu, glass |
| Hero | Headline, line, status and button on cream across 5 columns; a 5:4 photo fills the rest and runs to the right edge. On phones the photo goes under the button. | Text over the photo, a fade between photo and cream, customer counts |
| Open status | A sentence, with "Open" in `open` green. | A coloured dot with no words |
| Primary button | Copper fill, cream label, pill, 52px high, trailing arrow that nudges 4px on hover. One per view. | A second filled button |
| Text link | Underlined, current text colour or copper. | |
| Section head | h2 left; an optional short line or link at the right on desktop. | Eyebrows, numbers |
| Favourites | Four dishes in a row on desktop, two by two on phones: 4:5 photo with 12px corners, then name, one line and price on the cream below. | Text over the photo, boxes, shadows, a plus button when nothing can be ordered |
| Menu list | One column per category on desktop (three at most), one column on phones. Dish left, price right on the same line, tags after the name. | A photo for every dish |
| Filters | Pill toggle buttons, 44px high, espresso fill when on, with `aria-pressed`. | Dropdowns |
| Story band | Espresso ground, serif heading and lead text on one side, 3:2 photo filling the other to the edge. One per page. | Slogans set as decoration |
| Photo and text rows | Optional, for roasters or longer stories: photo and text swap sides, three rows at most. | Large 01, 02, 03 numbers |
| Product card | Optional, for shops that sell beans: photo on `paper-2`, name, price, "Add to cart" in words. | Icon-only cart buttons, "Best seller" without sales data |
| Hours | A real table, today's row in bold with the word "Today". | Hours in an image |
| Map | Simple SVG street drawing with a text address beside it. | |
| Booking form | On `paper-2`, with fields on a `paper` panel. Labels above fields, `field-border` outline, 48px high, error text under the field. | Placeholder text as a label |
| Reviews | Only real ones, with the person's permission. Quote and name in serif text. | Star rows, invented quotes, stock faces |
| Footer | Espresso ground: address, hours, phone. | Newsletter box unless the client sends one |
