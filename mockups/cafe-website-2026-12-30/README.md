# cafe-website · 2026-12-30

> **Demo project.** Quoll Street Café is a fictional business.

- **Plan:** `ai/plans/cafe-website.md` (approved 2026-12-30).
- **Design system:** `ai/design-systems/coffee`.
- **Open it:** `index.html` in a browser. No build step. Fonts (Newsreader, Instrument Sans) load from Google Fonts.
- **Sections:** demo bar, header, hero, favourites, our kitchen, facts row, full menu, visit, book a table, footer.
- **Working parts:**
  - Open or closed status and today's row in the hours table, using the café's time in Melbourne
  - Vegetarian, vegan and gluten free filters, which can be combined
  - Booking form that only offers open days in the next 30 days, checks each field and confirms on the page. Nothing is sent or saved.
- **Motion:** sections rise once. Off under reduced motion.

## Placeholders
- **Six photos:** each has a drawing in its place, and the footer says so. To swap one, put the file in `images/` and use the `<img>` line in the comment above the drawing. Prompts are in section 6 of the plan.
- **Phone number:** (03) 5550 0142, to check against the ACMA list of numbers reserved for fiction before the build.
- **Copy:** all draft. "Harrow Lane" and "Tarn Park" on the map are made up too.
- **"JC Solutions" in the demo bar:** plain text until the portfolio has its final address.

## Changed while building
- **Second version:** rebuilt closer to Jeremiah's references, after he said the first wasn't close enough. Full-width hero with a see-through header, text on the dish photos, a three-panel story band and a facts row. Star ratings, customer counts and social icons in the references were left out because they would be invented.
- The full menu uses three columns on desktop, one per category, instead of two. Two left a gap beside Drinks.
- The focus ring on dark areas now uses the lighter copper. Plain copper on espresso was too faint (2.42:1).

## Checklist (`ai/rules/checklist.md`)
- [x] First screen says what the business does, with one main button
- [x] Contact is one click away from every section (sticky header)
- [x] Only colours, type and spaces from `tokens.json`; one accent
- [x] Components follow `components.md`; nothing from the "looks AI-made" list
- [x] No invented proof, quotes, logos or numbers
- [x] Text pairings pass WCAG AA; visible focus ring; targets 44px or larger; body text 15px or larger
- [x] One h1, headings in order, alternative text on drawings
- [x] Motion off under reduced motion
- [x] Plain HTML, CSS and JS; opens from the file system
- [x] No sideways scroll and no console errors at 1440, 1280 and 390 wide
