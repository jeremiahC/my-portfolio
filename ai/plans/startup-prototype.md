# Pedalhand: prototype plan

**Demo project.** Pedalhand is a fictional startup, invented as a demo case study to show clients the **Idea to Prototype** service. The company, its mechanics and its prices are made up.

Status: **draft, waiting for Jeremiah's approval** (merging the plan PR approves it).
Folder: `demos/startup-prototype/`. Design system: `ai/design-systems/startup-prototype/`.
There is no founder to interview, so every answer below is Claude's pick. Change any of them in the PR.

## 1. Summary
- **The idea:** book a bike mechanic who comes to your home or work, instead of leaving the bike at a shop for days.
- **Problem it solves:** a rider with a broken bike has to get it to a shop, guess what's wrong, wait for a quote and go without the bike.
- **What the prototype is for:** letting a non-technical founder put the idea in front of real riders and investors before paying for a full app.
- **Goal:** a tester who has never seen the app books a repair without help.
- **Main action:** "Book a repair".
- **Target users:** people who ride to work and parents with family bikes. They know something is wrong, not what it's called. They care about price, time and who is coming to their home.
- **Success metric for a founder:** the share of testers who finish a booking without help.
- **What the demo proves to Jeremiah's clients:** an idea can become something you can tap through and test, with the risky questions answered first.

### What it should help the founder learn
1. Will riders pick a repair when they don't know the part's name?
2. Is a fixed price before booking enough to trust it?
3. Do riders care more about the earliest time or about choosing a mechanic?

## 2. Brand
- **Personality:** capable, quick, straight-talking.
- **Theme:** hi-vis. The accent is the yellow-green of a cycling vest, used only where you act or where something is happening now.
- **Name and logo:** wordmark "Pedalhand" with a small crank-arm mark made of one circle and one bar. Drawn as SVG.
- **Tone:** a good mechanic explaining things to someone who isn't one. No jargon without a plain description.

## 3. Design system
Full values are in `ai/design-systems/startup-prototype/tokens.json`; usage is in `components.md` and `notes.md`.

| Part | Choice |
| --- | --- |
| Colours | Near-black green `#14201B` for text, white `#FFFFFF` ground, light grey-green `#EEF2EF` second ground, hi-vis `#D3F23A` as the one accent |
| Font | Archivo throughout |
| Type | Screen titles 28 to 36px, body 16px, never below 15px |
| Spacing | 4px base |
| Corners | 8px on fields, pill on buttons, 32px on the phone frame |
| Layout | Designed at 390px. On desktop the app sits in a plain phone frame with notes beside it; on a phone it fills the screen. |

## 4. Screens and flow

```
Home → 1 What's wrong → 2 Where → 3 When and who → 4 Check → Booked
                                                              ↓
Bookings → Booking → Change time / Cancel         On the day → Repair done
```

| # | Screen | Job | What's on it |
| --- | --- | --- | --- |
| 1 | Home | Explain and start | Headline, one line, "Book a repair", next booking if there is one |
| 2 | What's wrong | Choose without jargon | Five repairs described by symptom, each with price and time |
| 3 | Where | Set the place | Address, bike type, note for the mechanic |
| 4 | When and who | Pick a slot | Seven days, times, "First available" or a named mechanic |
| 5 | Check | Confirm the facts | Repair, price, place, time, mechanic, each with "Change" |
| 6 | Booked | Reassure | What happens next, "See my booking" |
| 7 | Bookings | Find it again | Upcoming and past; empty state |
| 8 | Booking | Manage it | Details, "Change time", "Cancel booking" with a confirm step |
| 9 | On the day | Show progress | Confirmed, On the way, Working on it, Done; the tester moves it forward with "Next step (demo)" |

**Around the phone, desktop only:** the demo note, a list of screens to jump to, "Start again", and a short note on what each screen is testing. On phones the demo note is a bar above the app, with "Start again" in it.

