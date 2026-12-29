<!--
  Snapshot of the "Portfolio design system rules" doc (rev 15, exported 2026-12-29).
  The doc stays the source of truth: re-export it here when it changes.
  Private links were reduced to their names.
-->

# Portfolio design system rules

Dec 17, 2026 · @Jeremiah Caballero

> **Guiding line: professional and cool.** Every page, graphic and slide should feel like both, in Jeremiah’s words (Dec 18, 2026).
>
> - **Professional:** a clear offer in the first screen, real proof close by, easy contact from every section, plain prices, nothing gimmicky.
> - **Cool:** confident, oversized type; his own intro video up front, shot like a filmmaker would; small, tasteful motion; sharp details like hairlines, numerals and precise arrows.
>
> When the two pull apart, professional wins: a client has to understand the offer before style can impress them.

These rules keep every page, social graphic and slide looking like one person made it. They are built on the Editorial direction (serif headlines on warm paper, numbered service rows) in the Figma file "Portfolio homepage directions" (private), with every value read from its desktop and mobile frames. Editorial is a recommendation, not a final pick: if you choose Trusted navy or Warm studio instead, swap the colour and type tokens and keep the rest.

The coded preview follows these rules and the visual direction in section 7b. Background on positioning lives in the the Portfolio website design plan (private).

## 1. Principles

The site should read like a well-set printed page from a calm, senior expert: warm paper, ink type, thin rules and a lot of space.

1. **Result first, then me.** Every section leads with what the client gets.
2. **Hierarchy by type and rules, not boxes.** Size, italics and 1px lines do the work that cards and shadows do elsewhere.
3. **One accent, used rarely.** Forest green marks links, step numbers and the one or two words that matter. Under 5% of any screen.
4. **Numbered and ruled.** Sections carry a label like (01) Services; items are numbered 01, 02, 03 and split by hairlines.
5. **Real over generic.** Real photos, real screenshots, real numbers. Anything unfinished is marked \[like this\].

### What keeps it from looking AI-made

Never use any of these:

- Gradient blobs, mesh gradients, glows, neon or glassmorphism
- Emoji, sparkle or star icons, generic 3D icons or icon-in-a-circle feature lists
- Three identical cards in a row with icon, title and two lines
- Drop shadows, floating cards, rounded-everything
- Stock photos (handshakes, people pointing at laptops) or AI-generated people
- Everything centred; more than one accent colour
- Filler copy: “cutting-edge”, “seamless”, “elevate”, “unlock”, “leverage”, “robust”, “in today’s digital world”, “take your business to the next level”

## 2. Colour tokens

About 80% of any screen is paper and ink; the accent stays under 5%. No pure white, no pure black, and no new colour without adding a token here.

| Token | Hex | Use |
| --- | --- | --- |
| paper | #F6F3EE | Page background |
| paper-2 | #EEE9E0 | Alternate section band (How I work) |
| sand | #E4DED3 | Image placeholders, quiet panels |
| rule | #D8D1C4 | Hairlines on paper. Decoration only, never text or field borders |
| ink | #17150F | Text, primary button, closing section, strong rules |
| ink-2 | #6B655A | Secondary text: meta, captions, descriptions, field borders |
| accent | #1F4D3F | Links, italic emphasis words, step numbers, focus ring |
| accent-on-ink | #9CC7B6 | Italic emphasis and focus ring on ink backgrounds |
| muted-on-ink | #B8B1A3 | Secondary text on ink. Never on paper |
| faint-on-ink | #8A8376 | Small print on ink only (copyright line) |
| line-on-ink | #3A362E | Dividers on ink |
| error | #A3341F | Form errors only |

## 3. Typography

Two families only: **Newsreader** (serif) for headlines, numbers and quotes, and **Inter** for body, labels and buttons. Both are free on Google Fonts.

| Style | Desktop (size / line height / tracking) | Mobile | Font | Used for |
| --- | --- | --- | --- | --- |
| display-xl | 86 / 90 / -2.5% | 42 / 45 / -2% | Newsreader Regular + Italic | Hero headline |
| display-l | 96 / 98 / -3% | 44 / 46 / -2% | Newsreader Regular + Italic | Closing call to action |
| h2 | 44 / 50 / -1.5% | 32 / 36 / -1% | Newsreader Regular | Section headings |
| h3 | 36 / 42 / -1% | 28 / 34 | Newsreader Regular | Service names |
| h4 | 32 / 38 (featured), 26 (others) | 24 / 29 | Newsreader Regular | Case study titles |
| stat | 38 | 28 | Newsreader Regular | Proof ledger numbers |
| numeral | 64 / 64 (steps), 22 (rows) | 36, 16 | Newsreader Italic | 1. 2. 3. and 01 02 03 |
| quote | 42 / 52 | 28 / 36 | Newsreader Italic | Testimonials |
| lead | 18 / 29 | 16 / 25 | Inter Regular | Hero sub-line, intro paragraphs |
| body-strong | 18 / 28 | 15 / 23 | Inter Medium | One-line service summary |
| body | 15 / 24 | 15 / 23 | Inter Regular | Descriptions |
| ui | 15 | 15 | Inter Medium; buttons Inter Semi Bold | Nav, prices, buttons |
| eyebrow | 14 (labels 12), +8%, uppercase | 11 (labels 10) | Inter Medium | Section labels, kicker lines |
| small | 13 to 14 | 12 to 13 | Inter Regular | Meta lines, footer |
| wordmark | 24 | 20 | Newsreader Medium | Your name in header and footer |

