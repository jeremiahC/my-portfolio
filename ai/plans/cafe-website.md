# Quoll Street Café: site plan

**Demo project.** Quoll Street Café is a fictional business, invented as a demo case study to show clients the **Custom Website** service. No real client, customer or review appears in it.

Status: **draft, waiting for Jeremiah's approval** (merging the plan PR approves it).
Folder: `demos/cafe-website/`. Design system: `ai/design-systems/coffee-shop/`.
There is no client to interview, so every answer below is Claude's pick. Change any of them in the PR.
Updated 2026-12-30: the look now follows the four coffee shop references Jeremiah shared. What was taken from each is in `ai/design-systems/coffee-shop/references/README.md`.

## 1. Summary
- **What it is:** a one-page website for a neighbourhood café with a kitchen, in the fictional suburb of Tarnbrook, Victoria.
- **Problem it solves:** people nearby can't tell from a phone whether the café is open, what it serves or whether they can get a table, so they go somewhere they already know.
- **Goal:** more weekday and weekend table bookings.
- **Main action:** "Book a table".
- **Target users:** locals choosing breakfast or lunch on their phone, parents with prams, and small groups planning a weekend. They care about opening hours, the menu with prices, dietary options and finding the door. They trust plain facts and a menu that looks current.
- **Success metric for a café like this:** table bookings per week.
- **What the demo proves to Jeremiah's clients:** a small business site can answer the four questions people really ask (open? what's on? where? can I book?) within one screen and one tap.

## 2. Brand
- **Personality:** warm, quick-witted, unfussy.
- **Theme:** the quoll, a small spotted Australian animal that is up before everyone else. Its pale spots on dark brown fur give the café its logo, and sit naturally with the cream and espresso palette.
- **Name and logo:** wordmark "Quoll Street" in the display font, with three uneven spots after it. Drawn as SVG.
- **Tone:** a friendly person behind the counter. Short, specific, a little dry. Never precious about coffee.

## 3. Design system
The demo uses the shared **coffee shop** design system, so the next café or roaster can start from it too. Full values are in `ai/design-systems/coffee-shop/tokens.json`; usage is in `components.md` and `notes.md`. Only the logo, copy and photos belong to Quoll Street.

| Part | Choice |
| --- | --- |
| Colours | Cream `#F7EFE6` ground, deeper cream `#EDE1D3` second ground, espresso `#211713` for text and dark bands, roasted copper `#8A431C` as the one accent |
| Fonts | Newsreader, a high-contrast serif, for headlines; Instrument Sans for everything else |
| Type | Hero 48 to 92px, h2 32 to 48px, body 17px |
| Spacing | 4px base, 4 to 128px |
| Corners | 12px on photos, 8px on fields, pill on buttons |
| Layout | Photo-led: a big window-lit photo beside the headline, four dish photos, one dark story band, then the practical parts |

## 4. Site map and sections
One page, plus a not-found page in the build. The order is promise, offer, proof, next step.

| # | Section | Job | What's in it |
| --- | --- | --- | --- |
| 0 | Demo bar | Honesty | "Demo project by JC Solutions. This café is fictional." |
| 1 | Header | Orientation | Wordmark, Menu, Our kitchen, Visit, "Book a table" text link. On phones the wordmark sits above the links, with no hidden menu. |
| 2 | Hero | Promise | Headline with one copper word, one line, live open or closed status, main button; big photo of the room running to the right edge |
| 3 | Favourites | Tempt | Four dishes with photo, name, one line and price |
| 4 | Full menu | Offer | Breakfast, Lunch, Drinks as a printed-style list; filters for vegetarian, vegan and gluten free |
| 5 | Our kitchen | Proof | Dark espresso band: three plain facts about how the food is made, beside one photo |
| 6 | Visit | Remove doubt | Hours table with today marked, address, simple drawn map, good-to-know answers |
| 7 | Book a table | Next step | Date, people, time, name; confirmation on the same page |
| 8 | Footer | Close | Espresso ground: address, hours, phone, demo note |

### Behaviour
- **Open status:** worked out from the hours table in the café's own time zone (Australia/Melbourne), whatever the visitor's zone. It reads "Open until 3 pm", "Opens at 7 am tomorrow" or "Closed today, opens Tuesday at 7 am". Without JavaScript the hours table still shows.
- **Menu filters:** toggle buttons. One result count is announced to screen readers. Dishes that don't match are removed from the list, and a category with none says so.
- **Booking:** only offers dates in the next 30 days when the café is open, and half-hour times from opening to 1:30 pm. If today is chosen, past times are left out. Party size is 1 to 8; above 8 it says to call. Errors sit beside the field and keep what was typed.
- **Confirmation:** repeats the date, time and party size, then says "This is a demo, so no table was booked and nothing was sent or saved."
- **Motion:** sections rise gently once; the three logo spots land one after another on load. All off under reduced motion.

