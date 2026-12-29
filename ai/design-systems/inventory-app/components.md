# Inventory app: components

A tidy stock book: rows, plain labels and one clear action. Values come from `tokens.json`.

## Type styles

| Style | Desktop | Mobile | Font | Used for |
| --- | --- | --- | --- | --- |
| hero | 40 / 44 | 40 / 44 | IBM Plex Sans 600 | On-hand number on a product |
| display-l | 32 / 38 | 32 / 38 | IBM Plex Sans 600 | Counts on Today |
| h2 | 28 / 34 | 28 / 34 | IBM Plex Sans 600 | Page titles (the page's h1) |
| h3 | 20 / 28 | 20 / 28 | IBM Plex Sans 600 | Supplier groups, panel titles |
| h4 | 17 / 24 | 17 / 24 | IBM Plex Sans 600 | Product names in phone rows |
| lead | 18 / 27 | 18 / 27 | IBM Plex Sans 400 | Today sentences |
| body | 16 / 24 | 16 / 24 | IBM Plex Sans 400 | Text, table cells |
| ui | 16 | 16 | IBM Plex Sans 500 | Buttons, fields, menu |
| eyebrow | not used | not used | | |
| small | 15 / 21 | 15 / 21 | IBM Plex Sans 400 | Table headings, codes, notes |

Number columns use fixed-width figures (`font-variant-numeric: tabular-nums`) and align right.

## Components

| Component | Rule | Don't |
| --- | --- | --- |
| Demo bar | Top of every screen, 44px, ink ground, with "Reset sample data". | A dismiss button |
| Menu | Desktop: 216px at the left with Today, Products, Reorder, Orders. Phones: the same four as bottom tabs. Reorder shows its count as a number. | Collapsed icon-only menu |
| Primary button | Ink-blue fill, white label, pill, 44px. One per view; on Reorder, one per supplier group. | Two filled buttons side by side |
| Secondary button | Ink outline, same size. | |
| Today rows | Large count, a sentence, a link, separated by hairlines. | A grid of number cards, charts for show |
| Table | Real table, 56px rows, hairlines, sticky headings, sortable headings are buttons with `aria-sort`. | Zebra stripes, sideways scrolling |
| Phone row | Name, code, status, on hand at the right. The whole row links to the product. | A squeezed table |
| Status label | Word on its pale ground, 4px corners. | A coloured dot alone |
| Filters | Labelled selects and a search field in one row; "Clear" appears when any is on. | Hidden filter drawer on desktop |
| Panel (adjust, receive) | Slides in at the right on desktop, full screen on phones. Traps focus, closes with Escape, returns focus. | Browser pop-ups |
| Number field | Label above, `field-border` outline, 44px, numeric keyboard, error under it. | Placeholder text as a label |
| History | Date, what happened, amount with + or −, on hand after, person, note. | Editing or deleting past rows |
| Message | Bottom of the screen, announced politely, with Undo where it applies. Stays until dismissed or replaced. | Messages that vanish before they can be read |
| Empty state | One sentence and one link. | Illustrations |
