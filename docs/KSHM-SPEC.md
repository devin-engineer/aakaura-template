# KSHM storefront — structural spec (Phase 1 recon)

Source: https://www.shopkshm.com, public pages only, captured 2026-12-24.
Purpose: rebuild the *template* (structure, behaviour, layout rhythm) for Aakaura. KSHM's copy, fonts, colours, logo and code are not reused. KSHM's **images** are used as placeholder imagery, with the owner's approval, because this template is not published (see "Placeholder imagery" below).

## Evidence index

| ID | What | Where |
|---|---|---|
| E1 | Full-page + state screenshots, 1440×900 and 390×844 | `docs/ref/*.png`, `docs/ref/meta.json` (gitignored) |
| E2 | REA `capture-browser-scenario` run (home → cart → search), network events with response bodies | `docs/rea/scenario-home-flows.json`, `docs/rea/evidence-home-flows-partial.json` (gitignored; the run was cut at the 240 s deadline during the search step, so the evidence is partial; network events up to and including the search open are retained) |
| E3 | Accessibility snapshots (Playwright MCP) of home, `/collections`, PDP, `/conscious-drops`, mobile home | taken live, summarised below |
| E4 | `getComputedStyle` measurements at 1280 and 390 wide (header, cards, drawers, PDP, footer, drops grid) | values quoted inline below |
| E5 | Network request/response bodies (MCP): `/shop-all-product-list`, `/product-card-config`, `/cart-popular-picks`, `/meta/events`, `/size-advisor/:handle` | quoted shapes in "Data flow" |
| E6 | localStorage after add-to-bag: key `kshm_cart` | "Cart" section |

