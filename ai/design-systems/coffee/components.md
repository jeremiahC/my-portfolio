# Coffee industry: components

Warm, photo-led, with a high-contrast serif on cream. Values come from `tokens.json`.

## Type styles

| Style | Desktop | Mobile | Font | Used for |
| --- | --- | --- | --- | --- |
| hero | up to 100px, line height 0.98, -2.5% | 52px | Newsreader 400 | Hero headline |
| display-l | up to 56px, line height 1.08 | 36px | Newsreader 400 | Story and booking headings |
| h2 | up to 48px, line height 1.1 | 32px | Newsreader 400 | Section headings |
| h3 | 24 / 30 | 24 / 30 | Newsreader 400 | Dish names on cards, menu categories |
| h4 | 18 / 26 | 18 / 26 | Instrument Sans 600 | Dish names in the list, questions |
| lead | 20 / 30 | 20 / 30 | Instrument Sans 400 | Hero line, story text |
| body | 17 / 27 | 17 / 27 | Instrument Sans 400 | Text |
| ui | 16 | 16 | Instrument Sans 600 | Buttons, links, filters, fields |
| eyebrow | 13px capitals, 18% spacing | same | Instrument Sans 400 | One short label above a heading |
| small | 15 / 22 | 15 / 22 | Instrument Sans 400 | Notes, tags, footer |

## Components

| Component | Rule | Don't |
| --- | --- | --- |
| Demo bar | Demos only. First thing on the page, 44px high, espresso ground, plain text. | A dismiss button |
| Header | Spaced capitals wordmark left, links right, one pill button for the main action. See-through over the hero photo, solid cream after scrolling. On phones the links sit under the wordmark. | A hamburger menu, glass |
| Hero | The room photo fills the whole section. Cream fades in from the left so the headline, line, buttons and three plain facts stay readable. On phones the photo sits under the text. | Customer counts or star ratings in the facts row |
| Open status | A sentence, with "Open" in `open` green. | A coloured dot with no words |
| Primary button | Espresso fill, cream label, pill, 52px high, trailing arrow that nudges 4px on hover. | Two filled buttons side by side |
| Outline button | Same shape with a 1px outline, for the second action in a section. | |
| Text link | Underlined, current text colour or copper. | |
| Section head | Eyebrow, h2 left, a short line in the middle and an outline button right on desktop. | Numbers |
| Favourites | Four 7:9 photo cards with 12px corners in a row on desktop, one by one on phones. Label, name, line and price sit on the photo over an espresso fade; the whole card links to the menu. | Text on a photo without the fade, shadows, a plus button when nothing can be ordered |
| Menu list | One column per category on desktop (three at most), one column on phones. Dish left, price right on the same line, tags after the name. | A photo for every dish |
| Filters | Pill toggle buttons, 44px high, espresso fill when on, with `aria-pressed`. | Dropdowns |
| Story band | Three panels edge to edge: espresso with the story, a photo, and a sunlit wall with a short line. One per page. | |
| Facts row | Under the story band: up to four true facts, each with a thin line icon, a serif name and one line. | Icons in circles, claims nobody can check |
| Photo and text rows | Optional, for roasters or longer stories: photo and text swap sides, three rows at most. | Large 01, 02, 03 numbers |
| Product card | Optional, for shops that sell beans: photo on `paper-2`, name, price, "Add to cart" in words. | Icon-only cart buttons, "Best seller" without sales data |
| Hours | A real table, today's row in bold with the word "Today". | Hours in an image |
| Map | Simple SVG street drawing with a text address beside it. | |
| Booking form | On `paper-2`, with fields on a `paper` panel. Labels above fields, `field-border` outline, 48px high, error text under the field. | Placeholder text as a label |
| Reviews | Only real ones, with the person's permission. Quote and name in serif text. | Star rows, invented quotes, stock faces |
| Footer | Espresso ground: address, hours, phone. | Newsletter box unless the client sends one |