## 5. Copy (draft, for approval)

**Demo bar:** Demo project by JC Solutions. Quoll Street Café is a fictional business.

**Hero**
- Headline: Breakfast, before you've decided on lunch. ("Breakfast" in copper)
- Lead: Eggs, good bread and proper coffee on Quoll Street. From 7 am Tuesday to Friday, 8 am on weekends.
- Button: Book a table
- Beside it: See the menu

**Favourites**
- Heading: Start with these.
- Folded eggs. Soft eggs, thick sourdough, our tomato relish. $17
- Mushrooms on toast. White bean, thyme, plenty of pepper. $19
- Rice bowl. Roast carrot, tahini, a lot of herbs. $19
- Flat white. Two shots, and no lecture about them. $5
- Link: See the full menu

**Our kitchen**
- Heading: Most of it starts here.
- We bake the sourdough overnight, so the first loaf is out before the door opens.
- We make the relish, the granola and the hot sauce ourselves.
- The menu is short and changes with the season. If something runs out, it's off for the day.

**Menu heading:** What's on
Note under the menu: Tell us about allergies when you order. Our kitchen handles nuts, dairy, eggs and wheat.

| Breakfast (until 11:30) | Price | Tags |
| --- | --- | --- |
| Folded eggs, sourdough, tomato relish | $17 | V |
| Mushrooms on toast, white bean, thyme | $19 | VG |
| Bacon and egg roll, house hot sauce | $14 | |
| Granola, poached pear, yoghurt | $15 | V |
| Potato hash, greens, poached egg | $20 | V, GF |

| Lunch (from 11:30) | Price | Tags |
| --- | --- | --- |
| Chicken sandwich, pickles, slaw | $18 | |
| Pumpkin soup, seeded toast | $16 | VG |
| Rice bowl, roast carrot, tahini, herbs | $19 | VG, GF |
| Steak sandwich, onion jam | $24 | |

| Drinks (all day) | Price | Tags |
| --- | --- | --- |
| Flat white, latte, cappuccino | $5 | V, GF |
| Filter coffee | $5.50 | VG, GF |
| Pot of tea | $5 | VG, GF |
| Hot chocolate | $5.50 | V, GF |
| Ginger and lemon soda | $6 | VG, GF |

V is vegetarian, VG is vegan, GF is gluten free. A VG dish also shows under the V filter.

**Visit**
- Heading: Find us on the corner.
- Address: 12 Quoll Street, Tarnbrook VIC (fictional)
- Phone: (03) 5550 0142 (sample number, see section 9)
- Hours: Monday closed. Tuesday to Friday 7 am to 3 pm. Saturday and Sunday 8 am to 3 pm. Kitchen closes at 2:30 pm.
- Dogs? Yes, at the outside tables. There's a water bowl by the door.
- Prams? Yes. The entrance is flat and there's room by the window.
- No booking? Walk in. We keep half the tables free.

**Book a table**
- Heading: Save yourself a table.
- Line: Pick a day and we'll have it ready.
- Fields: Date, People, Time, Name
- Button: Book this table
- Success: Table for [people], [day] at [time]. See you then, [name].
- More than 8: For more than 8 people, call us on (03) 5550 0142 and we'll push tables together.

The square brackets in the success line are filled in from the form.

