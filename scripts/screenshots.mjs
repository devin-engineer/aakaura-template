// Phase 3: screenshot every route + state of the local template at 1440x900 and 390x844 into docs/compare/,
// and build side-by-side images with docs/ref/ (KSHM reference) into docs/compare/side-by-side/.
// Usage: npm run dev (port 3100) then `node scripts/screenshots.mjs [--only=name,name]`
import { chromium } from "playwright";
import { mkdir, writeFile, access } from "node:fs/promises";

const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const OUT = new URL("../docs/compare/", import.meta.url).pathname;
const VIEWPORTS = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// [name, local path, KSHM reference name]
const pages = [
  ["home", "/", "home"],
  ["conscious-drops", "/aura-drops", "conscious-drops"],
  ["collections", "/collections", "collections"],
  ["collection-year-end-sale", "/collections/gifting", "collection-year-end-sale"],
  ["collection-festive-special", "/collections/aayam", "collection-festive-special"],
  ["bestsellers", "/bestsellers", "bestsellers"],
  ["pdp", "/products/aayam-root", "pdp"],
  ["about-us", "/about-us", "about-us"],
  ["blogs", "/blogs", "blogs"],
  ["blog-post", "/blogs/placeholder-story-of-the-seven-chakras", "blog-post"],
  ["contact-us", "/contact-us", "contact-us"],
  ["faq", "/faq", "faq"],
  ["shipping-and-delivery", "/shipping-and-delivery", "shipping-and-delivery"],
  ["returns-and-exchanges", "/returns-and-exchanges", "returns-and-exchanges"],
  ["privacy-policy", "/privacy-policy", "privacy-policy"],
  ["terms-and-conditions", "/terms-and-conditions", "terms-and-conditions"],
  ["login", "/login", "login"],
  ["wishlist", "/wishlist", "wishlist"],
  ["track-order", "/track-order", null],
  ["not-found", "/this-page-does-not-exist", "not-found"],
];

const want = (n) => !only || only.includes(n);
const errors = {};

