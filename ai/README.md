# ai/: design harness

Everything an AI assistant (or a person) needs to build pages that match the portfolio's design system.

| Path | What |
| --- | --- |
| `skills/portfolio-design/SKILL.md` | The skill: what to read, the rules that matter most, the workflow |
| `rules/design-system-rules.md` | Snapshot of the "Portfolio design system rules" doc (the doc is the source of truth) |
| `references/direction.md` | Current layout direction (bold and sparse) and what was removed |
| `references/pinterest.md` | Notes from the Pinterest reference searches |
| `tokens/tokens.css`, `tokens/tokens.json` | Design tokens as built |
| `scripts/check-tokens.mjs` | Fails if the tokens here and in `site/app/globals.css` drift (`npm run check:tokens`) |

To let Claude Code load the skill automatically, copy or link `skills/portfolio-design` into `.claude/skills/`.
