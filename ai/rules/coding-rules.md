# Coding rules

Two kinds of output, two sets of rules.

## The app (`site/`): DRY, KISS, atomic design

These apply to the app only, not to mock-ups.

### DRY (don't repeat yourself)
- One source for each fact: copy lives in `site/content/site.ts`, tokens in `ai/design-systems/<name>/tokens.json`, styles in `site/app/globals.css`.
- When the same markup appears twice, make it a component (e.g. `EstimateButton`, `SectionHead`). When the same value appears twice, make it a token or a constant.
- Don't copy a component to change one detail: add a small prop or variant instead.

### KISS (keep it simple)
- The simplest thing that works: plain components and props, CSS classes from `globals.css`, no new library without a clear need.
- Abstract only when there is real repetition (twice or more), not for a guessed future.
- Short files with one job. Readable names over clever code.

### Atomic design
Components live in `site/components/` by level. Each level only uses levels below it.

| Level | Folder | What | Examples |
| --- | --- | --- | --- |
| Atoms | `atoms/` | Smallest pieces: one element or a tiny group, no content of their own beyond props | `EstimateButton`, `SiteLink`, `Logo`, `Eyebrow` |
| Molecules | `molecules/` | A few atoms working as one unit | `SectionHead`, `ServiceCard`, `Milestone`, `Roadmap` |
| Organisms | `organisms/` | A full section or a self-contained part of the page | `Header`, `Hero`, `Services`, `Work`, `HowItWorks`, `Faq`, `About`, `Closing`, `Footer`, `EstimateDialog`, `Toast` |
| Templates | `templates/` | Page layout with slots, no content | `OnePage` (skip link, header, main, footer, scroll-in) |
| Pages | `site/app/**/page.tsx` | A template filled with organisms | `app/page.tsx` |

- Organisms read their copy from `site/content/site.ts`; atoms and molecules take props.
- Behaviour that isn't UI goes in `site/lib/`.

## Mock-ups (`mockups/`): basic HTML, CSS and JS

- Every mock-up is plain files: `index.html`, `styles.css` and, only if needed, `script.js`. No framework, no build step, no package install. It opens straight from the file system in a browser.
- Mock-ups are strictly HTML: the HTML files are the deliverable. Screenshots are for review in chat, not stored in `mockups/`.
- CSS variables come from the chosen design system's `tokens.json`, copied into the top of `styles.css`.
- Fonts from Google Fonts (`fonts.googleapis.com`) are fine; nothing else loads from outside.
- Keep it basic: one page per file, readable markup, no component system. DRY, KISS and atomic design rules above don't apply here.