## 6. Image plan
Real photos are the right choice for a real café. For this fictional one, use **generated stand-ins of food and the room, with no people or hands** (the design rules don't allow AI-generated people). Service: Nano Banana (Gemini), the same as the portfolio.

Add this to every prompt:
`Warm low morning sun from the left casting soft leaf shadows, honest food and interior photography, 50mm lens, cream plaster walls, dark walnut timber, speckled stoneware, espresso brown and roasted copper tones, a little olive green from real plants. Slightly imperfect, with crumbs and used cutlery. No people, no hands, no text, no signs, no logos, no brand names, no flying splashes, no glow.`

| File | Purpose | Ratio | Prompt |
| --- | --- | --- | --- |
| `hero-room.webp` | Hero, sells the place | 5:4 | A small corner café just before opening: dark walnut tables and curved wooden chairs, a timber and stone counter with an espresso machine, black pendant lamps, a potted olive tree, long window light across a cream wall. |
| `dish-eggs.webp` | Favourites | 4:5 | Folded eggs on thick sourdough with tomato relish on a speckled plate, three-quarter view, dark timber table. |
| `dish-mushrooms.webp` | Favourites | 4:5 | Roasted mushrooms and white bean on toast with thyme on a speckled plate, three-quarter view, dark timber table. |
| `dish-rice-bowl.webp` | Favourites | 4:5 | A stoneware bowl of rice, roast carrot, tahini and green herbs, three-quarter view, dark timber table. |
| `drink-flat-white.webp` | Favourites | 4:5 | A flat white with simple latte art in a speckled stoneware cup and saucer, three-quarter view, dark timber table. |
| `kitchen-bread.webp` | Our kitchen, shows the work | 3:2 | A floured walnut bench early in the morning, five dark-crusted sourdough loaves cooling on a wire rack, a dough scraper and a linen cloth beside them, deep shadows. |

The four Favourites need the same angle, table and light, so generate them in one session. The dish names must match the menu below them.

Drawn in code as SVG: wordmark and spots, street map, favicon, share image.

## 7. Asset checklist
- [ ] Jeremiah: generate the six photos with the prompts above, or say if Claude should do it. Until then the mockup shows labelled placeholders at the right sizes.
- [ ] Jeremiah: approve the name, the copy and the menu.
- [ ] Jeremiah: the final portfolio address, for the "by JC Solutions" link. It isn't live yet.
- [ ] Nothing is needed from a client.

## 8. Tech and deploy
- **Mockup PR:** plain HTML, CSS and JS in `mockups/cafe-website-<date>/`, with every section and the working filters, open status and booking form.
- **Build PR:** a Next.js app (App Router, TypeScript) in `demos/cafe-website/`, with the same layout as `site/`: `app/`, `components/` by atomic level, `content/`, `lib/`. `site/` isn't touched.
- **Tokens:** generated from the design system. The three demos share one script, `demos/scripts/tokens.mjs`, which takes the design system's name (`coffee-shop` here).
- **No backend:** the form checks its fields and shows the confirmation in the browser. Nothing is sent or stored.
- **Hosting later:** its own Vercel project with the root directory set to `demos/cafe-website`. Nothing is deployed until Jeremiah says so.
- **Search:** the demo is set to `noindex` and has no business structured data, so a made-up café never shows up in Google as a real one. Page titles end in "(demo)".
- **Tracking:** on a real café site, a completed booking would be the Google Analytics event to count. In the demo, analytics stays off unless an ID is set, and the useful number is clicks through to JC Solutions.

## 9. Real vs placeholder

| Item | Status |
| --- | --- |
| Business name, suburb, address, hours, menu, prices | Fictional, final once approved |
| All copy | Draft |
| Phone (03) 5550 0142 | Placeholder. Chosen from a range believed to be reserved for fiction; check it against the ACMA list before the build. Shown as plain text, not a call link |
| Six photos | Placeholder until generated; then generated stand-ins, listed as such in the README |
| Logo, map, share image | Real, drawn for the demo |
| Booking form | Demo only, sends nothing |
| Link to JC Solutions | Placeholder until the portfolio is live |
| Reviews, ratings, awards, customer numbers | None, and none will be added |

## 10. Case study
This demo is shown in the portfolio's Work section as a case study: a Work card that opens its own page, with a link to try the demo.

**Card:** A café site that answers "are you open?" first. Label: "Demo case study · Custom Website".

**Page copy (draft, for approval)**
1. **Note at the top:** This is a demo project for a fictional business, made to show how I work.
2. **The problem:** People nearby check a café on their phone and give up when they can't find the hours, the menu or a way to book.
3. **The goal:** Get someone from "where should we eat?" to a booked table on one page.
4. **What I decided, and why:**
   - Open or closed comes first, worked out from the hours table, because it's the first thing people check.
   - The menu is real text with prices and dietary filters, not a PDF, so it's easy to read on a phone and Google can read it on a real site.
   - Booking takes four fields on the same page, so there's no new site to learn.
5. **What I built:** screenshots of the finished build. Hero with open status on a phone; menu with a filter on; booking confirmation. Button: Try the demo
6. **How we'd measure it:** Table bookings per week, counted in Google Analytics.
7. **What would come next with a real client:** Connect the form to the café's booking system or inbox, use real photos, set up the Google business listing.
8. **Last button:** Get a free estimate

**Rules**
- The card always says "Demo case study", and the page says the business is fictional before anything else.
- No results section, client quote or before-and-after numbers, because there was no client. "How we'd measure it" takes that place.
- The plan, mockup and build PRs are the record behind the page. If the build changes a decision, the case study copy changes with it.

**Where it's built:** the page lives in `site/`, so it gets its own PR after this demo's build PR is merged. All three case studies share one page template.

## 11. Open questions
Each has a default, so none of them blocks approval.
1. Who generates the six photos? **Default:** Jeremiah, with the prompts above.
2. Is Australia the right setting? **Default:** yes, because it's one of the portfolio's main markets.
3. Where should the case study live? **Default:** its own page in the portfolio, such as `/work/cafe-website`, opened from the Work card.
