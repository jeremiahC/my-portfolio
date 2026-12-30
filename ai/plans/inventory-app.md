# Nib & Nettle stock system: app plan

**Demo project.** Nib & Nettle is a fictional stationery shop, invented as a demo case study to show clients the **Custom Business App** service. The shop, suppliers, staff, products and numbers are made up.

Status: **draft, waiting for Jeremiah's approval** (merging the plan PR approves it).
Folder: `demos/inventory-app/`. Design system: `ai/design-systems/inventory-app/`.
There is no shop owner to interview, so every answer below is Claude's pick. Change any of them in the PR.

## 1. Summary
- **What it is:** a stock system for a one-location shop with an owner and one or two staff. It replaces a spreadsheet.
- **Problem it solves:** the spreadsheet is always a few days behind, so best sellers run out, other lines get ordered twice and nobody knows why a number changed.
- **Goal:** the owner knows what to reorder, and has the order written, in a couple of minutes.
- **Main action:** "Create order", from a list the app has already worked out.
- **Target users:** Maren, the owner, who orders on a laptop before opening; and Theo, weekend staff, who receives deliveries and fixes counts on a phone or tablet at the shelf.
- **Success metric for a shop like this:** number of products out of stock at any time.
- **What the demo proves to Jeremiah's clients:** a small first phase can remove a specific weekly headache, without buying a big system.

## 2. Brand
- **Personality:** orderly, calm, exact.
- **Theme:** the shop's stock book. Clear rows, plain labels, ink blue for the thing to do next.
- **Name and logo:** wordmark "Nib & Nettle" with a small pen-nib mark. Drawn as SVG.
- **Tone:** says the fact, then what to do. "4 left. Reorder at 10."

## 3. Design system
Full values are in `ai/design-systems/inventory-app/tokens.json`; usage is in `components.md` and `notes.md`.

| Part | Choice |
| --- | --- |
| Colours | Ink `#1B1D29` text, white `#FFFFFF` ground, cool grey `#F3F4F7` second ground, ink blue `#2B3FBF` as the one accent |
| Status colours | Green, amber and red text on pale grounds, for In stock, Low and Out. Always with the word, never colour alone |
| Font | IBM Plex Sans throughout, with fixed-width figures in number columns |
| Type | Page titles 28px, body and table text 16px, never below 15px |
| Spacing | 4px base, 56px table rows |
| Corners | 4px, pill on buttons |
| Layout | Side menu on desktop, bottom tabs on phones. Tables become stacked rows on phones, with no sideways scrolling. |

## 4. Screens

| # | Screen | Job | What's on it |
| --- | --- | --- | --- |
| 1 | Today | What needs doing | Out, Low and arriving, each as a sentence with a link; latest stock changes |
| 2 | Products | Find anything | Search by name or code; filter by status, category and supplier; sort; result count |
| 3 | Product | See and fix one item | On hand, on order, reorder level, supplier, price; "Adjust stock"; full history |
| 4 | Reorder | Turn low stock into orders | Suggested quantities grouped by supplier, editable, with cost; "Create order" |
| 5 | Orders | Track and receive | Open and received orders; receive all or part of a delivery |

### Rules the app follows
1. **On hand** is the sum of every stock change. It is never typed over, so the history always explains the number.
2. **Stock changes** have a type: Opening count, Sold, Received, Count correction, Damaged, Returned. Each records the amount, date, person and an optional note.
3. **Status:** Out when on hand is 0. Low when on hand is at or below the reorder level. Otherwise In stock.
4. **To reorder:** on hand plus on order is at or below the reorder level. A low item with enough already on its way isn't suggested again.
5. **Suggested quantity:** fill level minus on hand minus on order, rounded up to a full pack.
6. **Create order** makes one order per supplier. The items then count as on order and leave the Reorder list.
7. **Receiving** adds what arrived to on hand. If less arrives, the rest stays on order and the order shows as part received.
8. **Stock can't go below 0.** The form says how many are left and asks for a smaller number.
9. **Undo:** a saved adjustment can be undone from its confirmation message. Undo adds an opposite change, so nothing is ever deleted from the history.

### Behaviour
- Search, filters and sort are kept in the web address in the build, so a filtered list can be bookmarked and Back works.
- Every list has a "nothing here" message that says what to do next.
- Everything works with a keyboard, and saved changes are announced to screen readers.
- Sample dates are worked out from today, so the demo never looks old.
- "Reset sample data" puts everything back, after a confirm step.
- Motion is limited to a 180 ms fade on messages and panels. Off under reduced motion.

### Phase one and later
- **Phase one (this demo):** the five screens above.
- **Later, listed so clients can see the path:** staff logins, barcode scanning, till connection, supplier emails, sales reports, more than one location.

## 5. Copy (draft, for approval)

**Demo bar:** Demo project by JC Solutions. Nib & Nettle is a fictional shop with sample data.

