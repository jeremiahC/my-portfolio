// Generates app/tokens.css from the portfolio design system's tokens.json.
// Runs before `dev` and `build`. If the design system folder isn't available
// (for example a deploy that only ships site/), the committed tokens.css is kept.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(new URL("../../ai/design-systems/portfolio/tokens.json", import.meta.url));
const out = fileURLToPath(new URL("../app/tokens.css", import.meta.url));

if (!existsSync(src)) {
  console.warn(`tokens: ${src} not found, keeping the committed app/tokens.css`);
  process.exit(0);
}

const groups = JSON.parse(readFileSync(src, "utf8"));
const lines = Object.entries(groups).flatMap(([group, tokens]) => [
  `  /* ${group} */`,
  ...Object.entries(tokens).map(([name, value]) => {
    if (typeof value !== "string" || !value) throw new Error(`tokens: --${name} has no value`);
    return `  --${name}: ${value};`;
  }),
  "",
]);

const css = `/* Generated from ai/design-systems/portfolio/tokens.json by scripts/tokens.mjs. Don't edit: change the JSON and run \`npm run tokens\`. */
:root {
  color-scheme: light;

${lines.join("\n").trimEnd()}
}
`;

const prev = existsSync(out) ? readFileSync(out, "utf8") : "";
if (prev !== css) writeFileSync(out, css);
console.log(`tokens: ${Object.values(groups).reduce((n, g) => n + Object.keys(g).length, 0)} variables ${prev === css ? "unchanged" : "written"}`);