- Headlines are Newsreader Regular, sentence case, never bold, and end with a full stop. The hero and closing headlines use Newsreader Medium (see 7b).
- Emphasis is Newsreader Italic in the accent colour on one to three words, the outcome (“customers”, “hours every week”). Two emphasised phrases per screen at most.
- Inter never goes above 18px. Uppercase is for eyebrows only.
- Body lines stay under about 65 characters wide.

## 4. Spacing and grid

Spacing runs on a 4px base, and every gap or padding uses a step from this scale.

| Token | px | Typical use |
| --- | --- | --- |
| space-1 | 4 | Icon to text |
| space-2 | 8 | Label to value |
| space-3 | 12 | Text lines in a group |
| space-4 | 16 | Items in a list, button gap |
| space-5 | 24 | Row padding, mobile page margin |
| space-6 | 32 | Block to block inside a section |
| space-7 | 40 | Heading to content |
| space-8 | 56 | Mobile section padding |
| space-9 | 80 | Small section padding |
| space-10 | 96 | Medium section padding |
| space-11 | 128 | Desktop section padding |

- **Desktop:** 1440 frame, 150px side margins, 1140px content width, 12 columns with 24px gutters. Sections pad 128px top and bottom (96 to 112 for lighter ones).
- **Mobile:** 390 frame, 24px side margins, one column. Sections pad 56 to 64px.
- **Section header pattern:** the label “(01) Services” sits in columns 1 to 3, the heading in columns 4 to 12. On mobile the label stacks above the heading.
- **Rows** (services, ledger) pad 24px top and 28px bottom and are split by 1px rules.
- The Figma file has a few one-off gaps (6, 10, 22, 28px). Snap them to the nearest token when you build.

## 5. Radius, borders and shadows

The page is flat: no shadows anywhere, and depth comes from the paper-2 band and the ink closing section.