### Behaviour
- **Back** always returns to the previous step with choices kept. Changing an answer from Check returns to Check.
- **Jumping to a screen** fills in the sample booking first, so no screen is ever broken or empty by accident.
- **Dates** are worked out from today, so the demo never looks old. The first bookable day is tomorrow.
- **Slots:** two-hour arrival windows (8 to 10, 10 to 12, 1 to 3, 3 to 5). A fixed pattern marks some as taken so the choice feels real; at least one is free every day. Picking a mechanic shows only their free windows.
- **Can't continue yet:** the button stays active, and tapping it says what's missing beside the field.
- **Change time** keeps the repair and price. **Cancel** asks once, then shows the booking under Past as cancelled.
- **Memory:** the build keeps the booking in the browser tab only, until it's closed or "Start again" is tapped. The mockup resets on reload.
- **Motion:** 240 ms slide between steps. Off under reduced motion.

### Not in the prototype
Accounts, payment, real maps, push messages, the mechanic's side and any backend. These wait until riders have shown they want it. The prototype never asks for card details.

## 5. Copy (draft, for approval)

**Demo note:** Demo project by JC Solutions. Pedalhand is a fictional startup, so no repair is booked.

**Home**
- Headline: Bike broken? Stay put.
- Line: A mechanic comes to your home or work and fixes it on the spot.
- Button: Book a repair
- Under it: You see the full price before you book.

**What's wrong** (title: What's the bike doing?)

| Choice | Description | Price | Time |
| --- | --- | --- | --- |
| Flat tyre | It won't hold air | $45 | 30 min |
| Brakes | They squeal, rub or feel weak | $55 | 45 min |
| Gears | They slip, skip or won't change | $55 | 45 min |
| Full service | It's been a year, or everything feels off | $140 | 90 min |
| Not sure | We'll look it over and tell you what it needs | $35 | 30 min |

Note: Prices include the visit. If it needs a part, you approve the cost first.

