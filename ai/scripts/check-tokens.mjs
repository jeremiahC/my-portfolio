// Fails if ai/tokens/tokens.css and the :root block in site/app/globals.css differ.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const read = (p) => readFileSync(fileURLToPath(new URL(p, import.meta.url)), "utf8");
const vars = (css) => {
  const root = css.match(/:root\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
  return new Map([...root.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()]));
};

const a = vars(read("../tokens/tokens.css"));
const b = vars(read("../../site/app/globals.css"));
const diffs = [...new Set([...a.keys(), ...b.keys()])].filter((k) => a.get(k) !== b.get(k));

if (diffs.length) {
  for (const k of diffs) console.error(`--${k}: ai=${a.get(k) ?? "(missing)"} site=${b.get(k) ?? "(missing)"}`);
  process.exit(1);
}
console.log(`Tokens in step (${a.size} variables).`);