**Today** (title: Today)
- 2 products are out of stock. Button: Review reorder list
- 5 products are low. 2 of them are already on order. Link: See low stock
- 1 order arrives tomorrow. Pellam Pen Supply, 130 items. Link: See order
- Heading: Latest changes
- When all is well: Nothing needs reordering today.

**Products**
- Title: Products
- Search label: Search by name or code
- No results: No products match. Clear the filters or try part of the name.

**Product**
- Button: Adjust stock
- Panel title: Adjust [product]
- Fields: What happened? (Sold, Count correction, Damaged, Returned); How many?; Note (optional)
- For a count correction the second field becomes: How many are on the shelf?
- Preview: On hand goes from [old] to [new].
- Button: Save change
- Message: Saved. [Product] now has [new] on hand. Undo
- Too many: Only [n] on hand. Enter [n] or less.

**Reorder**
- Title: Reorder
- Line: 5 products are at or below their reorder level with nothing on the way.
- Button on each supplier: Create order
- Message: Order [number] created for [supplier].
- Empty: Nothing to reorder. Low items are already on order.

**Orders**
- Title: Orders
- Button: Receive delivery
- Fields: Arrived (filled in with the amount ordered)
- Message: Received. [n] items added to stock.
- Part received: [n] still to come.

**Reset:** Reset the sample data? Your changes in this demo will be lost. Buttons: Keep my changes, Reset data.

Square brackets here are filled in by the app.

## 6. Sample data
Sixteen products from four suppliers. Prices are in dollars.

| Code | Product | Category | Supplier | Cost | Price | On hand | Reorder at | Fill to | Pack | On order | Status | Suggest |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NB-A5-DOT | A5 dot-grid notebook | Notebooks | Larkfold Paper | $7.50 | $16.00 | 4 | 10 | 30 | 10 | – | Low | 30 |
| NB-A5-LIN | A5 lined notebook | Notebooks | Larkfold Paper | $7.50 | $16.00 | 22 | 10 | 30 | 10 | – | In stock | – |
| NB-A6-PLN | A6 plain pocket notebook | Notebooks | Larkfold Paper | $3.80 | $9.00 | 0 | 12 | 36 | 12 | – | Out | 36 |
| NB-B5-PLN | B5 sketchbook | Notebooks | Larkfold Paper | $11.00 | $24.00 | 9 | 6 | 18 | 6 | – | In stock | – |
| PN-GEL-BK | Gel pen, black 0.5 | Pens | Pellam Pen Supply | $1.60 | $4.50 | 61 | 40 | 120 | 20 | – | In stock | – |
| PN-GEL-BL | Gel pen, blue 0.5 | Pens | Pellam Pen Supply | $1.60 | $4.50 | 18 | 40 | 120 | 20 | 100 | Low | – |
| PN-FTN-FN | Fountain pen, fine nib | Pens | Pellam Pen Supply | $17.00 | $39.00 | 5 | 4 | 10 | 2 | – | In stock | – |
| PN-BRS-MD | Brush pen, medium | Pens | Pellam Pen Supply | $3.20 | $7.50 | 14 | 15 | 45 | 15 | 30 | Low | – |
| IN-BTL-NV | Bottled ink, navy 30 ml | Ink | Pellam Pen Supply | $8.20 | $19.00 | 3 | 6 | 18 | 6 | – | Low | 18 |
| IN-BTL-GR | Bottled ink, moss 30 ml | Ink | Pellam Pen Supply | $8.20 | $19.00 | 11 | 6 | 18 | 6 | – | In stock | – |
| CD-BDY-01 | Birthday card, wren | Cards | Two Gate Press | $2.40 | $6.50 | 27 | 12 | 36 | 6 | – | In stock | – |
| CD-THX-01 | Thank-you card, fern | Cards | Two Gate Press | $2.40 | $6.50 | 7 | 12 | 36 | 6 | – | Low | 30 |
| CD-BLK-10 | Blank cards, box of 10 | Cards | Two Gate Press | $8.00 | $18.00 | 13 | 5 | 15 | 5 | – | In stock | – |
| WR-ROL-KR | Kraft wrap, 5 m roll | Wrap | Two Gate Press | $4.10 | $9.50 | 16 | 8 | 24 | 8 | – | In stock | – |
| TP-WSH-ST | Washi tape, stripe | Desk | Oddment & Co | $2.10 | $5.50 | 0 | 15 | 45 | 15 | – | Out | 45 |
| DK-CLP-BR | Brass clips, tin of 20 | Desk | Oddment & Co | $4.60 | $11.00 | 19 | 8 | 24 | 8 | – | In stock | – |

**These numbers have to match on every screen:**
- 16 products, 229 items on hand, $1,003.60 of stock at cost.
- 2 out, 5 low, 9 in stock.
- One open order, PO-1042, Pellam Pen Supply, due tomorrow: 100 blue gel pens and 30 brush pens, 130 items, $256.00.
- Reorder list: 5 products, 4 suppliers, $675.90. Larkfold Paper $361.80, Pellam Pen Supply $147.60, Oddment & Co $94.50, Two Gate Press $72.00.

