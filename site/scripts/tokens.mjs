// Generates app/tokens.css (CSS variables) and lib/tokens.ts (the same values for
// TypeScript, e.g. the theme colour and the Open Graph image) from the portfolio
// design system's tokens.json. Runs before `dev` and `build`. If the design system
// folder isn't available (for example a deploy that only ships site/), the committed
// files are kept.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const system = "portfolio-v2";
const src = fileURLToPath(new URL(`../../ai/design-systems/${system}/tokens.json`, import.meta.url));
const cssOut = fileURLToPath(new URL("../app/tokens.css", import.meta.url));
const tsOut = fileURLToPath(new URL("../lib/tokens.ts", import.meta.url));

if (!existsSync(src)) {
  console.warn(`tokens: ${src} not found, keeping the committed app/tokens.css and lib/tokens.ts`);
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

const header = `Generated from ai/design-systems/${system}/tokens.json by scripts/tokens.mjs. Don't edit: change the JSON and run \`npm run tokens\`.`;
const css = `/* ${header} */
:root {
  color-scheme: light;

${lines.join("\n").trimEnd()}
}
`;
const ts = `// ${header}
export const tokens = ${JSON.stringify(groups, null, 2)} as const;
`;

let written = 0;
for (const [out, text] of [[cssOut, css], [tsOut, ts]]) {
  if ((existsSync(out) ? readFileSync(out, "utf8") : "") !== text) {
    writeFileSync(out, text);
    written++;
  }
}
const count = Object.values(groups).reduce((n, g) => n + Object.keys(g).length, 0);
console.log(`tokens: ${count} variables from ${system}, ${written ? `${written} file(s) written` : "unchanged"}`);
