# site/: the JC Solutions website

One-page site built with Next.js (App Router) and TypeScript, ready for Vercel. It is the
approved mockup (`../mockups/portfolio-2026-12-29/`) built from the approved plan
(`../ai/plans/portfolio.md`) with the `portfolio-v2` design system. The page includes:

- a glass navbar whose JC logo writes itself
- a navy hero with building blocks that stack on load
- services
- example work
- a "How it works" roadmap that draws as you scroll, with a milestone image that pops up at each step
- an FAQ
- an About section with a line-art portrait that draws itself
- a navy closing section

Every animation honours `prefers-reduced-motion`, and nothing is hidden without JavaScript.

## Run it

From this folder (or use the scripts in the repo root):

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # type check
```

## Where things live

| Path | What |
| --- | --- |
| `content/site.ts` | **All copy, prices, links and FAQ.** Edit here. |
| `content/art.ts` | Line-art data: the logo strokes and the portrait strokes |
| `app/tokens.css`, `lib/tokens.ts` | Generated from `../ai/design-systems/portfolio-v2/tokens.json` (`npm run tokens`; runs before `dev` and `build`). Don't edit. |
| `app/globals.css` | All styles, using only the tokens |
| `app/page.tsx` | The page: organisms in the OnePage template, plus JSON-LD |
| `app/layout.tsx` | Fonts (next/font), metadata, theme colour, optional Google Analytics |
| `app/opengraph-image.tsx`, `app/robots.ts`, `app/sitemap.ts` | Social image, robots and sitemap |
| `public/images/` | Milestone images and the portrait (WebP); `public/icon.svg` is the favicon |
| `lib/` | `env` (live flag, site URL), `analytics` (GA events), `motion` (reduced motion), `structured-data` (JSON-LD) |

### Components (atomic design, see `../ai/rules/coding-rules.md`)

| Level | Components |
| --- | --- |
| Atoms | `Logo`, `LogoWrite`, `EstimateButton`, `SiteLink`, `Eyebrow`, `PlaceholderLabel`, `BuildingBlocks`, `WorkArt` |
| Molecules | `Wordmark`, `SectionHead`, `ServiceCard`, `WorkCard`, `Milestone`, `FaqItem`, `HeroArt`, `Roadmap`, `Portrait` |
| Organisms | `Header`, `Hero`, `Services`, `Work`, `HowItWorks`, `Faq`, `About`, `Closing`, `Footer`, `EstimateDialog`, `Toast` |
| Templates | `OnePage` (skip link, header, main, footer, dialog, toast), `Reveal` (scroll-in) |
| Page | `app/page.tsx` |

## Placeholders still to fill

- **Estimate chat:** the "Get a free estimate" buttons open a placeholder dialog.
- **Links:** set `site.links.booking` (Calendly), `site.links.email` and `site.links.linkedin` in `content/site.ts`. Until then each one stays a link that shows "Placeholder: the … goes here" when clicked.
- **Work:** the three cards are example projects with line-art placeholder images (`example: true`).
- **Copy:** all copy, prices and times are draft until signed off.

## Environment variables

Copy `.env.example` to `.env.local` (and set the same in Vercel → Project → Settings → Environment Variables).

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_LIVE` | Leave `false` until launch is approved. While false, every page sends `noindex` and `robots.txt` disallows crawling. |
| `NEXT_PUBLIC_SITE_URL` | Public URL, for canonical, sitemap, structured data and social links. |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics 4 ID. Sends `estimate_open`, `book_call_click` and `contact_click` events (the plan's success metric is inquiries). |

## Deploying to Vercel (only after Jeremiah's yes)

1. Import the GitHub repo in Vercel and set **Root Directory** to `site`. The Next.js preset needs no other change.
2. Set the environment variables above.
3. Set `NEXT_PUBLIC_SITE_LIVE=true` only when the placeholders are filled and the launch is approved. Then add the site to Google Search Console.
