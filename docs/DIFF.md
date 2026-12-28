# Layout diff: KSHM reference vs Aakaura template

How it is measured: `scripts/parity/compare.mjs` (`npm run parity`) loads each template route in headless Chrome
at 1440×900 and 390×844, reproduces the same overlay state as the KSHM capture (`scripts/parity/local.mjs`), and
pairs elements through the dev-only `data-k` attribute, which carries KSHM's component name. It then diffs boxes and
computed layout and type styles. Colours and font families are skin and are not compared. The reference lives in
`docs/ref/dump/` (gitignored). Run one page or state with
`npm run parity -- <name> --vp=desktop,mobile --summary`, or add `--shot --crop=0-1500` for a side-by-side PNG in
`.cache/parity/`.

"Named paired" counts every KSHM component on the page, header and footer included, that has a template counterpart.
"Differ" counts paired elements whose box or layout style differs beyond 1px. Most of those rows come from text
width, because the fonts differ by design.

## Results (2026-12-27)

### Pages

| Page | Desktop paired | Mobile paired | Why the rest is unpaired |
|---|---|---|---|
| Home | 590/680 (87%) | 632/719 (88%) | Rating pills (no ratings), people-card rating row |
| Drops | 246/250 (98%) | 313/316 (99%) | |
| About | 334/350 (95%) | 384/396 (97%) | Marquee items (shorter Aakaura copy) |
| Shop All | 553/676 (82%) | 685/807 (85%) | 34 fewer product cells (45 products vs KSHM's 79), rating pills |
| Bestsellers | 467/580 (81%) | 596/708 (84%) | 37 fewer cells (15 bestsellers vs 52), rating pills |
| Category: yoga-functional-pants → `/collections/aayam` | 412/1053 (39%) | 503/976 (52%) | Catalogue size: KSHM has 8 products × up to 4 finishes, Aakaura 3 × 2. Every category module is paired; see below |
| Category: festive-special → `/collections/aamoria` | 403/722 (56%) | 493/690 (71%) | Same: 5 products vs 3 |
| Category: year-end-sale → `/collections/gifting` | 665/1632 (41%) | 785/1410 (56%) | Same: 12 products vs 6 |
| PDP | 670/962 (70%) | 748/1076 (70%) | Review cards (no reviews by design), 3 sizes vs 6, 2 FAQs vs 4, fewer related products |
| Blogs | 299/307 (97%) | 290/297 (98%) | 5 blog categories vs 6 |
| Blog post | 262/274 (96%) | 323/334 (97%) | Fewer paragraphs |
| Contact | 213/217 (98%) | 274/277 (99%) | |
| FAQ | 167/171 (98%) | 228/231 (99%) | |
| Shipping & delivery | 155/159 (97%) | 216/219 (99%) | |
| Returns & exchanges | 156/164 (95%) | 217/224 (97%) | KSHM policy has more sections |
| Privacy policy | 157/173 (91%) | 218/233 (94%) | KSHM policy has more sections and callouts |
| Terms & conditions | 156/184 (85%) | 214/244 (88%) | Same |
| Login | 162/166 (98%) | 223/226 (99%) | |
| Wishlist (empty) | 155/159 (97%) | 213/219 (97%) | |
| 404 | 1/1 | 1/1 | KSHM shows Next's bare 404; ours keeps the site chrome |

On the category pages, every category module itself is fully paired: hero, card strip, toolbar, motifs, why section.
The unpaired components are repeated instances of the same modules: product bands, cards and their cells, and bottom-nav
pills. Example, yoga-functional-pants desktop: `CategoryHero-desktop` 15/15, `PageHeroShellDesktop` 4/4,
`ShopAllWhyKshmSection-desktop` 36/36, `CategoryPage-desktop` 47/139, `ShopAllProductCard` 98/387,
`ProductRatingPill` 0/138.

### Overlay and scroll states

| State | Desktop paired | Mobile paired | Notes |
|---|---|---|---|
| Header scrolled down / up | 590/680 | 632/719 | Hide on scroll down, return on scroll up |
| Mega menu (Shop by Chakra / Collections) | 658/748 | – | `DesktopMegaMenu` 72/72 |
| Mobile menu (both tabs) | – | 632/719 | Grows in place inside the nav card, like KSHM; `SiteNav-mobile` 94/94 |
| Search drawer | 648/744 | – | |
| Search results | 621/866 | 595/838 | 6 results for "heart" vs KSHM's 138 for "pants" |
| Bag, empty | 680/813 | 722/852 | Pick cards' rating pills |
| Bag, with item | 792/1127 | 869/1241 | Opened on the PDP, as in the reference; `MiniCart` 11/11, `MiniCart-filled` 44/44, `MiniCart-empty` picks 86/87 |
| Add-to-bag toast | 708/1005 | 785/1119 | `StorefrontToast` 20/20 |
| Sort | 558/681 | 701/823 | |
| Filter / filter expanded | 609/767, 662/798 | 753/970, 862/1008 | Fewer facet options (smaller catalogue) |
| Quick add | 642/780 (modal 89/104) | 775/912 (modal 90/105) | 1 size vs 4 and 2 finishes vs 3 on the first card's product |
| Bestsellers 5 per row | 467/580 | – | |
| PDP size selected | 670/962 | 748/1076 | |
| PDP accordion open | 672/964 | 750/1078 | |
| Size guide | 727/1044 | 805/1158 | 3 sizes vs 6 table rows |
| Size guide, how to measure | 709/1002 | 787/1116 | |
| Lightbox | 684/977 | 772/1101 | |

## Intentional differences

- **Brand skin.** Aakaura's palette, fonts (Cormorant Garamond, Manrope), logo text (`आ♡ Aakaura`) and copy replace
  KSHM's. The skin lives in `src/theme/tokens.ts`. Because the font differs, text widths differ everywhere. The
  parity report already ignores the width of elements that hold their own text; the parent boxes that shrink-wrap
  that text still show small x/width deltas.
- **No invented ratings or reviews.** Rating pills render nothing while `rating` is `null`. The PDP shows "Be the first
  to review", and the reviews section shows its empty state. The full reviews layout is built and was verified
  with temporary sample data. The review photo strip is not built, because KSHM's are customer photos.
- **Placeholder prices** carry a `TODO` flag, which makes every price a little wider.
- **Catalogue size.** Aakaura's mock catalogue has 21 products and 45 finishes. KSHM shows 79 products with up to 8
  colours and 6 sizes. Fewer cards, bands, options and table rows are expected.
- **Policy pages** are shorter because Aakaura's policy text has fewer sections.
- **404** keeps the header and footer.
- **Discount copy** is `TODO% OFF` with code `TODO` (no invented offer). It is wider than "10% OFF" and wraps on mobile.

## Structural differences left

- **Overlay nesting.** `Overlay` renders the backdrop and the panel as two fixed siblings. KSHM nests some panels inside
  their backdrop (quick add, lightbox, size guide), so those backdrops show as unpaired, and the panels report
  `position: fixed` where KSHM has `relative`. The look and behaviour match.
- **Icons** are inline SVG components (`src/components/icons.tsx`), not KSHM's `<img>` icons. `object-fit` is reported
  on a few of them, with no visual effect.
- **Transitions.** A few elements keep Tailwind's default easing where KSHM uses plain `ease`.
- **Category motifs.** Only `aayam` has motif artwork. The other collections render without motifs, as the KSHM
  sale and festive pages do.

## Notes

- **Bag with item.** The parity state seeds one bag line through `localStorage` and opens the bag on the PDP, as the
  reference capture did (`scripts/parity/local.mjs`).
- **Behaviour checks** were run with throwaway Playwright scripts (not committed):
  - Listing: sort, staged filter Apply/Reset, Product/Styled switch, 4/5 columns, wishlist.
  - Quick add: finish and size change, quantity 2, add, cart opens, Esc returns focus.
  - Bag: stepper, size swap, remove, totals.
  - Header: mega menu on focus, Esc, mobile menu focus trap, search focus.
  - Category: bottom nav reveal, scroll-spy, card and pill scroll, See more, quick add.
  - PDP: Add to Bag without choosing a size, "Go to Bag", sticky bar offset.
