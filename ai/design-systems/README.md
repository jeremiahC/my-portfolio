# Design systems, by industry

One folder per industry. Each new client starts from their industry's system and changes the logo, photos and copy.

| Industry | Folder | For | Look | Used by |
| --- | --- | --- | --- | --- |
| Coffee | [`coffee/`](coffee/) | Cafés, coffee shops, roasters | Cream, espresso and copper, serif headlines, photo-led | `demos/cafe-website/` |

New industries, such as construction, get a row here when their first project or set of references arrives.

**Not industries**

| Folder | What |
| --- | --- |
| [`portfolio-v2/`](portfolio-v2/) | JC Solutions' own brand. `site/` reads its `tokens.json`, so don't move or rename it |
| [`portfolio/`](portfolio/) | The first portfolio look, kept for reference |
| [`_template/`](_template/) | Empty files to copy for a new industry |

## Rules
- **Name the folder after the industry**, in kebab-case: `coffee`, `construction`. Never after a client, a project or a type of app.
- **One system per industry.** If the industry is already here, use its system and improve it. Don't add a second one for a new client.
- **What belongs to one client stays out:** their logo, photos, copy and any brand colour go in `ai/plans/<site>.md`.

## Add an industry
1. Copy `_template/` to `<industry>/`.
2. Collect references from the client or Jeremiah. Write what was taken from each, and what was left out, in `references/README.md`. Don't store the images.
3. Fill in `tokens.json`, `components.md` and `notes.md`, and check every text colour pairing.
4. Add a row to the table above.
