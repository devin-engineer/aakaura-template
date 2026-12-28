// How each reference dump (docs/ref/dump/<name>-<vp>.geo.json) is reproduced on the local template:
// the route to open and, for overlay states, the interaction that opens it.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const top = (page, y) => page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y);

export const routes = {
  home: "/",
  "conscious-drops": "/aura-drops",
  collections: "/collections",
  "collection-year-end-sale": "/collections/gifting",
  "collection-yoga-functional-pants": "/collections/aayam",
  "collection-festive-special": "/collections/aamoria",
  bestsellers: "/bestsellers",
  pdp: "/products/aayam-root",
  "about-us": "/about-us",
  blogs: "/blogs",
  "blog-post": "/blogs/placeholder-story-of-the-seven-chakras",
  "contact-us": "/contact-us",
  faq: "/faq",
  "shipping-and-delivery": "/shipping-and-delivery",
  "returns-and-exchanges": "/returns-and-exchanges",
  "privacy-policy": "/privacy-policy",
  "terms-and-conditions": "/terms-and-conditions",
  login: "/login",
  wishlist: "/wishlist",
  "not-found": "/this-page-does-not-exist",
};

/** name → { route, run(page, vp) }. `run` leaves the page in the state the reference dump captured. */
export const states = {
  "state-header-scrolled-down": { route: "/", run: async (page) => (await top(page, 1400), sleep(900)) },
  "state-header-scrolled-up": { route: "/", run: async (page) => (await top(page, 1400), await sleep(900), await top(page, 1100), sleep(900)) },
  "state-cart-empty": { route: "/", run: async (page) => (await page.getByRole("button", { name: "Open cart" }).first().click(), sleep(900)) },
  "state-search": { route: "/", run: async (page) => (await page.getByRole("button", { name: "Search" }).first().click(), sleep(900)) },
  "state-search-results": {
    route: "/",
    run: async (page, vp) => {
      await page.getByRole("button", { name: vp === "mobile" ? "Open menu" : "Search" }).first().click();
      await sleep(900);
      await page.getByRole("searchbox").first().fill("heart");
      await sleep(1500);
    },
  },
  "state-mega-menu": { route: "/", run: async (page) => (await page.getByRole("button", { name: "Shop by Chakra" }).hover(), sleep(900)) },
  "state-mega-menu-men": { route: "/", run: async (page) => (await page.getByRole("button", { name: "Collections", exact: true }).hover(), sleep(900)) },
  "state-mobile-menu": { route: "/", run: async (page) => (await page.getByRole("button", { name: "Open menu" }).first().click(), sleep(900)) },
  "state-mobile-menu-men": {
    route: "/",
    run: async (page) => {
      await page.getByRole("button", { name: "Open menu" }).first().click();
      await sleep(900);
      await page.getByRole("navigation", { name: "Mobile menu" }).getByRole("button", { name: "Collections", exact: true }).click();
      await sleep(600);
    },
  },
  "state-sort": { route: "/collections", run: async (page) => (await page.getByRole("button", { name: /Sort by/ }).first().click(), sleep(700)) },
  "state-filter": { route: "/collections", run: async (page) => (await page.getByRole("button", { name: "Filter" }).first().click(), sleep(900)) },
  "state-filter-expanded": {
    route: "/collections",
    run: async (page) => {
      await page.getByRole("button", { name: "Filter" }).first().click();
      await sleep(900);
      const dialog = page.getByRole("dialog").filter({ hasText: "Filters" });
      for (const label of ["Chakra", "Product", "Finish"]) {
        await dialog.getByRole("button", { name: label }).click();
        await sleep(300);
      }
    },
  },
  "state-quick-add": {
    route: "/collections",
    run: async (page) => {
      const btn = page.getByRole("button", { name: "Add to bag", exact: true }).first();
      await btn.scrollIntoViewIfNeeded();
      await btn.click();
      await sleep(900);
    },
  },
  "state-bestsellers-5col": { route: "/bestsellers", run: async (page) => (await page.getByRole("button", { name: "Show 5 products per row" }).click(), sleep(900)) },
  "state-pdp-size-selected": {
    route: "/products/aayam-root",
    run: async (page) => {
      const size = page.getByRole("button", { name: "M", exact: true }).first();
      await size.scrollIntoViewIfNeeded();
      await size.click();
      await sleep(500);
    },
  },
  "state-pdp-accordion-open": {
    route: "/products/aayam-root",
    run: async (page) => {
      const acc = page.getByRole("button", { name: "Shape and Feel" }).first();
      await acc.scrollIntoViewIfNeeded();
      await acc.click();
      await sleep(700);
    },
  },
  "state-size-guide": {
    route: "/products/aayam-root",
    run: async (page) => {
      const guide = page.getByRole("button", { name: "Size guide" }).first();
      await guide.scrollIntoViewIfNeeded();
      await guide.click();
      await sleep(900);
    },
  },
  "state-size-guide-measure": {
    route: "/products/aayam-root",
    run: async (page) => {
      const guide = page.getByRole("button", { name: "Size guide" }).first();
      await guide.scrollIntoViewIfNeeded();
      await guide.click();
      await sleep(900);
      await page.getByRole("button", { name: "How to measure" }).click();
      await sleep(700);
    },
  },
  "state-lightbox": {
    route: "/products/aayam-root",
    run: async (page) => {
      const img = page.getByRole("button", { name: "View image 1" }).first();
      await img.scrollIntoViewIfNeeded();
      await sleep(1500); // let the gallery hydrate before the DOM click
      // The Next.js dev indicator can sit over the image on mobile; click the element directly.
      await img.evaluate((el) => el.click());
      await sleep(900);
    },
  },
  "state-add-to-bag": {
    route: "/products/aayam-root",
    run: async (page) => {
      // Scroll to the in-flow size picker first so the mobile sticky bar is visible on both viewports.
      const guide = page.getByRole("button", { name: "Size guide" }).first();
      await guide.scrollIntoViewIfNeeded();
      await sleep(400);
      const add = page.getByRole("button", { name: "Add to Bag" }).filter({ visible: true }).first();
      // The Next.js dev indicator can sit over the mobile sticky bar; click the element directly.
      await add.evaluate((el) => el.click());
      await sleep(700);
    },
  },
  "state-cart-with-item": {
    // The reference opened the bag on the PDP after adding: seed the same line there, then open the bag.
    route: "/products/aayam-root",
    run: async (page) => {
      await page.evaluate(() => {
        localStorage.setItem(
          "aakaura_cart",
          JSON.stringify([
            {
              id: "aayam-root--natural-jute::M",
              variantId: "aayam-root--natural-jute",
              productId: "p001",
              handle: "aayam-root",
              title: "Aayam Wall Hanging · Root",
              variantTitle: "Natural Jute / M",
              options: { Finish: "Natural Jute", Size: "M" },
              price: 2499,
              quantity: 1,
              image: { id: "https://d116dz6qy5a9nd.cloudfront.net/uploads/feaabba1-615e-4b13-b343-8cd4468d7f3e.webp" },
              url: "/products/aayam-root?variant=aayam-root--natural-jute",
            },
          ]),
        );
      });
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
      await sleep(600);
      await page.getByRole("button", { name: "Open cart" }).first().click();
      await sleep(1200);
    },
  },
};
