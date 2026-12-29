# portfolio · 2026-12-29

- **Plan:** `ai/plans/portfolio.md` (approved 2026-12-29).
- **Design system:** `ai/design-systems/portfolio-v2`. The app (`site/`) still reads `ai/design-systems/portfolio` until this mock-up is approved and built.
- **Files:** `index.html`, `styles.css`, `script.js`. Open `index.html` in a browser. Fonts (Inter, Inter Tight) load from Google Fonts.
- **What:** navy, white and orange, with orange used only on the main button. Sections: Hero, Services, Work, How it works (a roadmap that draws as you scroll; each milestone's image of the developer and client pops up when the marker reaches it), FAQ ×4, About and contact, Closing.
- **Motion:** 400 to 600ms, IntersectionObserver reveals, and a scroll-driven roadmap path. With `prefers-reduced-motion`, everything is shown at once with no movement.
- **Placeholders:**
  - The estimate chat opens a placeholder dialog.
  - Calendly, email and LinkedIn links show a "placeholder" toast.
  - The work images, the five milestone images and the photo are labelled placeholders (Nano Banana prompts are in the plan), and the projects are examples.
  - All copy is draft.
- **Checked** at 1440, 1280 and 390 wide, plus with reduced motion:
  - no console errors
  - no sideways scroll
  - all sections reveal
  - the roadmap lights 3 of 5 steps mid-scroll and all 5 plus the finish at the end
  - the estimate dialog opens
  - navy text on orange gives 4.64:1 contrast
