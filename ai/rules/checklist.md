# Checklist before anything ships

Run through this for every build, then save the result in the build's `mockups/<name>-<date>/README.md`.

## Offer
- [ ] The first screen says what the business does and shows one primary button
- [ ] Contact is one click away from every section

## Design system
- [ ] Only colours, fonts, sizes and spaces from the chosen `tokens.json`
- [ ] Accent covers a small part of each screen; one accent colour
- [ ] Components follow the design system's `components.md`
- [ ] Nothing from the "looks AI-made" list in `design-rules.md`

## Content
- [ ] Copy leads with the visitor's outcome; no filler words
- [ ] No invented proof, quotes, logos or numbers
- [ ] Placeholders are in `[brackets]` in the content file and hidden on the page

## Accessibility
- [ ] Every text pairing passes WCAG AA
- [ ] Visible focus ring on every link, button and field
- [ ] Tap targets 44 × 44px or larger; body text 15px or larger
- [ ] One h1, headings in order, alt text, video captions
- [ ] Motion off under reduced motion; no autoplay with sound

## Code
- [ ] App (`site/`): no repeated markup or values (DRY), nothing more complex than needed (KISS), components in the right atomic level
- [ ] Mock-up: only `index.html`, `styles.css` and optional `script.js`; no framework or build step; opens from the file system

## Build
- [ ] The app build passes (for app changes)
- [ ] No horizontal overflow and no console errors at 1440, 1280 and 390 wide
- [ ] Mock-up saved as HTML in `mockups/<name>-<date>/` with a `README.md`
