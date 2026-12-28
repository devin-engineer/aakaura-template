# Aakaura storefront template

A Next.js (App Router) + TypeScript + Tailwind storefront template. Its structure, layout and behaviour mirror shopkshm.com 1:1: page types, routes, section order, grid, spacing, drawers, filters and flows (see `docs/KSHM-SPEC.md`). It ships skinned as Aakaura: KSHM's copy, fonts, colours, logo and code are not used. KSHM's **images** stand in as placeholder imagery, with the owner's approval, because the template is not published; replace them before any launch (see "Placeholder imagery" in `docs/KSHM-SPEC.md`).

## Run

```bash
npm install
npm run dev          # http://localhost:3100
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm run shots        # Playwright screenshots of every route/state → docs/compare/ (dev server must be running)
npm run parity -- home --vp=desktop,mobile --summary   # DOM + style diff against the KSHM reference dump (docs/ref/dump)
```

## Routes

| Route | Page type |
|---|---|
| `/` | Home: hero slider, Fresh Drops rail, categories, Most Loved rail, people section, rooted-in band, chakra picker, marquee, real-movement gallery, discount band |
| `/aura-drops` | Drops (KSHM "Conscious Drops" page type) |
| `/collections` | Shop All: hero with category cards, toolbar (count, sort, filter, Product/Styled switch), grid with promo tiles, quick-add modal, "why" section |
| `/collections/[slug]` | Category page: hero with a product card strip, one band per product with its finishes, fixed bottom product nav with scroll-spy; `gifting` adds the real-movement gallery |
| `/bestsellers` | Shop All page type with the 4/5-per-row toggle |
| `/products/[handle]?variant=` | PDP |
| `/about-us`, `/blogs`, `/blogs/[slug]`, `/contact-us`, `/faq` | Content |
| `/shipping-and-delivery`, `/returns-and-exchanges`, `/privacy-policy`, `/terms-and-conditions` | Policies |
| `/login`, `/wishlist`, `/track-order` | Account-ish (layout only, no auth) |
| `not-found` | 404 inside the site chrome |
| `/api/search?q=` | Search endpoint used by the search drawer and the mobile menu |
| `/api/quick-add?handle=`, `/api/cart-variants` | Product data for the quick-add modal and the bag's size switch |
| `/sitemap.xml`, `/robots.txt` | SEO |

## Re-skin

Edit **`src/theme/tokens.ts`**:
- `brand` sets the name, mark, tagline, socials and site URL.
- `palette` and `colors` set the semantic colour roles. Components only use the role names (`ink`, `accent`, `surface`, `sand`, …).
- `badgeStyles` sets badge colours.
- `radius`, `shadow`, `motion` and `layout` set geometry and timing.

Tailwind reads all of these in `tailwind.config.ts`. Fonts are loaded in `src/app/layout.tsx` (`next/font`); swap them there and keep the `--font-display` / `--font-sans` variables.

Copy and section content live in `src/data/`: `nav.json` (header, mega menus, ticker, popular searches), `footer.json`, `content.json` (FAQ, policies, about, trust lines, discount, "why"), `home/*.json`, `listing.json`, `category.json`, `cart.json`, `pdp/*.json`, `pages/*.json` and `blogs.json`. Placeholders are marked `PLACEHOLDER` / `TODO`.

## Plug in real data

All pages read through **`src/lib/catalog.ts`**. Every function is `async` and returns types from `src/lib/types.ts`. To use Aakaura's API or Prisma, reimplement those functions; callers do not change.
- `getListing(query)` returns variant-level rows: one card per finish, which is KSHM's listing shape.
- `getRail(name)`, `getRailForProducts(handles)` and `getRelated(product)` return product-level rows for carousels.
- `getProduct`, `getProducts`, `getCollection(s)`, `getChakra(s)`, `getDrops`, `getFacets`, `search` and `getBlog*` cover the rest.
- `getReviews(productId)` returns `[]` today. A `null` rating hides the rating pill, and the PDP shows "Be the first to review".
- Images: `ImageRef.id` can be an absolute URL (today's placeholders) or an Aakaura Cloudinary id, which `imageUrl()` in `src/lib/format.ts` transforms.

The cart and wishlist are client-side in `src/components/StoreProvider.tsx`, persisted to localStorage under `aakaura_cart` and `aakaura_wishlist`. Swap that provider for a server cart if needed.

## Checkout & tracking

- The Checkout button in `CartDrawer.tsx` opens a "Checkout goes here" dialog. Plug GoKwik or Razorpay into `startCheckout`.
- `src/lib/track.ts` provides typed no-op `track('PageView' | 'ViewContent' | 'AddToCart' | 'Search' | 'InitiateCheckout' | 'Purchase', payload)`. Register destinations with `addTrackingSink(...)` (Meta Pixel/CAPI, GA4, GTM). They fire from:
  - PageView: on each route change (`PageViewTracker`)
  - ViewContent: on PDP variant view
  - AddToCart: in `StoreProvider.addToCart`
  - Search: in the search drawer and the mobile menu's search
  - InitiateCheckout: from the Checkout button
  - Purchase: not fired yet; it belongs on the checkout success page

## Reference captures

`docs/ref/` (KSHM screenshots and DOM/CSS dumps) and `docs/rea/` (REA evidence) are gitignored reference material and must never ship. `scripts/capture-ref*.mjs` and `scripts/parity/ref-dump.mjs` regenerate them: public pages only, throttled. `scripts/parity/` holds the parity tooling: `outline.mjs` prints a dump as a component tree with boxes and styles, `css.mjs` prints the authored CSS of one component, and `compare.mjs` (`npm run parity`) pairs template elements with reference components through the dev-only `data-k` attribute and reports box and style differences.