**Where** (title: Where's the bike?)
- Fields: Street address; Bike type (City, Road, Mountain, Kids, Electric); Anything we should know? (optional)
- Sample: 8 Harrow Lane, Tarnbrook
- Helper for the note: For example, "Ring the side gate bell."

**When and who** (title: When suits you?)
- Mechanic choices: First available, Asha, Marcus, Wen
- Line for each: Asha, all bikes. Marcus, electric and cargo bikes. Wen, kids' and city bikes.
- Taken slot: Taken

**Check** (title: Does this look right?)
- Button: Confirm booking
- Note: You pay after the repair. Free to change or cancel until 8 am on the day.

**Booked** (title: You're booked.)
- Line: [Mechanic] will be there on [day] between [start] and [end].
- Next: 1. We message you when they set off. 2. They fix the bike where it is. 3. You check it, then pay.
- Link: See my booking

**Bookings:** empty state: No repairs booked. When you book one, it shows here.

**Cancel:** Cancel this repair? You won't be charged. Buttons: Keep booking, Cancel repair.

**On the day:** Confirmed / [Mechanic] is on the way / Working on your bike / All done

Square brackets here are filled in from the booking.

### Notes beside the phone
- What's wrong: Tests whether riders can choose by symptom.
- When and who: Tests whether speed or choice of mechanic matters more.
- Check: Tests whether a fixed price up front is enough to commit.
- On the day: Tests whether riders want live progress or just a message.

## 6. Image plan
**No photos and no generated images.** Mechanics are shown by the first letter of their name, not by made-up faces, because the design rules don't allow AI-generated people. Everything else is SVG drawn in code:

| Asset | Purpose |
| --- | --- |
| Logo mark and wordmark | Header, favicon |
| `home-bike` line drawing, 4:3 | Home: a bike upside down on its saddle mid-repair, ink lines with the back wheel in hi-vis |
| Five repair drawings, 1:1 | What's wrong: the part that's in trouble (tyre, brake, gears, whole bike, question mark on a wheel) |
| Route strip | On the day: a simple line with a marker, not a real map |
| Share image | Link previews |

## 7. Asset checklist
- [ ] Jeremiah: approve the name, the flow and the copy.
- [ ] Jeremiah: the final portfolio address, for the "by JC Solutions" link. It isn't live yet.
- [ ] Nothing is needed from a client.

## 8. Tech and deploy
- **Mockup PR:** plain HTML, CSS and JS in `mockups/startup-prototype-<date>/`. All nine screens in one `index.html`, with the main path from Home to Booked clickable and the other screens reachable from the screen list.
- **Build PR:** a Next.js app (App Router, TypeScript) in `demos/startup-prototype/`, with the same layout as `site/`: `app/`, `components/` by atomic level, `content/`, `lib/`. It adds the full behaviour in section 4: kept answers, change time, cancel, on-the-day progress and a web address for each screen. `site/` isn't touched.
- **Booking logic** (slots, steps, dates) lives in `lib/` as plain functions with tests, separate from the screens.
- **Tokens:** generated from the design system. The three demos share one script, `demos/scripts/tokens.mjs`, which takes the design system's name.
- **No backend:** nothing is sent. Answers stay in the browser tab.
- **Hosting later:** its own Vercel project with the root directory set to `demos/startup-prototype`. Nothing is deployed until Jeremiah says so.
- **Search:** set to `noindex`. Page titles end in "(demo)".
- **Tracking:** for a real founder, each step reached and each finished booking would be a Google Analytics event, which gives the success metric directly. In the demo, analytics stays off unless an ID is set, and no address or note text is ever sent.

## 9. Real vs placeholder

| Item | Status |
| --- | --- |
| Startup name, mechanics, prices, address | Fictional, final once approved |
| All copy | Draft |
| Screens and flow | Real, working in the browser |
| Taken and free slots | Sample pattern, not live data |
| On-the-day progress | Simulated, labelled "(demo)" |
| Logo and drawings | Real, drawn for the demo |
| Link to JC Solutions | Placeholder until the portfolio is live |
| Payment, accounts, messages | Not included |
| Ratings, reviews, rider numbers, investors | None, and none will be added |

## 10. Case study
This demo is shown in the portfolio's Work section as a case study: a Work card that opens its own page, with a link to try the demo.

**Card:** Testing a bike repair app before building it. Label: "Demo case study · Idea to Prototype".

**Page copy (draft, for approval)**
1. **Note at the top:** This is a demo project for a fictional business, made to show how I work.
2. **The problem:** A founder has an idea for mobile bike repairs and no safe way to find out if riders want it before paying for a full app.
3. **The goal:** Give the founder something riders can tap through, so the big questions get answered early.
4. **What I decided, and why:**
   - Riders choose by symptom, not by part name, because most don't know what's broken.
   - The full price shows before booking, to test whether that's enough for people to commit.
   - Payment and accounts are left out, because they cost the most to build and don't help test the idea.
5. **What I built:** screenshots of the finished build. What's wrong screen; time and mechanic screen; the desktop view with the test notes beside the phone. Button: Try the demo
6. **How we'd measure it:** The share of testers who finish a booking without help.
7. **What would come next with a real client:** Run it with about five riders, change what confuses them, then plan the first real version.
8. **Last button:** Get a free estimate

**Rules**
- The card always says "Demo case study", and the page says the business is fictional before anything else.
- No results section, client quote or before-and-after numbers, because there was no client. "How we'd measure it" takes that place.
- The plan, mockup and build PRs are the record behind the page. If the build changes a decision, the case study copy changes with it.

**Where it's built:** the page lives in `site/`, so it gets its own PR after this demo's build PR is merged. All three case studies share one page template.

## 11. Open questions
Each has a default, so none of them blocks approval.
1. Is a bike repair booking app the right idea to show? **Default:** yes. It's easy to grasp in seconds and has a clear problem.
2. Should the founder's test questions show beside the phone? **Default:** yes. They show clients that a prototype is for learning, not just for looks.
3. Where should the case study live? **Default:** its own page in the portfolio, such as `/work/startup-prototype`, opened from the Work card.
