// Parity check: snapshot the local template and diff it against the KSHM reference dump.
// Elements are paired on the component name (`k`): KSHM's styled-components display name on the
// reference side, the dev-only `data-k` hook (src/lib/parity.ts) on the template side. One template
// element can mirror several reference components (desktop and mobile variants): `a|b`.
// Unnamed elements under a paired element are paired by their tag path. For every pair it reports
// box deltas (position relative to the nearest paired ancestor, so one shifted section is reported
// once) and differing layout/typography styles. Colours and font families are skin: not compared.
// A box fixed (or stuck) to the viewport is compared in viewport coordinates and paired by name
// wherever it sits in the DOM: KSHM nests its drawers in the header, the template portals them.
//
// Usage: node scripts/parity/compare.mjs <name…> [--vp=desktop,mobile] [--tol=1] [--k=<substr>] [--all | --summary]
//        [--shot] [--crop=y0-y1] [--colors] [--no-capture] [--tag=<dir>]
//   <name>        reference dump name (docs/ref/dump/<name>-<vp>.geo.json), see scripts/parity/local.mjs
//   --k           only report pairs whose component path contains the substring
//   --all         also list pairs that match
//   --summary     one line per component module instead of the rows: paired / reference components, pairs that differ
//   --shot        write a side-by-side PNG (reference left) next to the snapshot: <name>-<vp>.sbs.png
//   --crop        limit the side-by-side to a page y-range, at full resolution
//   --no-capture  reuse the last local snapshot instead of opening the browser
//   --tag         write under .cache/parity/<dir>/ so parallel runs do not overwrite each other
// The local snapshot is saved to .cache/parity/[<tag>/]<name>-<vp>.geo.json (readable with outline.mjs).
import { chromium } from "playwright";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { domSnapshot, scrollSettle } from "./capture.mjs";
import { routes, states } from "./local.mjs";

const BASE = process.env.PARITY_BASE ?? "http://localhost:3100";
const REF = new URL("../../docs/ref/", import.meta.url).pathname;
const OUT_ROOT = new URL("../../.cache/parity/", import.meta.url).pathname;
const VIEWPORTS = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const args = process.argv.slice(2);
const names = args.filter((a) => !a.startsWith("--"));
const arg = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const flag = (name) => args.includes(`--${name}`);
const vps = (arg("vp") ?? "desktop").split(",");
const tol = Number(arg("tol") ?? 1);
const kFilter = arg("k")?.toLowerCase();
const OUT = OUT_ROOT + (arg("tag") ? `${arg("tag")}/` : "");

