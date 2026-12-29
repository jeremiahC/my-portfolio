# Rallyo: plan (demo startup prototype)

Status: **draft, waiting for Jeremiah's approval** (merging this PR approves it). Written 2026-12-29.
Service shown: **Idea to Prototype**. Rallyo is a **fictional** startup made up for this portfolio demo; it is not a real client.
Design system: `design-system/` in this folder. Items marked (default) are Claude's picks for him to check.

## 1. Summary

- **The founder's idea (fictional brief):** "Small pickleball and tennis clubs still take court bookings by phone, Facebook messages and a shared spreadsheet. Players can't see what's free, and club volunteers spend their evenings answering messages. I want an app where players book a court in a few taps and the club sees the day at a glance. I'm not technical and I need something people can try before I raise money."
- **What the prototype must prove:** that a player can find a free court and book it without help, and that a club can read the day's bookings in one look.
- **Goal of the demo for JC Solutions:** show a prospective founder what they get from Idea to Prototype in about 2 to 3 weeks: a landing page that collects interest, and a clickable app they can put in people's hands.
- **Main action (landing page):** "Join the waitlist" (email only). Second link: "Try the prototype".
- **Main action (prototype):** "Book this court".
- **Success metric (the founder's):** in user tests, 8 of 10 players book a court without help in under 60 seconds. On the landing page: waitlist sign-ups. (For the portfolio itself: prospects who click from this demo to "Get a free estimate".)
- **Target users:** recreational players aged 25 to 60 in Australian suburbs who play weekly; club volunteers who run bookings. They trust clear prices, real club names and a simple confirmation they can show at the gate.

## 2. Brand

- **Name:** Rallyo (placeholder name; a quick search found no app by that exact name, but it hasn't been checked as a trademark, which is fine for a demo).
- **Personality:** quick, friendly, sporty.
- **Story:** "The court is free at 6. Tap, and it's yours."
- **Tone:** short, upbeat, plain. No hype words.
- **Logo (default):** the word "rallyo" in Bricolage Grotesque bold, lowercase, with a lime ball dot over the "o".

## 3. Design system

Full tokens in `design-system/tokens.json`; colour rules and checked contrast in `design-system/notes.md`; components in `design-system/components.md`.

| Token | Value | Use |
| --- | --- | --- |
| paper | #F7F6F1 | ground |
| sand | #ECEAE0 | app cards, quiet panels |
| ink | #13201B | text, footer |
| green | #1E5B45 | brand, primary buttons, selected |
| lime | #D7F25A | the one accent (selected slot, booked tick, logo dot) |
| text-2 | #56605B | secondary text |
| line | #DEDDD4 | hairlines |
| error | #B42318 | form errors |

- **Fonts:** Bricolage Grotesque (headings, 600 to 700) and Inter (text), both from Google Fonts (default).
- **Type:** hero clamp(2.5rem, 6vw, 4.75rem); h2 clamp(1.875rem, 3.4vw, 2.75rem); h3 1.375rem; body 1rem; UI 0.9375rem.
- **Spacing:** 4px base (4 to 128px scale).
- **Shape:** cards 16px, phone frame 44px, buttons pill, media 4px.
- **Motion:** 260 to 320ms ease-out. App screens slide in from the right going forward and back to the left going back; the "booked" tick draws once. All off under reduced motion.

This is deliberately a different look from the JC Solutions site (navy and orange), so the portfolio shows range.

## 4. Site map

Two parts, both one folder, linked to each other.

### A. Landing page (one page, funnel order)
1. **Hero (promise):** headline, lead, "Join the waitlist" button, "Try the prototype" link; the app's home screen in a phone frame beside it.
2. **The problem (why):** three short lines on how bookings work today (phone, messages, spreadsheet).
3. **How it works (proof):** three steps, each with a real screen from the prototype: pick a club and time, book in one tap, show your booking at the gate.
4. **For clubs (offer, side two):** the club's day view on a laptop frame, three plain benefits.
5. **Try it (low-risk step):** the clickable prototype embedded in a phone frame on desktop; on phones, a button opens it full screen.
6. **Waitlist (main action):** email field and button on the green band.
7. **Footer:** "Rallyo is a fictional demo built by JC Solutions" with a link back to the JC Solutions site.

### B. Clickable prototype (phone size, sample data)
1. **Home:** "Hi Sam", your next booking card, "Book a court" button, two nearby clubs.
2. **Find a court:** date strip (next 7 days), sport toggle (pickleball, tennis), list of nearby clubs with the next free time.
3. **Club and times:** club name, address line, price per hour, courts, time slot chips (free, selected, full).
4. **Confirm:** court, date, time, length (1 hour default), price, "Book this court" button. Payment is shown as "Pay at the club" in the prototype (no card form).
5. **Booked:** lime tick draws, booking code, "Add to calendar" and "Show at the gate" (a large code screen).
6. **My bookings:** upcoming and past; cancel shows a confirm sheet.
7. **Club view (desktop, one screen):** today's courts as columns, hours as rows, booked cells with player initials; tap a cell to see the booking.

State is kept in the browser (a booking made in step 4 appears in step 6 and in the club view). No accounts, no backend, no payments.

## 5. Copy (all draft, for approval)

**Landing**
- Eyebrow: "Court booking for local clubs"
- H1: "Book a court in 30 seconds."
- Lead: "See which courts are free at your club and book one in a few taps. No calls, no group chats, no spreadsheet."
- Button: "Join the waitlist" · Link: "Try the prototype"
- Problem head: "Booking a court shouldn't take a phone call."
  - "You message the club and wait for a reply."
  - "The spreadsheet says free, but someone booked it by phone."
  - "Volunteers spend their evenings answering the same question."
- How it works head: "Three taps from couch to court."
  1. "Pick your club and a time." 2. "Book it in one tap." 3. "Show your code at the gate."
- Clubs head: "One screen for the whole day."
  - "Every booking in one place, by court and hour."
  - "No double bookings."
  - "Set prices and opening hours once."
- Try head: "Try it yourself." · Line: "This is the clickable prototype. Book a court and watch it show up in the club's view."
- Waitlist head: "Be first on court." · Field: "Your email" · Button: "Join the waitlist" · Success: "You're on the list. We'll email you when Rallyo opens near you."
- Footer: "Rallyo is a fictional demo built by JC Solutions to show the Idea to Prototype service."

**Prototype**
- Home: "Hi Sam" · "Your next game" · "Book a court"
- Confirm button: "Book this court" · Booked: "You're booked." · "Show this code at the gate."
- Every sample screen carries a small "Sample data" tag.

## 6. Image plan

| Image | Purpose | Real or generated |
| --- | --- | --- |
| Phone screens in the landing page | Proof: the real product | Real: rendered from the prototype itself |
| Club view on a laptop frame | Shows the club side | Real: rendered from the prototype |
| Empty-state illustrations (3) | No bookings yet, no free courts, waitlist success | Generated, placeholder |
| Player and club avatars | Lists | Initials on sand (no photos of people) |
| Open Graph image (1200 × 630) | Link previews | Made from the hero layout at build stage |

**Nano Banana (Gemini) prompts** for the three empty states. Style line added to each: `Minimal line-art illustration, thin dark green (#1E5B45) outlines on a warm off-white background (#F7F6F1), one small lime (#D7F25A) accent, lots of negative space, flat, no gradients, no shadows, no text, no people, 1:1.`
1. **No bookings yet:** an empty pickleball court seen from above at a slight angle, a single paddle resting by the net, one lime ball on the baseline.
2. **No free courts:** a court gate with a small "full" sign hanging on it, a clock above the gate, one lime ball on the ground outside.
3. **You're on the list:** a paper envelope with a lime ball peeking out of the flap, a few small motion lines.
Avoid: people, faces, hands, logos, brand names, 3D, glow, extra colours.

## 7. Asset checklist (for Jeremiah)
- [ ] Approve the name "Rallyo" and the sport (pickleball and tennis), or swap them.
- [ ] Generate the three empty-state images with the prompts above (optional; the mockup ships with simple drawn stand-ins).
- [ ] Nothing else: every other asset is made from the prototype itself.

## 8. Tech and deploy
- **Mockup (stage 2):** plain HTML, CSS and JS in `demos/startup-prototype/mockup/`, opens from the file system. Landing page and prototype screens.
- **Build (stage 3):** Next.js app in `demos/startup-prototype/app/`, DRY, KISS and atomic design (`ai/rules/coding-rules.md`). Sample data in one file; booking state in localStorage; no backend.
- **Deploy (stage 4, only on his yes):** its own Vercel project (default), at a subdomain of his domain once he has one (for example `rallyo.[his-domain]`), so the portfolio's Work section can link to it.
- **Tracking:** Vercel Web Analytics (default) with events `waitlist_submit`, `prototype_open`, `booking_completed` and the step where people stop. This is how the founder's test metric would be read.
- **SEO:** the demo page is `noindex` so it never competes with the JC Solutions site.

## 9. Real vs placeholder

| Item | State |
| --- | --- |
| Rallyo name, idea, founder brief | Fictional (demo) |
| Clubs, addresses, prices, courts, player "Sam", bookings | Sample data, tagged on screen |
| All copy in section 5 | Draft |
| Design tokens, fonts | Draft (default), for approval |
| Logo wordmark | Draft (default) |
| Phone and club screens on the landing page | Real (rendered from the prototype) |
| Three empty-state images | Placeholder (prompts above) |
| Waitlist form | Placeholder: shows a success message, sends nothing |
| Analytics events | Planned, set up at deploy |
| Domain / subdomain | Placeholder |

## 10. Open questions
1. Is a court-booking app the right kind of prototype to show, or would he rather show a different idea (for example a booking app for a salon or a tutor)?
2. Should the demo's footer link to the JC Solutions site and the Work section link here, once both are live? (Default: yes.)
