// In-page capture helpers shared by the KSHM reference dump and the local parity check.
// Every function here is serialised into the page by Playwright: keep them self-contained.

/**
 * Snapshot of the rendered DOM: one record per element with its page-space box and the
 * computed styles that differ from browser defaults. Repeated siblings beyond `maxSiblings`
 * keep only their box, so long product grids stay small.
 */
export function domSnapshot({ maxSiblings = 12 } = {}) {
  const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "LINK", "META", "TEMPLATE", "HEAD", "TITLE", "BR", "WBR", "IFRAME"]);
  const TEXTY = new Set(["A", "BUTTON", "INPUT", "TEXTAREA", "SELECT", "LABEL", "H1", "H2", "H3", "H4", "H5", "H6", "P", "LI", "TH", "TD", "LEGEND", "SUMMARY", "BLOCKQUOTE"]);
  const SVG_NS = "http://www.w3.org/2000/svg";
  const nodes = [];
  const sx = window.scrollX;
  const sy = window.scrollY;
  const r1 = (n) => Math.round(n * 10) / 10;
  const cls = (el) => (typeof el.className === "string" ? el.className : el.getAttribute("class") || "");
  // styled-components display name: "Header-styles__StickyHeaderShellEl-sc-…" → "Header.StickyHeaderShellEl".
  // The template names the element it mirrors with data-k (src/lib/parity.ts).
  const kOf = (el) => {
    const m = cls(el).match(/([A-Za-z0-9_-]+)-styles__([A-Za-z0-9_]+)-sc-/);
    return m ? `${m[1]}.${m[2]}` : el.getAttribute("data-k") || undefined;
  };
  const put = (o, key, v, ...defaults) => {
    if (v && !defaults.includes(v)) o[key] = v.length > 260 ? v.slice(0, 260) + "…" : v;
  };
  const boxStyle = (cs, o) => {
    put(o, "d", cs.display, "block");
    put(o, "pos", cs.position, "static");
    if (cs.position !== "static") {
      const ins = [cs.top, cs.right, cs.bottom, cs.left];
      if (ins.some((v) => v !== "auto")) o.ins = ins.join(" ");
    }
    put(o, "z", cs.zIndex, "auto");
    put(o, "p", cs.padding, "0px");
    put(o, "m", cs.margin, "0px");
    put(o, "g", cs.gap, "normal", "normal normal");
    const sides = [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth];
    if (sides.some((w) => w !== "0px")) {
      if (cs.border) o.bd = cs.border;
      else o.bd = ["Top", "Right", "Bottom", "Left"].map((s) => `${cs[`border${s}Width`]} ${cs[`border${s}Style`]} ${cs[`border${s}Color`]}`).join(" | ");
    }
    put(o, "br", cs.borderRadius, "0px");
    put(o, "bg", cs.backgroundColor, "rgba(0, 0, 0, 0)");
    put(o, "bgi", cs.backgroundImage, "none");
    if (cs.backgroundImage !== "none") {
      put(o, "bgs", cs.backgroundSize, "auto");
      put(o, "bgp", cs.backgroundPosition, "0% 0%");
    }
    put(o, "sh", cs.boxShadow, "none");
    put(o, "op", cs.opacity, "1");
    put(o, "tf", cs.transform, "none");
    put(o, "tr", cs.transition, "all 0s ease 0s", "all", "");
    put(o, "ov", cs.overflow, "visible");
    if (cs.display.includes("flex")) {
      put(o, "fd", cs.flexDirection, "row");
      put(o, "fwr", cs.flexWrap, "nowrap");
    }
    if (cs.display.includes("grid")) {
      put(o, "gtc", cs.gridTemplateColumns, "none");
      put(o, "gtr", cs.gridTemplateRows, "none");
    }
    put(o, "ai", cs.alignItems, "normal");
    put(o, "jc", cs.justifyContent, "normal");
    put(o, "as", cs.alignSelf, "auto");
    put(o, "fx", `${cs.flexGrow} ${cs.flexShrink} ${cs.flexBasis}`, "0 1 auto");
    put(o, "gc", cs.gridColumn, "auto", "auto / auto");
    put(o, "gr", cs.gridRow, "auto", "auto / auto");
    put(o, "ar", cs.aspectRatio, "auto");
    put(o, "mxw", cs.maxWidth, "none");
    put(o, "mnw", cs.minWidth, "auto", "0px");
    put(o, "mnh", cs.minHeight, "auto", "0px");
    put(o, "mxh", cs.maxHeight, "none");
    put(o, "bf", cs.backdropFilter, "none");
    put(o, "fl", cs.filter, "none");
    put(o, "vis", cs.visibility, "visible");
    put(o, "pe", cs.pointerEvents, "auto");
    put(o, "sst", cs.scrollSnapType, "none");
    put(o, "ssa", cs.scrollSnapAlign, "none");
    put(o, "an", cs.animationName === "none" ? "" : `${cs.animationName} ${cs.animationDuration} ${cs.animationTimingFunction} ${cs.animationIterationCount}`);
    put(o, "bs", cs.boxSizing, "border-box");
    put(o, "cur", cs.cursor, "auto", "default", "text");
    return o;
  };
  const textStyle = (cs, o) => {
    o.ff = cs.fontFamily.split(",")[0].replace(/"/g, "").trim();
    o.fs = cs.fontSize;
    o.fw = cs.fontWeight;
    o.lh = cs.lineHeight;
    o.c = cs.color;
    put(o, "ls", cs.letterSpacing, "normal");
    put(o, "tt", cs.textTransform, "none");
    put(o, "ta", cs.textAlign, "start");
    put(o, "fst", cs.fontStyle, "normal");
    put(o, "td", cs.textDecorationLine, "none");
    put(o, "ws", cs.whiteSpace, "normal");
    put(o, "fvs", cs.fontVariationSettings, "normal");
    put(o, "to", cs.textOverflow, "clip");
    put(o, "lc", cs.webkitLineClamp, "none");
    return o;
  };
  const ownText = (el) =>
    [...el.childNodes]
      .filter((n) => n.nodeType === 3)
      .map((n) => n.textContent)
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();

  const record = (el, parent, depth, shallow) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none") return -1;
    const b = el.getBoundingClientRect();
    const isSvg = el.namespaceURI === SVG_NS;
    const node = { n: nodes.length, p: parent, dp: depth, t: el.tagName.toLowerCase(), r: [r1(b.x + sx), r1(b.y + sy), r1(b.width), r1(b.height)] };
    const k = kOf(el);
    if (k) node.k = k;
    const c = cls(el);
    if (c) node.cl = c.length > 140 ? c.slice(0, 140) + "…" : c;
    for (const [key, attr] of [
      ["id", "id"],
      ["role", "role"],
      ["al", "aria-label"],
      ["href", "href"],
      ["alt", "alt"],
      ["type", "type"],
      ["ph", "placeholder"],
      ["ae", "aria-expanded"],
      ["ap", "aria-pressed"],
      ["asel", "aria-selected"],
      ["ah", "aria-hidden"],
      ["ac", "aria-current"],
    ]) {
      const v = el.getAttribute(attr);
      if (v !== null && v !== "") node[key] = v.length > 200 ? v.slice(0, 200) + "…" : v;
    }
    if (el.tagName === "IMG") {
      node.src = (el.currentSrc || el.getAttribute("src") || "").slice(0, 600);
      node.nat = [el.naturalWidth, el.naturalHeight];
    }
    if (el.tagName === "VIDEO") node.src = (el.currentSrc || el.querySelector("source")?.src || "").slice(0, 600);
    if (el.disabled) node.dis = 1;
    if (el.checked) node.chk = 1;
    if (shallow) {
      node.pruned = 1;
      nodes.push(node);
      return node.n;
    }
    const tx = isSvg ? "" : ownText(el);
    if (tx) node.tx = tx.length > 160 ? tx.slice(0, 160) + "…" : tx;
    const s = boxStyle(cs, {});
    if (tx || TEXTY.has(el.tagName)) textStyle(cs, s);
    if (el.tagName === "IMG" || el.tagName === "VIDEO") {
      put(s, "of", cs.objectFit, "fill");
      put(s, "ofp", cs.objectPosition, "50% 50%");
    }
    if (isSvg) {
      s.fill = cs.fill;
      s.stroke = cs.stroke;
      s.c = cs.color;
      const vb = el.getAttribute("viewBox");
      if (vb) node.vb = vb;
      node.svg = el.querySelectorAll("*").length;
    }
    node.s = s;
    for (const pseudo of ["::before", "::after"]) {
      const ps = getComputedStyle(el, pseudo);
      if (!ps.content || ps.content === "none" || ps.content === "normal") continue;
      const o = boxStyle(ps, { content: ps.content.slice(0, 60), w: ps.width, h: ps.height });
      if (ps.content !== '""') textStyle(ps, o);
      node[pseudo === "::before" ? "bef" : "aft"] = o;
    }
    nodes.push(node);
    if (isSvg) return node.n;
    const seen = new Map();
    for (const kid of el.children) {
      if (SKIP.has(kid.tagName)) continue;
      const sig = `${kid.tagName}|${kOf(kid) ?? cls(kid)}`;
      const count = (seen.get(sig) ?? 0) + 1;
      seen.set(sig, count);
      if (count > maxSiblings) record(kid, node.n, depth + 1, true);
      else record(kid, node.n, depth + 1, false);
    }
    return node.n;
  };

  record(document.body, -1, 0, false);
  const hs = getComputedStyle(document.documentElement);
  return {
    url: location.href,
    title: document.title,
    vw: window.innerWidth,
    vh: window.innerHeight,
    docH: document.documentElement.scrollHeight,
    sy,
    scrollBehavior: hs.scrollBehavior,
    htmlBg: hs.backgroundColor,
    nodes,
  };
}