async function settle(page) {
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  // html has scroll-behavior:smooth; captures need instant jumps or the sticky header/lazy images land mid-scroll.
  await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
  // Scroll one viewport at a time and wait (≤3s) for images in view to decode, so lazy images render.
  await page.evaluate(async () => {
    const inView = () => [...document.images].filter((i) => {
      const r = i.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.top < innerHeight;
    });
    for (let y = 0; y < document.body.scrollHeight; y += Math.round(innerHeight * 0.8)) {
      window.scrollTo(0, y);
      const t0 = performance.now();
      while (performance.now() - t0 < 3000 && inView().some((i) => !i.complete)) await new Promise((r) => setTimeout(r, 100));
    }
    window.scrollTo(0, 0);
  });
  await sleep(600);
}

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  await mkdir(OUT, { recursive: true });
  for (const [vp, viewport] of Object.entries(VIEWPORTS)) {
    const ctx = await browser.newContext({ viewport, isMobile: vp === "mobile", hasTouch: vp === "mobile", deviceScaleFactor: 1, locale: "en-IN" });
    const page = await ctx.newPage();
    page.on("console", (m) => m.type() === "error" && (errors[`${vp}:${page.url()}`] ??= []).push(m.text()));
    page.on("pageerror", (e) => (errors[`${vp}:${page.url()}`] ??= []).push(String(e)));
    const shot = async (name, full = false) => {
      await page.screenshot({ path: `${OUT}${name}-${vp}.png`, fullPage: full });
      console.log("captured", name, vp);
    };

    for (const [name, path] of pages) {
      if (!want(name)) continue;
      await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
      await settle(page);
      await shot(name, true);
    }

    if (!only || only.includes("states")) {
      // header scroll behaviour
      await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
      await settle(page);
      await page.evaluate(() => window.scrollTo(0, 1400));
      await sleep(900);
      await shot("state-header-scrolled-down");
      await page.evaluate(() => window.scrollTo(0, 1100));
      await sleep(900);
      await shot("state-header-scrolled-up");
      await page.evaluate(() => window.scrollTo(0, 0));
      await sleep(400);

      await page.getByRole("button", { name: /^Open cart/ }).click();
      await sleep(700);
      await shot("state-cart-empty");
      await page.keyboard.press("Escape");
      await sleep(500);

      if (vp === "mobile") {
        await page.getByRole("button", { name: "Open menu" }).click();
        await sleep(700);
        await shot("state-mobile-menu");
        await page.keyboard.press("Escape");
        await sleep(500);
      } else {
        await page.getByRole("button", { name: "Search" }).click();
        await sleep(700);
        await shot("state-search");
        await page.getByRole("searchbox", { name: "Search products" }).fill("heart");
        await sleep(1200);
        await shot("state-search-results");
        await page.keyboard.press("Escape");
        await sleep(500);
        await page.getByRole("navigation", { name: "Primary" }).getByRole("button", { name: "Collections" }).hover();
        await sleep(700);
        await shot("state-mega-menu");
        await page.mouse.move(700, 800);
        await sleep(600);
      }

      const siteFooter = page.locator('footer[aria-label="Site footer"]');
      await siteFooter.scrollIntoViewIfNeeded();
      await sleep(400);
      await siteFooter.screenshot({ path: `${OUT}state-footer-newsletter-${vp}.png` });

      await page.goto(BASE + "/collections", { waitUntil: "domcontentloaded" });
      await settle(page);
      await page.getByRole("button", { name: /Sort by/ }).first().click();
      await sleep(500);
      await shot("state-sort");
      await page.keyboard.press("Escape");
      await sleep(300);
      await page.getByRole("button", { name: /^Filter/ }).click();
      await sleep(700);
      await shot("state-filter");
      await page.keyboard.press("Escape");
      await sleep(500);

      await page.goto(BASE + "/products/aayam-root", { waitUntil: "domcontentloaded" });
      await settle(page);
      const m = page.getByRole("button", { name: "M", exact: true });
      await m.scrollIntoViewIfNeeded();
      await m.click();
      await sleep(400);
      await shot("state-pdp-size-selected");
      await page.getByRole("button", { name: "Size guide" }).click();
      await sleep(700);
      await shot("state-size-guide");
      await page.getByRole("button", { name: "Close size guide" }).click();
      await sleep(500);
      await page.getByRole("button", { name: "Add to Bag" }).click();
      await sleep(500);
      await shot("state-add-to-bag");
      await page.getByRole("button", { name: /^Open cart/ }).click();
      await sleep(700);
      await shot("state-cart-with-item");
      await page.keyboard.press("Escape");
    }
    await ctx.close();
  }
} finally {
  await browser.close();
  await writeFile(`${OUT}console-errors.json`, JSON.stringify(errors, null, 2));
}

// side-by-side composites (left: KSHM ref, right: template)
const { default: sharp } = await import("sharp").catch(() => ({ default: null }));
if (sharp) {
  const SBS = `${OUT}side-by-side/`;
  await mkdir(SBS, { recursive: true });
  const REF = new URL("../docs/ref/", import.meta.url).pathname;
  const names = [...pages.map(([n, , r]) => [n, r]), ...["state-header-scrolled-down", "state-header-scrolled-up", "state-cart-empty", "state-search", "state-mobile-menu", "state-mega-menu", "state-sort", "state-filter", "state-pdp-size-selected", "state-size-guide", "state-add-to-bag", "state-cart-with-item"].map((n) => [n, n])];
  for (const [n, r] of names) {
    if (!r) continue;
    for (const vp of Object.keys(VIEWPORTS)) {
      const a = `${REF}${r}-${vp}.png`;
      const b = `${OUT}${n}-${vp}.png`;
      try {
        await access(a);
        await access(b);
      } catch {
        continue;
      }
      const w = vp === "desktop" ? 720 : 300;
      const MAX = 12000;
      const load = async (p) => {
        const resized = await sharp(p).resize({ width: w }).png().toBuffer();
        const { height } = await sharp(resized).metadata();
        const hh = Math.min(height, MAX);
        return { data: await sharp(resized).extract({ left: 0, top: 0, width: w, height: hh }).toBuffer(), height: hh };
      };
      const [ia, ib] = await Promise.all([load(a), load(b)]);
      const h = Math.max(ia.height, ib.height);
      await sharp({ create: { width: w * 2 + 20, height: h, channels: 3, background: "#ffffff" } })
        .composite([
          { input: ia.data, left: 0, top: 0 },
          { input: ib.data, left: w + 20, top: 0 },
        ])
        .png()
        .toFile(`${SBS}${n}-${vp}.png`);
    }
  }
  console.log("side-by-side written");
}
