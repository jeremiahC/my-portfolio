# Portfolio site plan

Status: **approved** by Jeremiah on 2026-12-29. Source: the Claude Doc "Portfolio site plan" (rev 7); the doc stays the source of truth.
Design system: `ai/design-systems/portfolio-v2/`. Mockup: `mockups/portfolio-2026-12-29/`.
Items marked (default) were Claude's picks for him to check.
Updated 2026-12-29 (evening) from his mockup review: brand, logo, glass navbar, hero copy and art, real milestone images, About portrait, tighter spacing.

## Problem and goal
- **Who it's for:** small businesses in Australia, the US and other English-speaking countries that want to grow, plus non-technical startup founders who need a prototype. Only work he can handle solo.
- **Problem:** they aren't found online (Google and AI search), so they lose sales, and their internal operations (like inventory) run on messy tools.
- **Goal:** turn visitors into qualified inquiries.
- **Main action:** "Get a free estimate" button. It opens a short AI chat that asks about the project, gives a rough price range, then ends with his Calendly link. A small "Book a call" link stays for people who are already sure.
- **Success metric:** about 8 to 10 good inquiries a month (estimate of a load he can manage solo).

## Brand
- **Name:** JC Solutions (by Jeremiah Caballero).
- **Logo:** a "JC" monogram in one pen stroke with an orange dot. In the header it writes itself once on load (about 1.5 s), then the dot pops in like a pen tip finishing; the footer logo stays still. With reduced motion it shows drawn.

## Story and tone
- **Story:** results first, not him. Headline: "Websites and apps that grow your business." Lead: "Websites that bring you customers, prototypes that prove your idea, and apps that replace messy spreadsheets. No tech skills needed." (draft copy)
- **Tone:** calm, reliable, full of ideas. These guide how the copy sounds; they aren't written on the site.

## Design
- **Look:** professional, strong first impression, sparse and uncluttered, with tight, even spacing.
- **Navbar:** a floating glass pill (frosted navy, blurred backdrop, thin light border) over the hero; solid navy where blur is not supported.
- **Colours:** navy #0B1F3A for headlines and a bold hero; white #FFFFFF background; orange #EA580C on the main button, plus small accents (the logo dot, one hero block, image details).
- **Fonts:** a clean bold sans for headlines, Inter for text (default).
- **Images:** line art with lots of empty space, thin navy outlines, small orange accents and soft orange offset shadows, no fill.

## Motion
Smooth, calm animation that walks the client through how working with him goes. Motion explains the process; it never decorates.
- **Process journey ("How it works"):** a roadmap animation. It starts at a starting line; as the visitor scrolls, a navy path draws forward and a small orange marker travels along it. Each milestone flag animates as the marker reaches it (pops in, its step text slides up), until the finish line, where the "Get a free estimate" button appears. Milestones: 1. Plan (we talk through your goals), 2. Agree on what you need, 3. Build, with a look at progress each week, 4. Test together, 5. Launch, then 30 days of care. Plain words for clients, no process names like "agile" on the site. Each milestone has a line-art image of the developer and the client working together, beside its step text (below it on phones), that pops up when the marker reaches that milestone, so clients can picture each stage. With reduced motion, all images show at once.
- **Page:** sections fade and rise gently on scroll; work images and cards lift slightly on hover.
- **Main button:** a soft orange glow or arrow nudge on hover, no bouncing.
- **Feel:** slow and smooth easing (about 400 to 600 ms), nothing flashy, no spinning or glow effects.
- **Access:** respect reduced motion; visitors who turn off animation see the same content without movement.
- **Build:** mockup uses plain CSS transitions and a small IntersectionObserver script; the app can use the same approach or a light animation library (default).

## Page sections (one page)
1. **Hero:** result-led headline, a short lead, "Get a free estimate" button. No photo here. Beside the copy, a vector building-blocks illustration: navy blocks stack one by one on load and an orange block drops in last (above the copy on small screens; shown built with reduced motion).
2. **Services:** Custom Website (from $1,500), Idea to Prototype (from $900), Custom Business Apps (from $6,000 for phase one). Ballpark "starting from" prices only, no full price table; the estimate chat gives the real range. Each shows a time estimate with buffer: website live in about 2 to 3 weeks, prototype in about 2 to 3 weeks (it depends on the idea), business app phase one in about 3 months or more (3 months is the minimum). Sell the speed, not the tool (no "because AI"). Prices and times are draft.
3. **Work:** three placeholder images until he has real projects.
4. **How the estimate works:** three short steps (chat, rough price, book a call).
5. **FAQ:** about four questions.
6. **About and contact:** his line-art portrait, centred with the text, that draws itself when it scrolls into view (tap to replay; shown drawn with reduced motion), "Hi, I'm Jeremiah, the person behind JC Solutions.", a short line about him, contact.
7. **Closing button:** "Get a free estimate" again.

## Image prompts (Nano Banana in Gemini)
Colour phrase used in all three: thin navy blue outlines (#0B1F3A) with small orange accents and soft orange offset shadows (#EA580C), on a pure white background, no fill, no other colours, lots of negative space, clean and professional, 16:9.
- **Website:** minimal line art of a laptop and a phone showing a simple café website, plus the colour phrase.
- **Business system:** minimal line art of a laptop showing a simple inventory dashboard with a table and a bar chart, plus the colour phrase.
- **Prototype:** minimal line art of three phone screens showing a simple app prototype, plus the colour phrase.

Milestone images for "How it works" (generated and in the mockup as `images/plan.webp` … `launch.webp`): people working together, not devices. Add this style line to each:
`Minimal line-art illustration, thin navy (#0B1F3A) outlines on a pure white background, lots of negative space, small orange (#EA580C) accents, soft orange offset shadow behind the people, simple friendly figures with minimal facial detail, flat, no gradients, no text, 4:3.`
- **1. Plan:** A developer and a small café owner sitting across a small table with coffee, the owner talking and gesturing while the developer listens and sketches ideas in a notebook.
- **2. Agree on what you need:** The developer and a business owner standing side by side at a whiteboard with simple boxes and arrows, the owner pointing at one box and both smiling, a handshake about to happen.
- **3. Build, with a look every week:** A weekly check-in: the developer turning a screen toward the business owner who leans in with interest, the owner giving a thumbs up, a small calendar on the wall with one day circled.
- **4. Test together:** The business owner trying the new site on their phone while the developer sits beside them taking notes, both focused and relaxed, one sticky note with a tick.
- **5. Launch, then 30 days of care:** The business owner at their shop counter happily serving a customer who holds a phone showing the shop's website, the developer in the background giving a friendly wave, a small heart or wrench icon for ongoing care.

## Real vs placeholder
- **Real:** his line-art portrait, the five milestone images, the logo, services, colours, sections.
- **Placeholder:** the three work images, the Calendly link, all headline and section copy (drafts for his approval), FAQ answers, the AI estimate's price ranges.

## Tech and tracking
- **Build:** mockup first in plain HTML, CSS and JS in `mockups/`; then the Next.js app in `site/` with DRY, KISS and atomic design.
- **Hosting:** Vercel (default).
- **Tracking:** Google Analytics for button clicks and estimate chats; Google Search Console for ranking; SEO metadata and structured data for AI search.

## To-do before launch
- Buy a domain (deploy stage).
- Set up a Calendly account and swap in the real link.
- Replace placeholder images and copy as real work comes in.
- Approve this plan (done), then the mockup, then the deploy.
