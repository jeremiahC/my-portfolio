# Café website: components

Warm and plain-spoken, led by type and a printed-style menu. Values come from `tokens.json`.

## Type styles

| Style | Desktop | Mobile | Font | Used for |
| --- | --- | --- | --- | --- |
| hero | up to 104px, line height 0.98, -3% | 44px | Bricolage Grotesque 700 | Hero headline |
| display-l | up to 64px, line height 1.05 | 36px | Bricolage Grotesque 700 | Booking heading |
| h2 | up to 48px, line height 1.1 | 32px | Bricolage Grotesque 700 | Section headings |
| h3 | 24 / 30 | 24 / 30 | Bricolage Grotesque 600 | Menu categories |
| h4 | 18 / 26 | 18 / 26 | Instrument Sans 600 | Dish names, good-to-know questions |
| lead | 20 / 30 | 20 / 30 | Instrument Sans 400 | Hero line |
| body | 17 / 27 | 17 / 27 | Instrument Sans 400 | Text |
| ui | 16 | 16 | Instrument Sans 600 | Buttons, links, filters, fields |
| eyebrow | not used | not used | | |
| small | 15 / 22 | 15 / 22 | Instrument Sans 400 | Notes, tags, footer |

## Components

| Component | Rule | Don't |
| --- | --- | --- |
| Demo bar | First thing on the page, 44px high, ink ground, plain text. Always visible at the top of the page. | A dismiss button |
| Header | Paper ground, wordmark left, three text links right, sticky. | A filled button, a hamburger menu |
| Hero | Headline left across 9 columns; line, status and button below; 16:9 photo full width under the text. | Text over the photo, a second button |
| Open status | A sentence, with "Open" in `open` green. | A coloured dot with no words |
| Primary button | Yolk fill, ink label, pill, 52px high. Darker ink outline on hover. One per view. | Yolk on anything else |
| Text link | Underlined, current text colour. | Yolk text |
| Section head | h2 alone, left aligned, max 18ch. | Eyebrows, numbers |
| Made here | Three sentences at lead size separated by hairlines, 4:5 photo beside them. | Icons, three cards |
| Menu | Two columns on desktop, one on phones. Dish left, price right on the same baseline, tags after the name. | Photos of each dish, cards |
| Filters | Pill toggle buttons, 44px high, ink fill when on, with `aria-pressed`. | Dropdowns |
| Hours | A real table, today's row in bold with the word "Today". | Hours in an image |
| Map | Simple SVG street drawing with a text address beside it. | Embedded third-party map |
| Booking form | Paper panel on the ink band. Labels above fields, `field-border` outline, 48px high, error text under the field. | Placeholder text as a label |
| Footer | Ink ground: address, hours, phone, demo note. | Social icons |
