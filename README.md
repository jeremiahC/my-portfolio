# Jeremiah Caballero · portfolio

One-page portfolio site built with Next.js (App Router) and TypeScript, ready for Vercel.
It follows the private preview and the **Portfolio design system rules**, whose guiding line is
"professional and cool" (section 7b): a light hero with a bold Newsreader Medium headline and the
intro video as a framed 16:9 still beside the call button, a plain sticky paper header, a strip of
three projects under the hero, one forest green panel for the direct-client offer, numbered project
cards with a desktop and phone pair for app screens, and small hover and scroll-in motion that turns
off under reduced motion. Only the closing section and footer are dark.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| Path | What |
| --- | --- |
| `content/site.ts` | **All copy, prices, links, FAQ, placeholders.** Edit here. |
| `app/globals.css` | Design tokens (rules section 11) and all styles |
| `app/page.tsx` | The one page, section by section |
| `components/` | Header, framed intro video, scroll-in reveal, contact form, AI demo, work mockups |
| `app/api/contact/route.ts` | Contact form endpoint |

## Placeholders still to fill (everything in `[brackets]`)

- Prices, care plan price and the 15% direct-client offer (`[draft]`)
- FAQ answers (`[Draft answers, check before launch.]`)
- Hero still and intro video: put files in `public/` and set `site.hero.still`, `site.hero.video`, `site.hero.captions`
- Portrait: `site.portrait`
- Projects shipped number, case study results, years, real screenshots and case study pages (cards link to the contact form for now)
- Intro video length (`site.hero.videoLength`)
- Testimonial quote and attribution
- Booking link (`site.bookingUrl`), profile links and email (`site.links`), call hours
- Live AI assistant demo

Before launch, search the project for `[` — nothing in brackets should ship.

## Environment variables

Copy `.env.example` to `.env.local` (and set the same in Vercel → Project → Settings → Environment Variables).

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_LIVE` | Leave `false` until launch is approved. While false, every page sends `noindex` and `robots.txt` disallows crawling. |
| `NEXT_PUBLIC_SITE_URL` | Public URL for canonical and social links. |
| `CONTACT_WEBHOOK_URL` | Where the form posts its JSON (Zapier, Make, Formspree, Slack…). Without it the form tells visitors it isn't connected yet, so nothing is lost silently. |

## Deploying to Vercel (only after Jeremiah's yes)

1. Import the GitHub repo in Vercel; the Next.js preset needs no changes.
2. Set the environment variables above.
3. Flip `NEXT_PUBLIC_SITE_LIVE=true` only when the placeholders are filled and launch is approved.