**Data shape:** Product (code, name, category, supplier, cost, price, reorder level, fill level, pack size), Supplier (name, days to deliver), Stock change (product, type, amount, date, person, note), Order (number, supplier, date, due date) and Order line (product, ordered, received, cost).

Each product starts with an Opening count, followed by a few weeks of changes that add up to the on-hand number above.

## 7. Image plan
**No photos and no generated images.** It's a working tool, and product pictures would slow the lists down without helping. Drawn in code as SVG: the nib mark, favicon, share image and a small set of menu icons that always sit next to their text label.

## 8. Asset checklist
- [ ] Jeremiah: approve the name, the five screens, the rules and the copy.
- [ ] Jeremiah: the final portfolio address, for the "by JC Solutions" link. It isn't live yet.
- [ ] Nothing is needed from a client.

## 9. Tech and deploy
- **Mockup PR:** plain HTML, CSS and JS in `mockups/inventory-app-<date>/`. All five screens in one `index.html` with the sample data. Moving between screens, search, status filter and the Adjust stock panel work; Create order and Receive delivery show their result without updating the other screens.
- **Build PR:** a Next.js app (App Router, TypeScript) in `demos/inventory-app/`, with the same layout as `site/`: `app/`, `components/` by atomic level, `content/`, `lib/`. Every rule in section 4 works across all screens. `site/` isn't touched.
- **Stock rules** live in `lib/` as plain functions with tests, separate from the screens. The totals in section 6 are test cases.
- **Tokens:** generated from the design system. The three demos share one script, `demos/scripts/tokens.mjs`, which takes the design system's name.
- **Storage:** the browser's local storage, behind one small module. Each visitor gets their own copy to play with, and there's no server to run. A real client's version would swap that module for a shared database with logins.
- **Hosting later:** its own Vercel project with the root directory set to `demos/inventory-app`. Nothing is deployed until Jeremiah says so.
- **Search:** set to `noindex`. Page titles end in "(demo)".
- **Tracking:** a real shop would read its success metric, products out of stock, from the Today screen. In the demo, analytics stays off unless an ID is set.

## 10. Real vs placeholder

| Item | Status |
| --- | --- |
| Shop, suppliers, staff names, products, prices, stock levels | Fictional, final once approved |
| All copy | Draft |
| Stock rules and totals | Real, working in the browser from the build stage |
| Saved changes | Real, but only in the visitor's own browser |
| Creating an order | Demo only, nothing is sent to a supplier |
| Logo and icons | Real, drawn for the demo |
| Link to JC Solutions | Placeholder until the portfolio is live |
| Logins, barcode scanning, till connection | Not included, listed as later |
| Time or money saved, client quotes | None, and none will be added |

## 11. Case study
This demo is shown in the portfolio's Work section as a case study: a Work card that opens its own page, with a link to try the demo.

**Card:** Replacing a messy stock spreadsheet with a clear reorder list. Label: "Demo case study · Custom Business App".

**Page copy (draft, for approval)**
1. **Note at the top:** This is a demo project for a fictional business, made to show how I work.
2. **The problem:** A shop tracks stock in a spreadsheet that's always days behind, so best sellers run out and other lines get ordered twice.
3. **The goal:** Show the owner what to reorder and have the order ready in a couple of minutes.
4. **What I decided, and why:**
   - Every stock change is recorded, so the owner can always see why a number moved.
   - Items already on their way aren't suggested again, which stops double ordering.
   - Phase one is five screens. Logins, barcode scanning and the till connection wait until the basics are in daily use.
5. **What I built:** screenshots of the finished build. Today; Reorder grouped by supplier; a product with its history; Products on a phone. Button: Try the demo
6. **How we'd measure it:** Number of products out of stock at any time.
7. **What would come next with a real client:** Import the shop's own spreadsheet, add a shared database and staff logins, then barcode scanning.
8. **Last button:** Get a free estimate

**Rules**
- The card always says "Demo case study", and the page says the business is fictional before anything else.
- No results section, client quote or before-and-after numbers, because there was no client. "How we'd measure it" takes that place.
- The plan, mockup and build PRs are the record behind the page. If the build changes a decision, the case study copy changes with it.

**Where it's built:** the page lives in `site/`, so it gets its own PR after this demo's build PR is merged. All three case studies share one page template.

## 12. Open questions
Each has a default, so none of them blocks approval.
1. Is browser-only storage enough for a demo? **Default:** yes. It's free to run, private to each visitor and can't be filled with junk by strangers.
2. Is a stationery shop the right example? **Default:** yes. It has many small items with packs and suppliers, which is where spreadsheets fail.
3. Where should the case study live? **Default:** its own page in the portfolio, such as `/work/inventory-app`, opened from the Work card.
