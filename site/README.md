# site/: the portfolio website

One-page portfolio site built with Next.js (App Router) and TypeScript, ready for Vercel.
It follows the private preview and the **Portfolio design system rules**, whose guiding line is
"professional and cool" (section 7b), in a bold, sparse layout: a short oversized Newsreader
Medium headline with one call button beside it, one big 16:9 intro video still right under it, a
plain sticky paper header, services, one forest green panel for the direct-client offer, project
cards with a desktop and phone pair for app screens, about, four FAQ questions and the contact
form. Motion is small and turns off under reduced motion. Only the closing section and footer are dark.

## Run it

From this folder (or use the scripts in the repo root):

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| Path | What |
| --- | --- |
| `content/site.ts` | **All copy, prices, links, FAQ, placeholders.** Edit here. |
| `app/tokens.css` | Generated CSS variables from `../ai/design-systems/portfolio/tokens.json` (`npm run tokens`; runs before `dev` and `build`). Don't edit. |
| `app/globals.css` | All styles, using only the tokens |
| `app/page.tsx` | The page: organisms composed in the OnePage template |
| `components/` | Atomic design (see `../ai/rules/coding-rules.md`): `atoms/` (BookLink, Emphasis, icons), `molecules/` (SectionHead, ScreenMocks), `organisms/` (Header, Hero, Services, Offer, Work, About, Faq, Closing, Footer, IntroVideo, ContactForm), `templates/` (OnePage, Reveal) |
| `app/api/contact/route.ts` | Contact form endpoint |

## Placeholders still to fill (everything in `[brackets]`)

- Prices, care plan price and the 15% direct-client offer (`[draft]`)
- FAQ answers (`[Draft answers, check before launch.]`)
- Hero still and intro video: put files in `public/` and set `site.hero.still`, `site.hero.video`, `site.hero.captions`
- Portrait: `site.portrait`
- Case study results, real screenshots and case study pages (cards link to the contact form for now)
- Booking link (`site.bookingUrl`), profile links and email (`site.links`), call hours

Bracketed placeholders are **hidden on the page**: lines that are only a placeholder (results,
notes, labels) don't render, and bracketed bits inside real text (`[draft]`) are stripped. Set
`NEXT_PUBLIC_SHOW_PLACEHOLDERS=true` locally to see them all while filling in content. Profile
links show in the footer only once they're set. Before launch, search the project for `[`:
nothing in brackets should ship.

## Environment variables

Copy `.env.example` to `.env.local` (and set the same in Vercel → Project → Settings → Environment Variables).

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_LIVE` | Leave `false` until launch is approved. While false, every page sends `noindex` and `robots.txt` disallows crawling. |
| `NEXT_PUBLIC_SITE_URL` | Public URL for canonical and social links. |
| `CONTACT_WEBHOOK_URL` | Where the form posts its JSON (Zapier, Make, Formspree, Slack…). Without it the form tells visitors it isn't connected yet, so nothing is lost silently. |

## Deploying to Vercel (only after Jeremiah's yes)

1. Import the GitHub repo in Vercel and set **Root Directory** to `site`; the Next.js preset needs no other changes.
2. Set the environment variables above.
3. Flip `NEXT_PUBLIC_SITE_LIVE=true` only when the placeholders are filled and launch is approved.