REA notes: REA 7.2 needs Node ≥22.23 (used nvm's v26.12.1 for REA only; the template itself runs on Node 20). The skill install (`npx skills add`) / `rea-agents setup` were **not** run, because both edit agent config outside this folder; the CLI fallback (`npx -y rea-agents@latest … --json`) was used instead, as the prompt allows.

## Platform facts (E2, E5)

- Next.js App Router frontend (`?_rsc=` flight requests for every route prefetch; default Next 404 page `404: This page could not be found.`).
- Styled-components (`Header-styles__StickyHeaderShellEl-sc-…`).
- Backend: `api.shopkshm.com` (custom CMS + Shopify catalogue IDs). Checkout: GoKwik (`gkx.gokwik.co`, `pdp.gokwik.co` iframe). Login: OTP via GoKwik KwikPass.
- Prices are INR integers. Shopify variant IDs are the cart line keys.

## Breakpoints & grid (E4)

| Token | Mobile (390) | Desktop (1280/1440) |
|---|---|---|
| Page gutter | 20px | 30px |
| Header inner padding | 12px 20px 0 | 12px 30px 0 |
| Ticker height | 32px | 32px |
| Header height (below ticker) | ~70px | 68px |
| PLP grid | 2 cols, 10px gap | 3 cols @1280 / 4 cols @1440 (333px), 16px col gap, 24px row gap |
| Bestsellers grid | 2 cols | 4 cols, with "4 / 5 per row" toggle |
| Drops grid | 1 col | 3 cols, 40px row × 16px col gap, padding 40 30 64 |
| Blog grid | 1 col | 3 cols, 16px gap |
| Home rail card width | ~80vw (311px) | ~4.3 visible cards, scroll-snap |
| PDP | stacked | gallery ≈ 640px (1 large + 2 stacked thumbs) + info col 550px starting x=700 |

Breakpoints used: <768 mobile, 768–1199 tablet, ≥1200 desktop.

## Measured tokens (E4), re-tokenised for Aakaura

| Role | KSHM measured | Aakaura token |
|---|---|---|
| Body UI font | geometric sans, 14/16px | `font-sans` (Inter-like: Manrope) |
| Display font | serif 36px rail heads, variable sans 48–52px page heroes | Cormorant Garamond |
| Ticker | 13px/500, letter-spacing .26px | `text-[13px] font-medium tracking-[.02em]` |
| Nav link | 16px/400, gap 20px | same |
| Rail heading | 36px serif, 2-tone split ("Fresh" + "Drops") | 40px Cormorant, gold accent word |
| Rail subtitle | 18px, 60% ink | same |
| Card title | 15–16px/500 | same |
| Card subtitle | 14px/400, 60% ink | same |
| Card price | 16–18px/400 | same |
| Badge | 11–12px/450, padding 4–6 × 10–12, radius 0 4 4 0 (ribbon flush left) | same geometry |
| PDP H1 | 32px/450 | 36px Cormorant |
| PDP price | 24px/450 | same |
| Page H1 (policy/faq/contact/wishlist) | 32px/450 | 40px Cormorant |
| Radii | card 12, image 6, chip 8, drawer 20, filter panel 12, pills 24/26 | `radius.card 12 / img 6 / chip 8 / panel 20 / pill 999` |
| Card border | 1px rgba(0,0,0,.06) | `ink/6` |
| Backdrop | rgba(0,0,0,.45) (filter, size guide); mega-menu .8 | `ink/45`, `ink/80` |
| Drawer shadow | 0 0 24px rgba(0,0,0,.12) | same |
| "Shop Now" hero CTA | 18px/500, pad 10×30, radius **26px 0** (leaf shape), 1px border | same leaf shape |
| "See All" pill | pad 10 20 10 24, radius 24, .5px border | same |
| Rail arrow | 44px circle, bg ink/6, at 37% from top | same |
| Primary button | 48px tall, radius 24, filled accent; secondary is 1px outline | gold fill / ink outline |

Motion (E4):
- Header hide/show: `top` 0 ↔ −68px, `transition: top .42s cubic-bezier(.22,1,.36,1)`. Hides on scroll down, reappears on scroll up (sticky).
- Drawers (cart, search): `transform .4s cubic-bezier(.25,.46,.45,.94)` slide from right.
- Mega-menu overlay: `opacity .35s, visibility .35s`.
- Button colour changes: `.2s`.

Visual details confirmed from screenshots (E1):
- The header row is a **floating rounded bar** (radius about 12, inset 15px from the viewport edges, translucent white) sitting over the hero. The sale and drops links are tinted accent colours. The utilities are four 20px line icons (search, heart, bag, user).
- The hero carousel has pagination dots bottom-left and round prev/next buttons bottom-right.
- Card hover: second image fades in (primary/secondary image pair per listing item).
- Hero: carousel with prev/next buttons, 4 slides.
- Marquee strip: continuous horizontal loop (repeated 4× for seamless loop).

## Global chrome

### Ticker (top bar)
Single-line promo link (e.g. "A New Dawn Awaits | **15%** OFF | Code: **CODE**"), 32px, links to a collection. Content from `/api/ticker`, can change per route.

### Header (desktop)
`[logo] [Primary nav: Women ▾ | Men ▾ | Sale link | Drops link | About Us] … [Utilities: Search (button) | Wishlist (link) | Cart (button, count badge) | Login (link)]`
- Women/Men are buttons opening a full-width mega panel over a dark overlay (`rgba(0,0,0,.8)`), on hover/click.
- Sticky with hide-on-scroll-down / show-on-scroll-up.
- Transparent over the home hero, solid elsewhere.
- Cart button label changes to `Open cart, N items`.

### Header (mobile)
`[logo] … [Wishlist] [Cart] [Open menu]`. The ticker sits inside the banner.

### Mobile menu (E3, mobile snapshot)
Full-height panel:
1. Search box ("Search products").
2. Segmented tabs: Women | Men (switch the list below).
3. Accordion "Pants" (expanded): sub-links with bold name + descriptor line ("**Yoga Functional** Pants / For on & off the mat").
4. Flat links: Bestsellers, Sale, Top Wear, Shop All, Drops, Shorts.
5. Accordion "Shop by Utility": Yoga, Travel, Work.
6. About Us.
7. Footer link: "Sign up / Login".

### Mega menu (desktop)
Same tree as the mobile menu for the hovered audience, laid out in columns over the overlay.

### Search overlay (E3, E2)
Right-side panel (430 × viewport−40, inset 20px, radius 20) with:
- Header: "Search" h2 + "Close search".
- Searchbox "Search products".
- Empty query: "Most searched" + chips (KSHM shows "No popular searches yet.").
- Typed query: debounced fetch `/search?q=…`, a "Products" list (thumb, title, price, link to PDP with `?variant=`) and a "Clear" button.
- Fires Meta `Search` with `search_string`.

### Cart drawer (E3, E6)
Right panel, 420 wide, inset 20px, radius 20, slides in.
- Header: "My Bag" + "(N items)" + close.
- **Empty:** "Bag looks empty" / "Looks like you haven't added anything yet" / [Start Shopping → /collections] + "Other Popular Picks" mini-rail (`/cart-popular-picks`, 7 items).
- **With items:** a line per item (image link, title link, price, colour, `Size: XS`, qty stepper − 1 +); an upsell offer card ("Buy any 3 … for ₹…"), a coupon hint ("SAVE10 10% OFF on 1st purchase", copy button), `Total: ₹…`, [Checkout].
- State persisted in `localStorage.kshm_cart` as an array of `{id, variant_id, product_id, title, variant_title, quantity, price, image, url, product_handle, options:{Color,Size}, gender}`.
- Checkout opens a GoKwik iframe (not exercised).

### Add-to-bag feedback (screenshot E1 `state-add-to-bag`)
- A toast (`role=status`) under the header: "1 item added to your Bag" + product name + "Dismiss notification"; auto-hides after a few seconds.
- On the PDP the [Add to Bag][Buy Now] pair becomes a single [Go to Bag] button that opens the drawer.
- If no size is chosen, the first available size is used (`ref=xs`).

### Footer (E3, E4)
Outer block on the light accent background, radius 40 on the top-left, padding 40 30 20, 30px gap:
1. **Instagram band:** "We're on the Gram" (32/450) + line "Let's celebrate this beautiful life, together." + [Follow Us] + horizontally scrolling image strip.
2. **Inner dark block:**
   - Left: logo, newsletter line "Join us not to miss out…", an email field + [Subscribe] (pill, radius 20) and Socials (Facebook, Instagram, WhatsApp, LinkedIn icons).
   - Right: three columns. **Catalogue**: About Us, Shop All, Drops, Bestsellers, Blogs. **Get In Touch**: Contact Us. **Help**: Shipping & Delivery, Return & Exchange, Order Tracking (external GoKwik tracking URL), FAQ's. Column labels are 18/450.
   - Legal row: "© 2026 BRAND All rights reserved", CIN line, Privacy Policy | Terms & Conditions.
   - Huge tagline in the display font at 10% opacity (128px desktop, 80px mobile, wraps).

## Product card anatomy (E3, E4, E5)

Two templates:

**Rail card** (home, recommendations): link → `role=group` named by the title.
- Card: white, padding 8, radius 12, 1px border at 6%.
- Image box (radius 6): primary image with the secondary fading in on hover.
- Top-right **wishlist** button (white/30, radius 4, padding 6, heart icon).
- Bottom-left **rating pill** (white/80, `★ 4.8 | 36`, aria-label "Rated 4.8 with 36 reviews").
- **Badges** stacked flush left under the image top: e.g. "Limited Release", "New-In", "First-time Ever", "Restocked". Each badge has its own bg/text colour from the API (`tags[{label, backgroundColor, textColor}]`).
- Below the image: title (500) + subtitle (category or colour, 60%) on the left; price on the right.

**Quick-add PLP card** (`productCardTemplate: "quick_add"`, E5 `/product-card-config`):
- Same parts, but the image box is a button-like preview (`… image preview`).
- 36px round **Add to bag** button at the image's bottom-right (accent fill) opens a quick-add size picker.
- Whole-card button "Add {title}" (`quickAddOpenOnCardClick: true`).
- Subtitle shows the **colour name** (`colorDisplay: "name"`).
- One card per colour variant (the listing is variant-level).
- Image ≈ 293×400 at 1280 (aspect ≈ 0.73, i.e. 11:15); card height 472.

PLP grids insert a **promo tile** ("Shop Now" over an image) at about position 4.

## Pages

### `/` Home (E1 `home-*`, E3)
1. **Hero carousel**: 100vh, 4 slides, each a full-bleed image + [Shop Now] leaf CTA bottom-left; prev/next buttons. The header overlays it.
2. **Rail "Fresh Drops"**: split heading (word 1 + accent word 2), subtitle "New Shapes. Same Feeling.", [See All] pill → /collections; horizontal carousel of rail cards, Next arrow. Section ≈ 559px tall on desktop.
3. **Categories section**: H2 "Crafted to work across different lifestyles." + a decorative script line; 3 articles, each an image + short line + link pill ("Yoga Pants", "Travel Pants", "Work Pants").
4. **Rail "Most Loved Designs"**: same anatomy as rail 2.
5. **"People of BRAND"** (tinted bg): testimonial quote + name + role on the left; a portrait with a pinned mini product card on the right.
6. **"Rooted in" about teaser**: image band with an [About BRAND] link.
7. **Chakra colour section**: eyebrow "Color of Chakras"; a 7-button radio group (Chakra n of 7); the active chakra shows a name, a line and [Shop Chakra] (→ /collections?color=…); 2 product cards to the right.
8. **Trust marquee**: 56px accent strip, looping ("Consciously Crafted in India · Styled and loved by 3,00,000+ · Easy Returns within 5 days").
9. **"Real people. Real movement."** UGC grid: tall left tile + 2×2 tiles, each linking to a PDP; "Tag @handle" line.
10. **First-purchase discount band**: big "10% OFF" + "on your first purchase" + [Use SAVE10] pill. Padding 40 30, 320px tall.
11. Footer.

Mobile: same order; rails show about 1.2 cards; categories stack.

### `/conscious-drops` Drops (E3, E4)
1. Intro band, 450px, dark image background: eyebrow "CURATED DROPS" (18px, 65% white), headline "Crafted beyond the everyday line." (48/425), line "Handpicked for special moments. Limited pairs. No restocks."
2. Drops grid (3 cols desktop). Each `article`:
   - Header row: **edit pill** (accent fill, white, radius 16, e.g. "Tyohar Edit") + **status pill** (white, 60% ink: "SOLD OUT" / "In Stock").
   - Link card (611px tall image) with overlay: a large drop **number** ("5"), "October 2026", "300 Pieces", name (H2 32/450 white), description, price.
   - Ordered newest first, numbered descending.

### `/collections` Shop All (E3, E4)
1. Visually hidden H1 + a 37px breadcrumb/title strip.
2. Hero band, 450px: image + centred 2-line tagline (52px).
3. "Shop by category" chip row: 180×212 cards (radius 20, 1px border), each a 164px square image + label; 40px gap; centred.
4. **Toolbar** (white, padding 16 0): "79 products", [Sort by: ▾] popover, [Filter] button, and a Male/Female switch (swaps listing images and the filtered set; URL `?type=m|f`).
5. Quick-add grid with a promo tile.
6. "Why BRAND Feels Unique?" — 3 feature blocks (H3 + line).
7. Footer.

**Sort popover** (`dialog "Sort options"`): What's New · Popularity · Price: High to Low · Price: Low to High. Sort is a URL param `sort=whats-new`.

**Filter panel** (`dialog`, heading "Filters"): fixed right, 420 × (vh−40), inset 20, radius 12, 1px border; backdrop .45. Body has accordions **Product** (checkbox per product, expanded first), **Color**, **Size**. Footer: [Reset] outline + [Apply] filled, both 48px, radius 24. Filters go into URL params (`color=…&color=…`).

### `/collections/[slug]` (e.g. year-end-sale; new-year-celebration 308-redirects)
1. Breadcrumb "Shop All / Year End Sale".
2. Campaign hero: big title art + a row of product-name chips ("Scroll to Boxate Yoga Pants" buttons with 2 feature bullets each).
3. Male/Female switch.
4. **Grouped listing**: per product an H2 + description + "What's the hype?" bullets, then a 4-col quick-add row of its colour variants + "See more of {product}". A sticky product nav ("Products in this category") scroll-spies the groups.
5. Real movement UGC → Why-BRAND features → footer.
Simpler collections (yoga-functional-pants etc.) use the Shop All layout.

### `/bestsellers`
Hero band (450px: "Bestsellers / We thrive, thanks to these.") → toolbar (count, sort, filter, **4/5 per row** toggle) → quick-add grid (4 col) → Why-BRAND → footer.

### PDP `/products/[handle]/[audience]?variant=<id>` (E3, E4)
Route pattern: `/products/{handle}/{m|f}?variant={shopifyVariantId}`; the audience segment selects the model images and the fit.
1. **Hero banner**: full-viewport lifestyle image + "Scroll to product" button.
2. **Main row** (padding 48 30 40):
   - **Gallery**: a large image (398×563) with a "How To Style" chip; 2 stacked thumbs (226×275, radius 12); a second row of large image + 2 thumbs; a model-size caption on one thumb ("Male model: 5'11", size M."). Clicking an image opens a lightbox.
   - **Info column** (550 wide):
     - Breadcrumb "Shop All / Category".
     - H1 + one-line description.
     - Rating button "4.7 (357 reviews)" that scrolls to reviews.
     - Material line ("Rich *Loom-Cotton*").
     - Price (24/450) + "Inclusive of taxes".
     - Coupon cards (3 horizontally: label + code + Copy).
     - **Choose your fit**: Women's / Men's segmented (36px, radius 8; selected has an accent border and tint).
     - **Choose your color**: label shows the current colour; 40×40 swatch buttons, radius 8, selected border 50% ink.
     - **What's your size?** + [Size guide] link (12/500 accent); size buttons 52×36, radius 8, 1px border at 10%; "Selected size: Waist: 28", Length: 37"".
     - CTA row: [Add to Bag] (outline accent pill, 48px) + [Buy Now] (filled), splitting the width. After add, a single [Go to Bag].
     - "Receive it by?": pincode field + [Check].
     - Info pair: "Ships Tomorrow / PAN India. Learn More" + "Easy Returns / within 5 days. Learn More".
     - Accordions: Fit and Feel · Material and Care · Returns & Exchange.
3. **Story stack**: "The Design Diary" (eyebrow BEHIND THE CRAFT) → "Where can you wear these?" performance meter (4 cards with a 5-dot rating) → a fabric marquee → 3 feature callouts → "Why BRAND Feels Different" comparison (regular vs ours) → **"Questions we often hear"** (4 Q&A articles + See more) → "Pair It Your Way" community carousel → **Customer reviews** ("What they're saying", average + "Based on N ratings", histogram, review cards, See more).
4. **"More from {category}"** rail with prev/next buttons (prev disabled at start).
5. Footer.

**Size guide** (dialog named after the product): centred, 634×580, radius 20, backdrop .45; tabs [Size Guide][How to measure]; "Reviews: Fits true to size"; IN/CM toggle; table Size × measurements; close button.

Data: the PDP is server-rendered (RSC). Client calls: `POST /product-views`, `GET /size-advisor/{handle}`.

### `/about-us`
Sections:
1. "Ancient spirit, modern expression": image + manifesto paragraph.
2. "Our story": H2 + intro + year timeline (2022…, H3 per milestone).
3. "Made by hands": artisans image + text.
4. "The fabric philosophy": "Why Choose Us?" with feature points.
5. "Explore BRAND": 6-col category tiles (descriptor + name).
6. Trust marquee.
7. People of BRAND.
8. Footer.

### `/blogs`
Header: H1 + one-line description. Category tab nav ("Blog categories": All, News, …). The first post is featured (H2 40px serif); the rest sit in a 3-col grid of cards (image, category eyebrow, date, H2 28px serif). Pagination: First · Prev · "1 of 8" · Next · Last.

### `/blogs/[slug]`
Article column 840px centred:
- Breadcrumb "Blogs / title", category eyebrow, H1 (40 serif), "By {author}", date, a standfirst line.
- Body with images and H3 subheads.
- "Related Articles" (H2 32) as a 3–4 card grid.

### `/contact-us`
"Get in Touch" H1 + line → 2-col: form (Name*, Email*, Phone* + [Verify], Message* "Minimum 3 words", [Send Message]) and info blocks (Our Office, Manufacturing Unit, Country of Origin).

### `/faq`
H1 "Frequently Asked Questions" + accordion list (button = question, region = answer). Single column, max ≈ 840.

### Policy pages
`/shipping-and-delivery`, `/returns-and-exchanges`, `/privacy-policy`, `/terms-and-conditions`: an H1 (32/450), an optional standfirst, then prose with H2 subsections in a centred column (padding-top 40, about 840 wide).

### `/login` (layout only)
A rounded card with 2 columns, 626px tall:
- Left: image + overlay copy "New to BRAND? / Grab 10% OFF / on your first online order…".
- Right: H1 "Login for exclusive offers!", country code button (+91) + mobile field, [Request OTP], checkbox "Notify me about launches…", legal line with links.

### `/wishlist`
Header block: H1 "My Wishlist" + "All your favourite pairs are saved here." + "0 products". Empty state: illustration, "No favorites spotted", "Looks like you haven't added anything yet", [Explore Now]. Filled state: quick-add grid. Stored client-side.

### Order tracking
The footer link goes to an external GoKwik tracking page. Aakaura gets a local `/track-order` stub (order ID + phone/email form, no submit to any backend).

### 404
Default Next.js 404. Aakaura gets a branded `not-found`.

## Data flow (E2, E5)

| Surface | Request | Shape (abridged) |
|---|---|---|
| Ticker | `GET /api/ticker` | text + link |
| Home sections | `GET api/home/product-spotlight`, `/categories-section`, `/people-kshm`, `/rooted-in`, `/marquee-strip`, `/real-movement`, `/discount-section` | one CMS doc per section, with typography per breakpoint |
| Listing (all PLPs + rails) | `GET api/shop-all-product-list` | `[{_id, productId, colorId, colorLabel, productHandle, title, malePrimaryImageUrl, maleSecondaryImageUrl, femalePrimaryImageUrl, femaleSecondaryImageUrl, …}]` — variant (colour)-level rows with 2 images per audience |
| Card config | `GET api/product-card-config` | per-PLP-type `{colorDisplay, productCardTemplate:"quick_add", quickAddOpenOnCardClick}` + typography |
| PLP settings | `GET api/category-page-settings/storefront` | per page type |
| Cart picks | `GET api/cart-popular-picks` | `{heading, headingAccent, productOrder, products:[{id, title, subtitle, colorLabel, priceText, productHandle, shopifyVariantId, imageUrl, tags:[{label, backgroundColor, textColor}], ratingText, reviewCountText}]}` |
| Search | `GET api/search/init`, `GET api/search?q=`, `POST api/search/track` | product hits |
| PDP | RSC page payload + `POST api/product-views`, `GET api/size-advisor/{handle}` → `{male, female}` | |
| Cart | client-only, `localStorage.kshm_cart` | see Cart drawer |
| Currency | `GET api/currency-rates`, `/api/visitor-country` | |

The Aakaura mock data (`src/data/*.json`) copies these shapes: products → variants (colour) → sizes; listing rows are variant-level; `tags[]` carry badge colours; `rating` is nullable.

## Tracking hooks (E2, E5)

| Vendor | Events seen | Where |
|---|---|---|
| Meta Pixel + server CAPI (`POST api/meta/events`) | `PageView` (every route), `ViewContent` (PDP load: `{currency:"INR", value, content_ids:[variantId], content_type:"product"}`), `AddToCart` (same payload), `Search` (`search_string`) | client + server mirror with a shared `event_id` for dedup |
| GA4 (`G-…`) via GTM | `page_view`, scroll events | gtag |
| Google Ads conversion | page_view | |
| MS Clarity | session replay | |
| GoKwik snowplow | checkout/KwikPass | |
| Internal | `api/analytics/scroll-depth`, `api/search/track`, `api/product-views` | |

`InitiateCheckout` / `Purchase` were not observed: they fire inside the GoKwik checkout, which was not opened. The template exposes `track('PageView' | 'ViewContent' | 'AddToCart' | 'Search' | 'InitiateCheckout' | 'Purchase', payload)` as a typed no-op.

## Route list (KSHM → Aakaura)

| KSHM | Aakaura template |
|---|---|
| `/` | `/` |
| `/conscious-drops` | `/aura-drops` (same "Drops" page type) |
| `/collections` | `/collections` |
| `/collections/[slug]` | `/collections/[slug]` (one slug per Aakaura collection + `gifting`) |
| `/bestsellers` | `/bestsellers` |
| `/products/[handle]/[m\|f]?variant=` | `/products/[handle]?variant=` (no audience segment; Aakaura products are not gendered, see mapping) |
| `/about-us`, `/blogs`, `/blogs/[slug]`, `/contact-us`, `/faq` | same |
| 4 policy pages | same |
| `/login`, `/wishlist` | same |
| external GoKwik tracking | `/track-order` |
| Next default 404 | branded `not-found` |

## Component inventory

Each template element carries KSHM's component name in a dev-only `data-k` attribute (`src/lib/parity.ts`), so `npm run parity` can pair it with the reference DOM.

| KSHM element | Template component |
|---|---|
| Ticker | `AnnouncementBar` |
| Sticky header + desktop nav | `Header` |
| Mega menus (Shop by Chakra / Collections) | `MegaMenu`, `nav/mega.ts` |
| Mobile menu (grows in place inside the nav card) | `MobileMenu` (uses `useModal` from `Overlay`) |
| Search drawer and in-menu results | `SearchOverlay`, `nav/SearchBody` |
| Mini cart: empty, filled, popular picks, offer | `CartDrawer`, `cart/CartLineRow`, `cart/CartPicks`, `cart/CartPromo`, `cart/EmptyBagArt` |
| Add-to-bag toast | `Toast` |
| Footer, newsletter, Instagram band | `Footer`, `Newsletter` (no network submit), `InstagramStrip` |
| Home sections | `home/HomeHero` → `HeroCarousel`; `home/HomeRail` → `home/RailCarousel` + `SpotlightCard`; `home/HomeCategories` → `CategoryTiles`; `home/HomePeople` → `home/PeopleSection`; `home/HomeRooted` → `AboutTeaser`; `home/HomeChakras` → `ChakraSection`; `home/HomeMarquee` → `Marquee`; `home/HomeMovement` → `UgcGrid`; `home/HomeDiscount` → `DiscountBand` |
| Shop All / Bestsellers listing | `CollectionGrid` (toolbar, grid, promo placement), `listing/ProductCell`, `listing/ViewSwitch`, `listing/useListingParams`, `PromoTile`, `SortMenu`, `FilterSortPanel`, `PageHero`, `CategoryChips`, `FeatureTrio` |
| Listing product card | `ProductCard` (hover swap on desktop, swipe carousel on mobile) |
| Quick-add modal | `QuickAddSheet`, `quick-add/*` |
| Category page (hero card strip, product bands, bottom product nav) | `app/collections/[slug]`, `category/*` |
| PDP hero, gallery, lightbox | `pdp/Hero`, `pdp/HeroScrollButton`, `PdpGallery`, `pdp/GalleryLightbox` |
| PDP buy box, pickers, delivery, accordions, sticky bar | `ProductDetail`, `VariantPicker` (`ViewPicker`), `pdp/InfoParts`, `pdp/Delivery`, `pdp/BuyButtons` |
| Size guide | `SizeGuide` |
| PDP story sections | `PdpStory` → `pdp/StoryDiary`, `StoryMeter`, `StoryNatural`, `StoryMobility`, `StoryFeels`, `StoryQuestions`, `StoryStyle`, `StoryReviews`, `StoryRecommended` |
| Rating pill / PDP rating | `Rating` (hidden while `rating` is `null`; the PDP shows "Be the first to review") |
| Badge ribbon, price | `Badges`, `Price` (TODO flag on placeholder prices) |
| "From the vault" clip card | `VideoCard` (poster until the clip plays; no autoplay under reduced motion) |
| Back-to-top button | `ScrollToTopButton` |
| Drops page | `drops/DropsView` |
| About page sections | `about/*` |
| Blogs list, post, FAQ, login | `pages/BlogsView`, `BlogCard`, `pages/BlogShareBar`, `pages/FaqAccordion`, `pages/LoginView` |
| Contact, policies, track order | `ContactForm`, `ContentPage`, `PolicyPage`, `TrackOrderForm` |
| Wishlist | `WishlistView` |
| Overlay plumbing | `Overlay` (portal, backdrop, focus trap, Esc, scroll lock, focus return), `Collapse` in `Accordion` |

## Content mapping decisions (KSHM slot → Aakaura)

| KSHM slot | Aakaura |
|---|---|
| Nav "Women" ▾ (mega) | "Shop by Chakra" ▾ — 7 chakras |
| Nav "Men" ▾ (mega) | "Collections" ▾ — 7 collections with descriptor lines |
| "Year End Sale" link | "Gifting" → `/collections/gifting` |
| "Conscious Drops" | "Drops" → `/aura-drops` |
| "About Us" | "About" |
| Male/Female listing switch (swaps image set) | "Product / Styled" switch (swaps the listing to the lifestyle image set), same control and URL param (`?view=styled`) |
| PDP "Choose your fit" (Women's / Men's) | "Choose your view" (Product / Styled photos), `ViewPicker` in `VariantPicker` |
| PDP colour swatches | finish swatches (hidden when a product has one finish) |
| PDP size guide (waist/length) | "Size & care guide" (dimensions in IN/CM) |
| Chakra colour section | used as-is: Aakaura's 7 chakras |
| Ratings/reviews | `rating: null` → hidden on cards; PDP shows "Be the first to review" |
| Prices | placeholder numbers flagged `priceTodo: true`; shown with a "TODO" marker in dev |
| Testimonials, UGC | clearly labelled placeholders |

## Placeholder imagery

The template is not published, so the owner approved KSHM's photos, banners and decorative artwork as stand-ins until Aakaura photography exists. Every borrowed image is an absolute URL in `src/data/*.json` (hosts allowed in `next.config.ts`; the CDN entries are marked there). Customer review photos are never used. To swap in real imagery, replace those URLs with Aakaura Cloudinary ids or URLs; `imageUrl()` in `src/lib/format.ts` handles both. The logo, the watermark wordmarks and every text string are Aakaura's (`brand` in `src/theme/tokens.ts`).
