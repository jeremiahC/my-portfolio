# Design rules (every build)

These rules apply to every site, whatever the industry. Each industry's design system in `ai/design-systems/<industry>/` sets the look (tokens, components, voice) on top of them. A design system may override a rule marked **default**; it never overrides the others.

## 1. Order of priority

1. The client's request for this build.
2. These shared rules.
3. The chosen design system (`tokens.json`, `components.md`, `notes.md`).
4. The design system's `references/`.

When looks and clarity pull apart, clarity wins: a visitor has to understand the offer before the style can impress them.

## 2. Principles

- **Offer first.** The first screen says what the business does for the visitor and gives one clear next step.
- **Real over generic.** Real photos, real screenshots, real numbers, real quotes. Anything unfinished is a placeholder (section 8), never invented.
- **Hierarchy by type and space**, not boxes and decoration.
- **Sparse.** Fewer sections done well beat many thin ones. Cut what has no real content yet.
- **One accent colour**, used rarely (**default:** under 5% of a screen).

## 3. What makes a site look AI-made (never)

- Gradient blobs, mesh gradients, glows, neon, glassmorphism
- Emoji, sparkle or star icons, generic 3D icons, icon-in-a-circle feature lists
- Three identical cards in a row with icon, title and two lines
- Drop shadows, floating cards, rounded-everything (**default:** radius 4px on media and fields, pill on buttons)
- Stock photos (handshakes, people pointing at laptops), AI-generated people
- Everything centred; more than one accent colour
- Filler copy: "cutting-edge", "seamless", "elevate", "unlock", "leverage", "robust", "in today's digital world", "take your business to the next level"

## 4. Tokens

- Use only values from the design system's `tokens.json`. No new colour, size or space without adding a token there first.
- No pure white or pure black text grounds unless the design system defines them.
- **Default:** spacing on a 4px base; two type families at most.

## 5. Layout

- **Default:** 1140px content width, 12 columns with 24px gutters on desktop; one column with 24px margins on mobile.
- Body lines stay under about 65 characters.
- One primary button per view. Buttons say the action and what the visitor gets ("Book a free 20-minute call", not "Get started" or "Submit").
- Easy contact from every section: a header link and a contact section at the end.

## 6. Accessibility

- Every text and background pairing passes WCAG AA; list the checked pairings in the design system's `notes.md`.
- Focus: visible 2px outline with 2px offset on every link, button and field. Never remove it.
- Tap targets at least 44 × 44px. Body text never below 15px.
- One h1 per page, headings in order, alt text on meaningful images, captions on video.
- Motion is small, plays once, and turns off under `prefers-reduced-motion`. No autoplay with sound, no parallax.

## 7. Copy

- Lead with the visitor's outcome, then how you get there. Short sentences, plain words, specific numbers.
- Headlines carry one idea, in sentence case.
- Show prices plainly ("From $[price]") when the business has them. No "cheap", "affordable" or "best".
- No filler words (section 3).

## 8. Placeholders

- Mark anything unfinished in `[square brackets]` in the content file.
- Hide placeholders on the rendered page; lines that are only a placeholder don't render.
- Search for `[` before launch: nothing in brackets ships.

## 9. Code and output

- Code follows `ai/rules/coding-rules.md`: DRY, KISS and atomic design for the app (`site/`); basic HTML, CSS and JS for mock-ups.
- Every mock-up is plain HTML, CSS and JS in `mockups/<site>-<YYYY-MM-DD>/`, with a `README.md`. Mock-ups are strictly HTML: no screenshots stored there.
- Check the build at 1440, 1280 and 390 wide and against `ai/rules/checklist.md` before calling it done.
