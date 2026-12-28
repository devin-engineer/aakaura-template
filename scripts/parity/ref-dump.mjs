// Reference dump of shopkshm.com public pages and overlay states (read-only, throttled).
// For each page/state and viewport it writes, under docs/ref/ (gitignored, never shipped):
//   dump/<name>-<vp>.geo.json   rendered DOM with boxes + computed styles (see capture.mjs)
//   dump/<name>-<vp>.css        every readable CSS rule
//   dump/<name>-<vp>.html       markup without scripts/styles
//   <name>-<vp>.png             screenshot (full page for pages, viewport for states)
//   api/<endpoint>.json         JSON bodies of the storefront API calls the pages made
// Usage: node scripts/parity/ref-dump.mjs [--vp=desktop,mobile] [--only=home,pdp] [--no-pages] [--no-states]
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { cssDump, domSnapshot, htmlDump, scrollSettle } from "./capture.mjs";

const BASE = "https://www.shopkshm.com";
const REF = new URL("../../docs/ref/", import.meta.url).pathname;
const VIEWPORTS = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const THROTTLE_MS = 1500;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const flag = (name) => process.argv.includes(`--${name}`);
const vps = (arg("vp") ?? "desktop,mobile").split(",");
const only = arg("only")?.split(",");
const want = (n) => !only || only.includes(n);

const pages = [
  ["home", "/"],
  ["conscious-drops", "/conscious-drops"],
  ["collections", "/collections"],
  ["collection-year-end-sale", "/collections/year-end-sale"],
  ["collection-yoga-functional-pants", "/collections/yoga-functional-pants"],
  ["collection-festive-special", "/collections/festive-special"],
  ["bestsellers", "/bestsellers"],
  ["pdp", "/products/rootsup-pants/m"],
  ["about-us", "/about-us"],
  ["blogs", "/blogs"],
  ["blog-post", "/blogs/spirit-suit-wide-leg-jumpsuit-for-women-kshm"],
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
  await page.evaluate(scrollSettle);
  await sleep(600);
}

async function dump(page, name, vp, { fullPage = true, html = true } = {}) {
  const snap = await page.evaluate(domSnapshot, { maxSiblings: 12 });
  await writeFile(`${REF}dump/${name}-${vp}.geo.json`, JSON.stringify(snap));
  await writeFile(`${REF}dump/${name}-${vp}.css`, await page.evaluate(cssDump));
  if (html) await writeFile(`${REF}dump/${name}-${vp}.html`, await page.evaluate(htmlDump));
  if (!flag("no-shots")) await page.screenshot({ path: `${REF}${name}-${vp}.png`, fullPage });
  console.log("dumped", name, vp, snap.nodes.length, "nodes");
}

async function open(page, path) {
  await page.goto(BASE + path, { waitUntil: "domcontentloaded", timeout: 45000 });
  await settle(page);
}

/** Runs one named state; a failing step is logged and skipped so the rest still run. */
async function state(page, name, vp, fn) {
  if (!want(name)) return;
  try {
    await fn();
    await dump(page, name, vp, { fullPage: false, html: false });
  } catch (e) {
    console.log("FAILED", name, vp, String(e).split("\n")[0]);
  }
}

