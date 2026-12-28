// Print a readable outline of a DOM snapshot written by ref-dump.mjs / compare.mjs.
// Usage: node scripts/parity/outline.mjs <file.geo.json> [--root=<k|#id|text>] [--nth=0|all] [--depth=6]
//        [--y=from-to] [--grep=<regex>] [--no-style] [--min=<px>] [--siblings=2]
// --root matches a node's component name (k), aria-label, role or own text (substring, case-insensitive).
// --siblings is how many repeated siblings (cards, slides) are printed before they collapse to a count.
import { readFile } from "node:fs/promises";

const file = process.argv[2];
const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const flag = (name) => process.argv.includes(`--${name}`);
const snap = JSON.parse(await readFile(file, "utf8"));
const { nodes } = snap;
const maxDepth = Number(arg("depth") ?? 99);
const min = Number(arg("min") ?? 0);
const yRange = arg("y")?.split("-").map(Number);
const grep = arg("grep") ? new RegExp(arg("grep"), "i") : null;

const hay = (n) => [n.k, n.al, n.role, n.tx, n.id, n.alt].filter(Boolean).join(" | ");
const kids = new Map();
for (const n of nodes) {
  if (!kids.has(n.p)) kids.set(n.p, []);
  kids.get(n.p).push(n);
}

const label = (n) => {
  let s = n.k ?? n.t;
  if (n.k) s += ` <${n.t}>`;
  if (n.role) s += ` role=${n.role}`;
  if (n.al) s += ` aria="${n.al}"`;
  if (n.ae) s += ` expanded=${n.ae}`;
  if (n.ap) s += ` pressed=${n.ap}`;
  if (n.asel) s += ` selected=${n.asel}`;
  if (n.href) s += ` href=${n.href.slice(0, 60)}`;
  if (n.ph) s += ` ph="${n.ph}"`;
  if (n.dis) s += " disabled";
  if (n.pruned) s += " (pruned)";
  return s;
};
// `cur` (cursor) is inherited by every descendant of a link, so it is left out of the listing.
const style = (s) =>
  s
    ? Object.entries(s)
        .filter(([k]) => k !== "cur")
        .map(([k, v]) => `${k}:${v}`)
        .join("; ")
    : "";
const maxSiblings = Number(arg("siblings") ?? 2);

/** Original image URL: unwraps the `/_next/image?url=…&w=…` optimiser URL the page requested. */
function imageSrc(src) {
  const inner = src.match(/\/_next\/image\?url=([^&]+)/);
  return decodeURIComponent(inner ? inner[1] : src);
}

function print(n, base) {
  if (n.dp - base > maxDepth) return;
  const [x, y, w, h] = n.r;
  if (yRange && (y + h < yRange[0] || y > yRange[1])) return;
  if (min && w < min && h < min && !n.tx) return;
  const pad = "  ".repeat(n.dp - base);
  let line = `${pad}${label(n)} [${x},${y} ${w}×${h}]`;
  if (n.tx) line += ` "${n.tx}"`;
  if (n.src) line += ` src=${imageSrc(n.src)}`;
  if (n.svg) line += ` svg(${n.vb ?? ""})`;
  console.log(line);
  if (!flag("no-style")) {
    if (n.s && Object.keys(n.s).length) console.log(`${pad}    ${style(n.s)}`);
    if (n.bef) console.log(`${pad}    ::before ${style(n.bef)}`);
    if (n.aft) console.log(`${pad}    ::after ${style(n.aft)}`);
  }
  // Repeated siblings (cards, slides, list rows) print `--siblings` times, then a count.
  const seen = new Map();
  for (const c of kids.get(n.n) ?? []) {
    const sig = c.k ?? `${c.t}|${c.cl ?? ""}`;
    const count = (seen.get(sig) ?? 0) + 1;
    seen.set(sig, count);
    if (count <= maxSiblings) print(c, base);
  }
  for (const [sig, count] of seen) if (count > maxSiblings) console.log(`${pad}  … ×${count - maxSiblings} more ${sig.split("|")[0]}`);
}

if (grep) {
  for (const n of nodes) {
    if (!grep.test(hay(n))) continue;
    const chain = [];
    for (let p = nodes[n.p]; p; p = nodes[p.p]) if (p.k) chain.unshift(p.k);
    console.log(`#${n.n} ${chain.slice(-4).join(" > ")}`);
    print(n, n.dp - 0);
  }
} else {
  const rootQ = arg("root");
  let roots = [nodes[0]];
  if (rootQ) {
    const q = rootQ.toLowerCase();
    const hits = nodes.filter((n) => hay(n).toLowerCase().includes(q));
    const nth = arg("nth");
    roots = nth === "all" ? hits : [hits[Number(nth ?? 0)]].filter(Boolean);
    if (!roots.length) console.log(`no node matches "${rootQ}"`);
  }
  console.log(`# ${snap.url} · ${snap.vw}×${snap.vh} · docH ${snap.docH} · scrollY ${snap.sy} · ${nodes.length} nodes`);
  for (const r of roots) print(r, r.dp);
}