// Style keys compared between reference and template (short names: see capture.mjs).
const STYLE_KEYS = ["d", "pos", "p", "m", "g", "bd", "br", "op", "tf", "ov", "fd", "fwr", "gtc", "ai", "jc", "as", "fx", "gc", "gr", "ar", "mxw", "mnw", "mnh", "mxh", "bf", "vis", "fs", "fw", "lh", "ls", "tt", "ta", "fst", "td", "ws", "to", "lc", "of", "ofp", "sst", "ssa", "tr"];
const COLOR_KEYS = ["bg", "c", "sh", "bgi"];
// Plain elements worth flagging when the template has no counterpart.
const MEANINGFUL = new Set(["img", "svg", "button", "a", "input", "textarea", "select", "h1", "h2", "h3", "h4", "h5", "h6", "video"]);
const stripColor = (v) => v.replace(/rgba?\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
const sameToken = (a, b) => {
  if (a === b) return true;
  const na = parseFloat(a);
  const nb = parseFloat(b);
  return !Number.isNaN(na) && !Number.isNaN(nb) && a.replace(/^-?[\d.]+/, "") === b.replace(/^-?[\d.]+/, "") && Math.abs(na - nb) <= tol;
};
const TEXT_KEYS = new Set(["fs", "fw", "lh", "ls", "tt", "ta", "fst", "td", "ws", "to", "lc"]);
const sides = (v) => {
  const t = v.split(/\s+/).map(parseFloat);
  return [t[0], t[1] ?? t[0], t[2] ?? t[0], t[3] ?? t[1] ?? t[0]];
};
const sameValue = (key, a = "", b = "") => {
  // `line-height: normal` depends on the font; the template pins the pixel value the reference renders.
  if (key === "lh" && (a === "normal" || b === "normal")) return true;
  // `margin: 0 auto` computes to whatever space is left over: equal side margins on both sides are a match.
  if (key === "m" && a && b) {
    const [ma, mb] = [sides(a), sides(b)];
    if (Math.abs(ma[1] - ma[3]) <= 1 && Math.abs(mb[1] - mb[3]) <= 1 && ma[1] > 0 && mb[1] > 0) return Math.abs(ma[0] - mb[0]) <= tol && Math.abs(ma[2] - mb[2]) <= tol;
  }
  if (key === "bd" || key === "tr") [a, b] = [stripColor(a), stripColor(b)];
  const ta = a.split(/[\s,()]+/).filter(Boolean);
  const tb = b.split(/[\s,()]+/).filter(Boolean);
  return ta.length === tb.length && ta.every((t, i) => sameToken(t, tb[i]));
};

/** Index a snapshot: nearest named ancestor of every node, tag path of unnamed nodes below it. */
function index(snap) {
  const { nodes } = snap;
  const kids = new Map();
  for (const n of nodes) {
    if (!kids.has(n.p)) kids.set(n.p, []);
    kids.get(n.p).push(n);
  }
  nodes[0].k ??= "body";
  for (const n of nodes) {
    if (n.k) n.ks = n.k.split("|");
    if (n.p < 0) continue;
    const parent = nodes[n.p];
    n.ka = parent.k ? parent.n : parent.ka;
    if (!n.k) {
      // An icon is an <img> on the reference and an inline <svg> on the template: same slot.
      const tag = (s) => (s.t === "img" || s.t === "svg" ? "gfx" : s.t);
      const sameTag = kids.get(n.p).filter((s) => !s.k && tag(s) === tag(n));
      n.path = `${parent.k ? "" : parent.path + "/"}${tag(n)}[${sameTag.indexOf(n)}]`;
    }
  }
  const named = new Map();
  const plain = new Map();
  for (const n of nodes) {
    if (n.p < 0) continue;
    const bucket = n.k ? named : plain;
    if (!bucket.has(n.ka)) bucket.set(n.ka, []);
    bucket.get(n.ka).push(n);
  }
  const byK = new Map();
  for (const n of nodes) for (const name of n.ks ?? []) byK.set(name, [...(byK.get(name) ?? []), n]);
  return { snap, nodes, named, plain, byK };
}

/** True when a fixed (or stuck sticky) box sits between the node and its paired ancestor: the node renders against the viewport. */
function viewportAnchored(snap, n, anchor) {
  for (let a = n; a && a !== anchor; a = a.p < 0 ? null : snap.nodes[a.p]) {
    const pos = a.s?.pos;
    if (pos === "fixed") return true;
    if (pos === "sticky" && Math.abs(a.r[1] - snap.sy - parseFloat(a.s.ins)) <= 1) return true;
  }
  return false;
}

function pairUp(ref, loc) {
  const pairs = []; // [refNode, localNode, refAnchor, localAnchor]
  const missing = new Map();
  const unpaired = [];
  const taken = new Set(); // local nodes already paired
  const walk = (r, l, ra, la) => {
    pairs.push([r, l, ra, la]);
    taken.add(l.n);
    const lNamed = loc.named.get(l.n) ?? [];
    // A reference wrapper the template leaves out is reported, then looked through.
    const kidsOf = (rNode) => {
      for (const rc of ref.named.get(rNode.n) ?? []) {
        let lc = lNamed.find((x) => x.ks.includes(rc.k) && !taken.has(x.n));
        if (!lc && viewportAnchored(ref.snap, rc, r)) lc = loc.byK.get(rc.k)?.find((x) => !taken.has(x.n));
        if (lc) walk(rc, lc, r, l);
        else {
          missing.set(rc.k, (missing.get(rc.k) ?? 0) + 1);
          kidsOf(rc);
        }
      }
    };
    kidsOf(r);
    const lPlain = new Map((loc.plain.get(l.n) ?? []).map((x) => [x.path, x]));
    for (const rp of ref.plain.get(r.n) ?? []) {
      const lp = lPlain.get(rp.path);
      if (lp) pairs.push([rp, lp, r, l]);
      else if (!rp.pruned && (rp.tx || MEANINGFUL.has(rp.t))) unpaired.push(rp);
    }
  };
  walk(ref.nodes[0], loc.nodes[0]);
  return { pairs, missing, unpaired };
}

/** Component path of a node: the last `depth` names for display, all of them for `--k` filtering. */
function chain(ix, n, depth = 4) {
  const names = [];
  for (let a = n; a; a = a.ka === undefined ? null : ix.nodes[a.ka]) names.unshift(a.k ?? a.path);
  return names.slice(-depth).join(" > ");
}

function diff(pairs, refSnap, locSnap) {
  return pairs.map(([r, l, ra = r, la = l]) => {
    const floating = viewportAnchored(refSnap, r, ra) || viewportAnchored(locSnap, l, la);
    const offset = (i) => (floating ? (i ? locSnap.sy - refSnap.sy : 0) : la.r[i] - ra.r[i]);
    const d = [0, 1, 2, 3].map((i) => (i < 2 ? l.r[i] - r.r[i] - offset(i) : l.r[i] - r.r[i]));
    const box = ["x", "y", "w", "h"].map((a, i) => (Math.abs(d[i]) > tol ? `${a}${d[i] > 0 ? "+" : ""}${Math.round(d[i] * 10) / 10}` : null)).filter(Boolean);
    // An element holding its own text is as wide as the font makes it, and the fonts differ by design;
    // an inline one is as tall as the font's content area too.
    const hard = r.tx ? (r.s?.d === "inline" ? [] : box.filter((b) => b[0] === "y" || b[0] === "h")) : box;
    const styles = [];
    if (r.s && l.s) {
      const graphic = ["img", "svg", "video"].includes(r.t) || l.t === "svg";
      for (const key of [...STYLE_KEYS, ...(flag("colors") ? COLOR_KEYS : [])]) {
        if (r.s[key] === undefined && l.s[key] === undefined) continue;
        if (TEXT_KEYS.has(key) && !r.tx && !l.tx) continue; // inherited font settings on a box with no text
        if ((key === "ov" || key === "ar") && graphic) continue; // UA defaults differ between <img> and <svg>
        if (!sameValue(key, r.s[key], l.s[key])) styles.push(`${key}: ${r.s[key] ?? "–"} ≠ ${l.s[key] ?? "–"}`);
      }
    }
    for (const [pseudo, label] of [["bef", "::before"], ["aft", "::after"]]) if (Boolean(r[pseudo]) !== Boolean(l[pseudo])) styles.push(`${label} ${r[pseudo] ? "missing locally" : "extra locally"}`);
    return { r, l, box: hard, soft: box.filter((b) => !hard.includes(b)), styles, ok: !hard.length && !styles.length };
  });
}

async function capture(browser, name, vp) {
  const st = states[name];
  const route = st?.route ?? routes[name];
  if (!route) throw new Error(`no local route for "${name}" (scripts/parity/local.mjs)`);
  const ctx = await browser.newContext({ viewport: VIEWPORTS[vp], locale: "en-IN", timezoneId: "Asia/Kolkata", isMobile: vp === "mobile", hasTouch: vp === "mobile", deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  try {
    await page.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
    await page.evaluate(scrollSettle);
    await sleep(500);
    if (st) await st.run(page, vp);
    const snap = await page.evaluate(domSnapshot, { maxSiblings: 12 });
    await writeFile(`${OUT}${name}-${vp}.geo.json`, JSON.stringify(snap));
    if (flag("shot")) await page.screenshot({ path: `${OUT}${name}-${vp}.png`, fullPage: !st });
    return snap;
  } finally {
    await ctx.close();
  }
}

async function sideBySide(name, vp) {
  const { default: sharp } = await import("sharp");
  const crop = arg("crop")?.split("-").map(Number);
  const load = async (file) => {
    const img = sharp(file);
    const { width, height } = await img.metadata();
    const top = Math.min(crop?.[0] ?? 0, height - 1);
    const h = Math.min((crop?.[1] ?? Math.min(height, 6000)) - top, height - top);
    return { data: await img.extract({ left: 0, top, width, height: h }).png().toBuffer(), width, height: h };
  };
  const [a, b] = await Promise.all([load(`${REF}${name}-${vp}.png`), load(`${OUT}${name}-${vp}.png`)]);
  const file = `${OUT}${name}-${vp}.sbs.png`;
  await sharp({ create: { width: a.width + b.width + 24, height: Math.max(a.height, b.height), channels: 3, background: "#ff00ff" } })
    .composite([
      { input: a.data, left: 0, top: 0 },
      { input: b.data, left: a.width + 24, top: 0 },
    ])
    .png()
    .toFile(file);
  return file;
}

await mkdir(OUT, { recursive: true });
const browser = flag("no-capture") ? null : await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const name of names) {
    for (const vp of vps) {
      let refSnap;
      try {
        refSnap = JSON.parse(await readFile(`${REF}dump/${name}-${vp}.geo.json`, "utf8"));
      } catch {
        console.log(`== ${name} · ${vp}: no reference dump`);
        continue;
      }
      const locSnap = browser ? await capture(browser, name, vp) : JSON.parse(await readFile(`${OUT}${name}-${vp}.geo.json`, "utf8"));
      const ref = index(refSnap);
      const loc = index(locSnap);
      const { pairs, missing, unpaired } = pairUp(ref, loc);
      const inScope = (n) => !kFilter || chain(ref, n, Infinity).toLowerCase().includes(kFilter);
      const rows = diff(pairs, refSnap, locSnap).filter((row) => inScope(row.r));
      const refNamed = ref.nodes.filter((n) => n.k && inScope(n)).length;
      const pairedNamed = pairs.filter(([r]) => r.k && inScope(r)).length;
      const bad = rows.filter((row) => !row.ok);
      console.log(`\n== ${name} · ${vp} · page height ref ${refSnap.docH} / local ${locSnap.docH} · named ${pairedNamed}/${refNamed} paired (${Math.round((100 * pairedNamed) / Math.max(refNamed, 1))}%) · ${rows.length} pairs, ${bad.length} differ`);
      if (flag("summary")) {
        const mods = new Map();
        const mod = (n) => {
          const key = n.ks[0].split(".")[0];
          if (!mods.has(key)) mods.set(key, { total: 0, paired: 0, differ: 0 });
          return mods.get(key);
        };
        for (const n of ref.nodes) if (n.k && n.p >= 0 && inScope(n)) mod(n).total++;
        for (const row of rows) {
          if (!row.r.k || row.r.p < 0) continue;
          mod(row.r).paired++;
          if (!row.ok) mod(row.r).differ++;
        }
        for (const [key, m] of [...mods].sort(([a], [b]) => a.localeCompare(b))) console.log(`  ${key.padEnd(40)} ${String(m.paired).padStart(4)}/${String(m.total).padEnd(4)} paired ${String(m.differ).padStart(4)} differ`);
      } else {
        for (const row of flag("all") ? rows : bad) {
          const [x, y, w, h] = row.r.r;
          const parts = [];
          if (row.box.length) parts.push(`Δ ${row.box.join(" ")}`);
          if (row.soft.length) parts.push(`(text-sized: ${row.soft.join(" ")})`);
          if (row.styles.length) parts.push(row.styles.join("; "));
          console.log(`${row.ok ? "  ok " : "DIFF "}${chain(ref, row.r)}  [ref ${x},${y} ${w}×${h} | local ${row.l.r[0]},${row.l.r[1]} ${row.l.r[2]}×${row.l.r[3]}]${row.r.tx ? ` "${row.r.tx.slice(0, 30)}"` : ""}${parts.length ? `\n       ${parts.join(" · ")}` : ""}`);
        }
        const miss = [...missing].filter(([k]) => !kFilter || k.toLowerCase().includes(kFilter));
        if (miss.length) console.log(`MISSING locally (reference components with no data-k counterpart):\n  ${miss.map(([k, c]) => `${k}×${c}`).join(", ")}`);
        const loose = unpaired.filter(inScope);
        if (loose.length) {
          console.log(`UNPAIRED reference elements under paired components (${loose.length}):`);
          for (const n of loose.slice(0, 60)) console.log(`  ${chain(ref, n)} [${n.r.join(",")}]${n.tx ? ` "${n.tx.slice(0, 30)}"` : ""}`);
        }
      }
      if (flag("shot")) console.log(`side-by-side: ${await sideBySide(name, vp)}`);
    }
  }
} finally {
  await browser?.close();
}
