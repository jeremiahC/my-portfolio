# ai/: design harness

Shared rules on top, one design system per site or industry below them, and the skill that ties them together.

| Path | What |
| --- | --- |
| `rules/design-rules.md` | Rules every build follows, whatever the industry |
| `rules/coding-rules.md` | DRY, KISS and atomic design for the app (`site/`); basic HTML, CSS and JS for mock-ups |
| `rules/checklist.md` | Checklist before anything ships |
| `design-systems/portfolio/` | The first portfolio look (Dec 18), kept for reference: `tokens.json`, `components.md`, `notes.md`, `references/` |
| `design-systems/portfolio-v2/` | The approved 2026-12-29 plan's design system (navy, white, orange), used by `mockups/portfolio-2026-12-29/` and read by `site/` |
| `design-systems/coffee-shop/` | For cafés, coffee shops and roasters: cream, espresso and copper, serif headlines, photo-led. First used by the `demos/cafe-website/` demo |
| `plans/` | Approved site plans, e.g. `plans/portfolio.md` |
| `design-systems/_template/` | The same files, empty: copy to `design-systems/<industry>/` for a new one |
| `skills/build-website.md` | The skill: pick a design system, build, save the output to `mockups/` as plain HTML |

Priority when they disagree: the client's request, then `rules/`, then the design system, then its references.

`site/` generates `site/app/tokens.css` (and `site/lib/tokens.ts`) from `design-systems/portfolio-v2/tokens.json` before every `dev` and `build` (or `npm run tokens`). To let Claude Code load the skill automatically, copy or link `skills/build-website.md` into `.claude/skills/build-website/SKILL.md`.