- **Radius:** 4px on images, video and form fields. Fully round (pill, 999px) on buttons, tags and circle arrow buttons. Nothing else is rounded.
- **Hairlines:** 1px rule (#D8D1C4) between rows and under the header on paper; 1px line-on-ink (#3A362E) on ink.
- **Strong lines:** 1px ink above the proof ledger and the selected work list, when a section needs a firmer edge.
- **Circle arrow button:** 44px circle, 1.75px ink stroke, arrow inside. Stroke turns accent on hover.
- **Shadows, glows, blur:** never.

## 6. Core components

Build new pages from these pieces before inventing anything new.

| Component | Rule | Don’t |
| --- | --- | --- |
| Header | Wordmark left with a small Inter 13 tagline; nav in Inter Medium 15; “Book a call ↗” as an accent text link on the right. Sticky, paper background, 1px rule below. | Logo icons, a hamburger on desktop, a filled button in the header |
| Primary button | Ink fill, paper text, Inter Semi Bold 15 to 16, pill, padding 15 × 22, trailing →. On ink sections: paper fill, ink text. One per view. | Gradients, icons on both sides, two primary buttons side by side |
| Text link | Accent colour, 1px underline offset 3px; → for next step, ↗ for another page or site. | Coloured text without an underline in body copy |
| Service row | Numeral 01 (Newsreader Italic 22) · name (h3) · summary (body-strong) + details (body, ink-2) · “From $\[price\]” (Inter Medium 16) · circle arrow. Rows split by rules. | Icon cards, “Most popular” badges |
| Proof ledger | Four columns split by rules: eyebrow label over a Newsreader stat (9 years, Tech lead). | Animated counters, icons beside numbers |
| Case study card | Image at 4px radius (sand placeholder until real) · title (h4) · meta line “type · stack” (Inter 14, ink-2) · “Result: …” (Inter Medium 14). One featured full width, then two half width. | Three equal cards, hover zoom, “View project” overlays |
| Process step | Numeral “1.” (Newsreader Italic 64, accent) · title (Newsreader 24) · body (Inter 15). Four across on desktop, stacked on mobile. | Connecting arrows, circled icons |
| Testimonial | Centred Newsreader Italic 42 quote; eyebrow attribution “\[Name\], \[Role\], \[Company\]”. | Star ratings, avatars from stock, made-up quotes |
| Closing CTA | Ink section; display-l headline in paper with one accent-on-ink italic phrase; paper button; small italic note (direct client offer). | A second accent colour, background images |
| Footer | On ink: wordmark, links in Inter 14 muted-on-ink, line-on-ink rule, © line in faint-on-ink. | Social icons in colour, newsletter popups |
| Form | Label above (Inter Medium 14, ink); field 48px high, paper fill, 1px ink-2 border, 4px radius, Inter 16; help text Inter 14 ink-2; error text and border in error colour with a message that says how to fix it. | Placeholder-only labels, rule-coloured borders, red-only error signals |

## 7. Imagery and video

Your filmmaking is the edge, so every image and clip should look shot, not sourced.

- **Photos:** your own, natural light, one warm grade that matches the paper tone. Hero portrait 4:5; working shots 3:2.
- **Screenshots:** real product screens at 16:10, on a sand background or in a plain, thin device frame, 4px radius. Blur client data.
- **Placeholders:** a sand block with Inter Medium 14 ink-2 text saying what goes there.
- **Icons:** arrows (→ ↗) only. If a page truly needs more, use Lucide line icons at 1.5px stroke in ink.
- **Intro video:** 60 to 90 seconds, 16:9, same warm grade, captions on, a poster frame showing your face, a round paper play button. No autoplay with sound. Caption underneath in Newsreader Italic 17, ink-2.
- **Never:** stock photos, AI-generated people, illustrations, decorative patterns.

## 7b. Visual direction: professional and cool

Chosen on Dec 18, 2026, at Jeremiah’s word. It comes from what the sample websites had in common when Pinterest was searched for professional, cool website designs on Dec 18, 2026 (about a dozen designs on the first screen, before a sign-in wall). It replaces the luxury layer, which he dropped the same day. The tokens above stay the same.

| Element | Rule | Don’t |
| --- | --- | --- |
| Hero | Light paper ground. Headline on the left across about 7 columns; the intro video on the right as a framed 16:9 still with a round play button. The whole hero fits the first screen of a laptop. | Full-screen dark photo heroes, text over busy images |
| Headline type | Hero and closing headlines are Newsreader Medium, large and tight (display-xl, -3% tracking), with one or two italic words in the accent. At most four lines on desktop. This overrides Regular for those two headlines in section 3. | Thin, airy serif; giant all-caps grotesk |
| Proof under the headline | A strip of 3 project thumbnails directly below the hero (16:10, 4px radius, name and type under each), linking to the case studies. | Logos or numbers you can’t back up |
| One bold colour block | One solid forest green panel per page, used for the direct client offer. Paper text, no image. | More than one coloured band |
| Screens in pairs | App case studies show a desktop screen with a phone screen overlapping its lower right corner. The pair counts as one image. | Tilted floating mockups, 3D devices |
| Header | Sticky paper bar with a hairline from the first screen. | Header over a photo |
| Dark areas | Only the closing contact section and the footer are ink. | Alternating dark and light bands |
| Motion | Small and purposeful: hero text fades up once (600ms); section headings rise 12px and fade in once as they enter the view; arrows slide 4px and hairlines darken on hover. All of it turns off under reduced motion. | Parallax, cards flying in one by one, hover zoom on images, autoplaying video with sound |
| Details | Flat and sharp: hairlines, numbered cards, precise arrows, 4px radius on media and fields. | Glow, glass cards, neon on black, 3D blobs (the most AI-made looks in the samples); large 16 to 24px rounded cards |

Tone stays plain and first person: no “exclusive”, “elite” or hidden prices, and prices show as “From $\[price\]”.

## 8. Voice and copy

Write as you, in the first person, to a business owner who wants a result, not a tech stack.

- Lead with the client’s outcome, then how you get there: “I build websites and business apps that bring you customers.”
- Short sentences, plain words, specific numbers (“9 years”, “30 days of care”), never vague claims.
- Headlines carry one idea, in sentence case, ending with a full stop.
- Buttons say the action and what they get: “Book a free 20-minute call”, not “Get started” or “Submit”.
- Keep the tech stack to meta lines and case studies.
- Confident, never cheap: no “affordable”, “cheap” or “best”; show “From $\[price\]” plainly.
- Unfinished content is marked in \[square brackets\] so nothing fake ships.
- The filler words listed in section 1 are banned everywhere.

## 9. Accessibility

Every text pairing below passes WCAG AA; anything not on this list needs checking before use.

| Text on background | Contrast | Allowed for |
| --- | --- | --- |
| ink on paper | 16.5:1 | All text |
| ink-2 on paper | 5.2:1 | All text |
| ink-2 on sand | 4.3:1 | 18px and up, or 14px bold and up |
| accent on paper | 8.7:1 | All text, links, focus ring |
| error on paper | 6.2:1 | Error messages |
| paper on ink | 16.5:1 | All text |
| accent-on-ink on ink | 9.8:1 | Emphasis, focus ring |
| muted-on-ink on ink | 8.6:1 | All text |
| faint-on-ink on ink | 4.9:1 | Small print |
| rule on paper | 1.4:1 | Decoration only, never text or borders |

- **Focus:** 2px outline in accent, 2px offset, on every link, button and field (accent-on-ink on dark sections). Never remove it.
- **Targets:** buttons and tap areas at least 44 × 44px.
- **Sizes:** body text never below 15px; 10 to 12px only for uppercase eyebrows.
- **Structure:** one h1 per page, headings in order, alt text on every image that carries meaning, captions on video.
- **Motion:** fades of 200 to 300ms only, switched off under prefers-reduced-motion.

## 10. Using the rules beyond the website

The same tokens apply to everything with your name on it; only the canvas changes.

| Format | Canvas | Margins | Headline | Body |
| --- | --- | --- | --- | --- |
| Social post | 1080 × 1350 (4:5) or 1080 × 1080 | 64px | Newsreader 72 to 96, one italic accent phrase | Inter 28 to 32 |
| Carousel | 1080 × 1350, numbered 01/05 bottom right | 64px | Newsreader 64 to 80 | Inter 28 |
| Slide | 1920 × 1080 | 120px | Newsreader 72 | Inter 28 minimum |
| Video thumbnail | 1280 × 720 | 48px | Newsreader 88, three to five words | None |

- Paper background by default; ink for section breaks, quotes and the final call to action.
- One idea per post or slide. Wordmark in Newsreader Medium, bottom left.

### Checklist before anything ships

- [ ] Only token colours, and the accent covers under 5% of the view
- [ ] Only Newsreader and Inter, at sizes from the type table
- [ ] Spacing snaps to the scale; no shadows; radius is 4px or pill
- [ ] No item from the “looks AI-made” list
- [ ] Copy is first person, outcome first, no filler words
- [ ] Every text pairing is on the contrast list
- [ ] Placeholders are marked in \[brackets\]

## 11. CSS variables

Paste this into the site’s global stylesheet, or a Tailwind theme, as the single source of truth.

```css
:root {
  /* Colour */
  --paper: #F6F3EE;
  --paper-2: #EEE9E0;
  --sand: #E4DED3;
  --rule: #D8D1C4;
  --ink: #17150F;
  --ink-2: #6B655A;
  --accent: #1F4D3F;
  --accent-on-ink: #9CC7B6;
  --muted-on-ink: #B8B1A3;
  --faint-on-ink: #8A8376;
  --line-on-ink: #3A362E;
  --error: #A3341F;

  /* Type */
  --font-serif: "Newsreader", Georgia, serif;
  --font-sans: "Inter", system-ui, sans-serif;
  --text-display-xl: clamp(2.625rem, 6vw, 5.375rem); /* 42 to 86 */
  --text-display-l: clamp(2.75rem, 6.7vw, 6rem);     /* 44 to 96 */
  --text-h2: clamp(2rem, 3.1vw, 2.75rem);            /* 32 to 44 */
  --text-h3: clamp(1.75rem, 2.5vw, 2.25rem);         /* 28 to 36 */
  --text-h4: clamp(1.5rem, 2.2vw, 2rem);             /* 24 to 32 */
  --text-lead: 1.125rem;   /* 18 */
  --text-body: 0.9375rem;  /* 15 */
  --text-ui: 0.9375rem;    /* 15 */
  --text-small: 0.875rem;  /* 14 */
  --text-eyebrow: 0.875rem;
  --tracking-eyebrow: 0.08em;
  --tracking-display: -0.025em;

  /* Space (4px base) */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 40px; --space-8: 56px;
  --space-9: 80px; --space-10: 96px; --space-11: 128px;

  /* Layout */
  --content-max: 1140px;
  --gutter: 24px;
  --page-margin: clamp(24px, 10.4vw, 150px);

  /* Shape */
  --radius-media: 4px;
  --radius-pill: 999px;
  --border-hair: 1px solid var(--rule);
  --border-strong: 1px solid var(--ink);
  --focus-ring: 2px solid var(--accent);
  --focus-offset: 2px;
}
```
