// Reference capture of shopkshm.com public pages (read-only, throttled).
// Output: docs/ref/<name>-<desktop|mobile>.png  (gitignored, never shipped)
// Usage: node scripts/capture-ref.mjs
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";

const BASE = "https://www.shopkshm.com";
const OUT = new URL("../docs/ref/", import.meta.url).pathname;
const VIEWPORTS = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const THROTTLE_MS = 1500;

const pages = [
  ["home", "/"],
  ["conscious-drops", "/conscious-drops"],
  ["collections", "/collections"],
  ["collection-year-end-sale", "/collections/year-end-sale"],
  ["collection-new-year-celebration", "/collections/new-year-celebration"],
  ["collection-festive-special", "/collections/festive-special"],
  ["bestsellers", "/bestsellers"],
  ["pdp", "/products/rootsup-pants/m"],
  ["about-us", "/about-us"],
  ["blogs", "/blogs"],
  ["contact-us", "/contact-us"],
  ["faq", "/faq"],
  ["shipping-and-delivery", "/shipping-and-delivery"],
  ["returns-and-exchanges", "/returns-and-exchanges"],
  ["privacy-policy", "/privacy-policy"],
  ["terms-and-conditions", "/terms-and-conditions"],
  ["login", "/login"],
  ["wishlist", "/wishlist"],
  ["not-found", "/this-page-does-not-exist"],
];

async function settle(page) {
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  // Trigger lazy content, then return to top.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await sleep(800);
}

async function shot(page, name, vp, fullPage = true) {
  await page.screenshot({ path: `${OUT}${name}-${vp}.png`, fullPage });
  console.log("captured", name, vp);
}

const meta = {};

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  await mkdir(OUT, { recursive: true });
  let blogPost = null;
  for (const [vp, viewport] of Object.entries(VIEWPORTS)) {
    const ctx = await browser.newContext({ viewport, locale: "en-IN", timezoneId: "Asia/Kolkata", isMobile: vp === "mobile", hasTouch: vp === "mobile", deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    for (const [name, path] of pages) {
      const res = await page.goto(BASE + path, { waitUntil: "domcontentloaded", timeout: 45000 });
      await settle(page);
      meta[`${name}-${vp}`] = { status: res?.status(), url: page.url(), title: await page.title(), height: await page.evaluate(() => document.documentElement.scrollHeight) };
      await shot(page, name, vp);
      if (name === "blogs" && !blogPost) {
        blogPost = await page.evaluate(() => [...document.querySelectorAll("main a[href*='/blogs/'], main a[href^='blogs/']")].map((a) => a.getAttribute("href"))[0] ?? null);
      }
      await sleep(THROTTLE_MS);
    }
    if (blogPost) {
      await page.goto(new URL(blogPost, BASE + "/").href, { waitUntil: "domcontentloaded" });
      await settle(page);
      meta[`blog-post-${vp}`] = { url: page.url(), title: await page.title() };
      await shot(page, "blog-post", vp);
      await sleep(THROTTLE_MS);
    }

    // ---- States ----
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
    await settle(page);
    // sticky header after scroll
    await page.evaluate(() => window.scrollTo(0, 1400));
    await sleep(900);
    await shot(page, "state-header-scrolled-down", vp, false);
    await page.evaluate(() => window.scrollTo(0, 1100));
    await sleep(900);
    await shot(page, "state-header-scrolled-up", vp, false);
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(500);

    // empty cart
    await page.getByRole("button", { name: "Open cart" }).click();
    await sleep(900);
    await shot(page, "state-cart-empty", vp, false);
    await page.keyboard.press("Escape");
    await sleep(600);

    // search overlay
    await page.getByRole("button", { name: "Search" }).first().click();
    await sleep(900);
    await shot(page, "state-search", vp, false);
    await page.keyboard.press("Escape");
    await sleep(600);

    // mobile menu
    if (vp === "mobile") {
      const menuBtn = page.getByRole("button", { name: /menu/i }).first();
      if (await menuBtn.count()) {
        await menuBtn.click();
        await sleep(900);
        await shot(page, "state-mobile-menu", vp, false);
        meta["mobile-menu-ax"] = await page.locator("body").ariaSnapshot().catch(() => null);
        await page.keyboard.press("Escape");
        await sleep(600);
      }
    } else {
      // desktop "Women" mega menu
      await page.getByRole("button", { name: "Women" }).hover();
      await sleep(900);
      await shot(page, "state-mega-menu", vp, false);
      meta["mega-menu-ax"] = await page.locator("header").ariaSnapshot().catch(() => null);
      await page.mouse.move(5, 600);
      await sleep(600);
    }

    // newsletter block (footer)
    await page.locator("footer").scrollIntoViewIfNeeded();
    await sleep(600);
    await page.locator("footer").screenshot({ path: `${OUT}state-footer-newsletter-${vp}.png` });
    await sleep(THROTTLE_MS);

    // filter + sort
    await page.goto(BASE + "/collections", { waitUntil: "domcontentloaded" });
    await settle(page);
    await page.getByRole("button", { name: /Sort by/ }).first().click();
    await sleep(700);
    await shot(page, "state-sort", vp, false);
    await page.keyboard.press("Escape");
    await page.mouse.click(5, 5);
    await sleep(500);
    await page.getByRole("button", { name: "Filter" }).first().click();
    await sleep(900);
    await shot(page, "state-filter", vp, false);
    await page.keyboard.press("Escape");
    await sleep(THROTTLE_MS);

    // PDP: size guide, add-to-bag feedback, cart with item
    await page.goto(BASE + "/products/rootsup-pants/m", { waitUntil: "domcontentloaded" });
    await settle(page);
    const sizes = page.getByRole("button", { name: "M", exact: true });
    await sizes.first().scrollIntoViewIfNeeded();
    await sizes.first().click();
    await sleep(500);
    await shot(page, "state-pdp-size-selected", vp, false);
    await page.getByRole("button", { name: "Size guide" }).click();
    await sleep(900);
    await shot(page, "state-size-guide", vp, false);
    await page.getByRole("button", { name: "Close size guide" }).click();
    await sleep(600);
    await page.getByRole("button", { name: "Add to Bag" }).click();
    await sleep(700);
    await shot(page, "state-add-to-bag", vp, false);
    await sleep(2500);
    await page.getByRole("button", { name: "Open cart" }).click();
    await sleep(900);
    await shot(page, "state-cart-with-item", vp, false);
    await sleep(THROTTLE_MS);

    await ctx.close();
  }
} finally {
  await browser.close();
  await writeFile(`${OUT}meta.json`, JSON.stringify(meta, null, 2));
}