/** Every readable CSS rule on the page (styled-components injects through the CSSOM). */
export function cssDump() {
  return [...document.styleSheets]
    .map((ss) => {
      try {
        return `/* sheet: ${ss.href ?? ss.ownerNode?.getAttribute?.("data-styled") ?? "inline"} */\n` + [...ss.cssRules].map((r) => r.cssText).join("\n");
      } catch {
        return `/* unreadable sheet: ${ss.href} */`;
      }
    })
    .join("\n\n");
}

/** Markup without scripts, styles or inline data URIs, for reading structure and attributes. */
export function htmlDump() {
  const root = document.documentElement.cloneNode(true);
  root.querySelectorAll("script,style,noscript,template,link[rel=preload],link[rel=modulepreload],link[rel=stylesheet]").forEach((e) => e.remove());
  root.querySelectorAll("[src^='data:'],[href^='data:']").forEach((e) => {
    if (e.hasAttribute("src")) e.setAttribute("src", "data:…");
    if (e.hasAttribute("href")) e.setAttribute("href", "data:…");
  });
  root.querySelectorAll("[srcset]").forEach((e) => e.removeAttribute("srcset"));
  return "<!doctype html>\n" + root.outerHTML;
}

/** Scroll through the page one viewport at a time so lazy sections and images render. */
export async function scrollSettle() {
  const html = document.documentElement;
  const prev = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  const inView = () =>
    [...document.images].filter((i) => {
      const r = i.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.top < innerHeight;
    });
  for (let y = 0; y < html.scrollHeight; y += Math.round(innerHeight * 0.8)) {
    window.scrollTo(0, y);
    const t0 = performance.now();
    await new Promise((r) => setTimeout(r, 120));
    while (performance.now() - t0 < 2500 && inView().some((i) => !i.complete)) await new Promise((r) => setTimeout(r, 100));
  }
  window.scrollTo(0, 0);
  html.style.scrollBehavior = prev;
  await document.fonts.ready;
}
