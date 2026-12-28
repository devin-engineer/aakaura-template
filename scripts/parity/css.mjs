// Print the authored CSS rules (media queries, hover/pseudo states included) of a KSHM component.
// Usage: node scripts/parity/css.mjs <dump-name> <k-substring> [--exact]
//   <dump-name>    e.g. home-desktop  (reads docs/ref/dump/<dump-name>.geo.json and .css)
//   <k-substring>  component name as printed by outline.mjs, e.g. "desktop.SiteNavCardEl"
// The component's hashed class names come from the snapshot; every rule mentioning them is printed.
import { readFile } from "node:fs/promises";

const DUMP = new URL("../../docs/ref/dump/", import.meta.url).pathname;
const [name, query] = process.argv.slice(2);
const exact = process.argv.includes("--exact");
const snap = JSON.parse(await readFile(`${DUMP}${name}.geo.json`, "utf8"));
const css = await readFile(`${DUMP}${name}.css`, "utf8");

// hashed class tokens (the ones without "-sc-") of every node whose component name matches
const hashes = new Map();
for (const n of snap.nodes) {
  if (!n.k || !n.cl) continue;
  if (exact ? n.k !== query : !n.k.toLowerCase().includes(query.toLowerCase())) continue;
  for (const token of n.cl.split(/\s+/)) if (token && !token.includes("-sc-") && !token.endsWith("…")) hashes.set(token, n.k);
}
if (!hashes.size) {
  console.log(`no component matching "${query}" in ${name}`);
  process.exit(0);
}

/** Split a stylesheet into top-level blocks, honouring nested braces. */
function blocks(text) {
  const out = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "{") depth++;
    else if (text[i] === "}" && --depth === 0) {
      out.push(text.slice(start, i + 1).trim());
      start = i + 1;
    }
  }
  return out;
}
const mentions = (selector) => [...hashes.keys()].filter((h) => new RegExp(`\\.${h}(?![\\w-])`).test(selector));

const printed = [];
const visit = (block, media) => {
  const open = block.indexOf("{");
  const head = block.slice(0, open).replace(/\/\*.*?\*\//gs, "").trim();
  const body = block.slice(open + 1, -1).trim();
  if (head.startsWith("@media") || head.startsWith("@supports") || head.startsWith("@container")) {
    for (const inner of blocks(body)) visit(inner, media ? `${media} and ${head}` : head);
    return;
  }
  if (head.startsWith("@")) return;
  const hit = mentions(head);
  if (!hit.length) return;
  let selector = head;
  for (const h of hit) selector = selector.replace(new RegExp(`\\.${h}(?![\\w-])`, "g"), `.[${hashes.get(h)}]`);
  printed.push(`${media ? media + " → " : ""}${selector} { ${body.replace(/\s+/g, " ")} }`);
};
for (const block of blocks(css)) visit(block, "");
console.log(printed.join("\n"));