async function runStates(page, vp) {
  const desktop = vp === "desktop";
  const esc = async () => {
    await page.keyboard.press("Escape");
    await sleep(600);
  };

  await open(page, "/");
  await state(page, "state-header-scrolled-down", vp, async () => {
    await page.evaluate(() => window.scrollTo({ top: 1400, behavior: "instant" }));
    await sleep(900);
  });
  await state(page, "state-header-scrolled-up", vp, async () => {
    await page.evaluate(() => window.scrollTo({ top: 1100, behavior: "instant" }));
    await sleep(900);
  });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await sleep(500);

  await state(page, "state-cart-empty", vp, async () => {
    await page.getByRole("button", { name: "Open cart" }).first().click();
    await sleep(900);
  });
  await esc();

  if (desktop) {
    await state(page, "state-search", vp, async () => {
      await page.getByRole("button", { name: "Search" }).first().click();
      await sleep(900);
    });
    await state(page, "state-search-results", vp, async () => {
      await page.getByRole("searchbox").first().fill("pants");
      await sleep(2500);
    });
    await esc();
    // The mega panel opens on hover; fall back to a click if the trigger did not expand.
    const mega = async (label) => {
      const trigger = page.getByRole("button", { name: label, exact: true });
      await trigger.hover();
      await sleep(900);
      if ((await trigger.getAttribute("aria-expanded")) !== "true") await trigger.click();
      await sleep(900);
    };
    await state(page, "state-mega-menu", vp, () => mega("Women"));
    await state(page, "state-mega-menu-men", vp, () => mega("Men"));
    await page.mouse.move(5, 700);
    await sleep(600);
  } else {
    await state(page, "state-mobile-menu", vp, async () => {
      await page.getByRole("button", { name: "Open menu" }).first().click();
      await sleep(900);
    });
    await state(page, "state-mobile-menu-men", vp, async () => {
      await page.getByRole("navigation", { name: "Mobile menu" }).getByRole("button", { name: "Men", exact: true }).click();
      await sleep(600);
    });
    await state(page, "state-search-results", vp, async () => {
      await page.getByRole("searchbox").first().fill("pants");
      await sleep(2500);
    });
    await esc();
  }
  await sleep(THROTTLE_MS);

  await open(page, "/collections");
  await state(page, "state-sort", vp, async () => {
    // Mobile shows sort as the first icon-only toolbar control.
    const sort = desktop ? page.getByRole("button", { name: /Sort by/ }).first() : page.locator('[class*="ShopAllToolbarControlEl"]').first();
    await sort.click();
    await sleep(700);
  });
  await esc();
  await page.mouse.click(5, 5);
  await sleep(400);
  await state(page, "state-filter", vp, async () => {
    await page.getByRole("button", { name: "Filter" }).first().click();
    await sleep(900);
  });
  await state(page, "state-filter-expanded", vp, async () => {
    const dialog = page.getByRole("dialog").filter({ hasText: "Filters" });
    await dialog.getByRole("button", { name: "Product" }).click();
    await sleep(300);
    await dialog.getByRole("button", { name: "Color" }).click();
    await sleep(300);
    await dialog.getByRole("button", { name: "Size" }).click();
    await sleep(500);
  });
  await page.getByRole("button", { name: "Close filters" }).click({ timeout: 3000 }).catch(() => esc());
  await sleep(600);
  if (!desktop) await open(page, "/collections"); // the filter sheet has no named close control: start clean
  await state(page, "state-quick-add", vp, async () => {
    const btn = page.getByRole("button", { name: "Add to bag", exact: true }).first();
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await sleep(900);
  });
  await esc();
  await sleep(THROTTLE_MS);

  await open(page, "/bestsellers");
  if (desktop) {
    await state(page, "state-bestsellers-5col", vp, async () => {
      await page.getByRole("button", { name: "Show 5 products per row" }).click();
      await sleep(900);
    });
  }
  await sleep(THROTTLE_MS);

  await open(page, "/products/rootsup-pants/m");
  await state(page, "state-pdp-size-selected", vp, async () => {
    const size = page.getByRole("button", { name: "M", exact: true }).first();
    await size.scrollIntoViewIfNeeded();
    await size.click();
    await sleep(500);
  });
  await state(page, "state-pdp-accordion-open", vp, async () => {
    const acc = page.getByRole("button", { name: "Fit and Feel" }).first();
    await acc.scrollIntoViewIfNeeded();
    await acc.click();
    await sleep(700);
  });
  await state(page, "state-size-guide", vp, async () => {
    const guide = page.getByRole("button", { name: "Size guide" }).first();
    await guide.scrollIntoViewIfNeeded();
    await guide.click();
    await sleep(900);
  });
  await state(page, "state-size-guide-measure", vp, async () => {
    await page.getByRole("button", { name: "How to measure" }).click();
    await sleep(700);
  });
  await page.getByRole("button", { name: "Close size guide" }).click().catch(() => {});
  await sleep(600);
  await state(page, "state-lightbox", vp, async () => {
    const img = desktop ? page.locator('main img[alt="RootsUp Yoga Pants"]').first() : page.locator('[class*="GalleryMobileSlideEl"]').first();
    await img.scrollIntoViewIfNeeded();
    await img.click();
    await sleep(900);
  });
  await esc();
  await state(page, "state-add-to-bag", vp, async () => {
    const add = page.getByRole("button", { name: "Add to Bag" }).first();
    await add.scrollIntoViewIfNeeded();
    await add.click();
    await sleep(700);
  });
  await sleep(2500);
  await state(page, "state-cart-with-item", vp, async () => {
    await page.getByRole("button", { name: "Open cart" }).first().click();
    await sleep(1200);
  });
  await esc();
}

await mkdir(`${REF}dump`, { recursive: true });
await mkdir(`${REF}api`, { recursive: true });
const savedApi = new Set();
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const vp of vps) {
    const ctx = await browser.newContext({ viewport: VIEWPORTS[vp], locale: "en-IN", timezoneId: "Asia/Kolkata", isMobile: vp === "mobile", hasTouch: vp === "mobile", deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on("response", async (res) => {
      const url = new URL(res.url());
      const api = url.hostname === "api.shopkshm.com" || (url.hostname === "www.shopkshm.com" && url.pathname.startsWith("/api/"));
      if (!api || res.request().method() !== "GET" || res.status() !== 200) return;
      const key = (url.hostname === "api.shopkshm.com" ? "" : "www_") + url.pathname.replace(/^\//, "").replace(/[^A-Za-z0-9._-]+/g, "_") + (url.search ? "__" + url.search.slice(1).replace(/[^A-Za-z0-9._-]+/g, "_").slice(0, 60) : "");
      if (savedApi.has(key) || !(res.headers()["content-type"] ?? "").includes("json")) return;
      savedApi.add(key);
      try {
        await writeFile(`${REF}api/${key}.json`, await res.text());
      } catch {
        /* body unavailable (navigation raced): skip */
      }
    });
    if (!flag("no-pages")) {
      for (const [name, path] of pages) {
        if (!want(name)) continue;
        try {
          await open(page, path);
          await dump(page, name, vp);
        } catch (e) {
          console.log("FAILED", name, vp, String(e).split("\n")[0]);
        }
        await sleep(THROTTLE_MS);
      }
    }
    if (!flag("no-states")) await runStates(page, vp);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log("api bodies saved:", [...savedApi].join(", "));
