// Placeholder imagery for the mock catalogue: maps KSHM's listing and PDP gallery images onto
// src/data/products.json, one KSHM product per template product and one KSHM colour per finish.
// The template is not published with these images; real Aakaura photography replaces them by
// editing the image refs in src/data (any absolute URL or Cloudinary id works, see src/lib/format.ts).
//
// Sources, all under docs/ref/api (gitignored): shop-all-product-list.json written by
// scripts/parity/ref-dump.mjs, plus the product and gallery JSON of each mapped product, which this
// script fetches once from the public storefront API (throttled) and caches there.
// Usage: node scripts/import-ref-images.mjs
import { readFile, writeFile, access } from "node:fs/promises";

const API = "https://api.shopkshm.com";
const REF = new URL("../docs/ref/api/", import.meta.url).pathname;
const DATA = new URL("../src/data/", import.meta.url).pathname;
const THROTTLE_MS = 1500;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// template product handle → KSHM product handle (KSHM needs at least as many colours as finishes)
const MAP = {
  "aayam-root": "rootsup-pants",
  "aayam-heart": "boxate-yoga-pants",
  "aayam-crown": "open-boxcut-pants",
  "aaroh-sacral": "9-o-clock-pants",
  "aaroh-third-eye": "bigchill-dance-pants",
  "aaroh-crown": "workplay-pants",
  "aatman-kunda-solar-plexus": "90s-classic-pants",
  "aatman-kunda-throat": "bubblin-air-pants",
  "aatman-kunda-root": "yog-jog-pants",
  "aabhas-heart": "in_between_pants",
  "aabhas-sacral": "clean-tuck-pants",
  "aabhas-throat": "zazzit-pants",
  "aakaant-root": "boxate-yoga-2",
  "aakaant-solar-plexus": "day-zero-pants",
  "aakaant-heart": "sunline-pants",
  "aamoria-heart-pendant": "notso-polo-shirt",
  "aamoria-heart-ring": "it-seams-top",
  "aamoria-heart-bracelet": "bubblin-143-pants",
  "aamvaraah-root": "everyday-pace-pants",
  "aamvaraah-sacral": "the-postcard-shorts",
  "aamvaraah-crown": "big-brahmi-shorts",
};

const json = async (file) => JSON.parse(await readFile(file, "utf8"));
const exists = (file) => access(file).then(() => true, () => false);
let lastFetch = 0;
/** Cached GET of a storefront API document. */
async function cached(path) {
  const file = `${REF}${path.replace(/\//g, "_")}.json`;
  if (await exists(file)) return json(file);
  await sleep(Math.max(0, lastFetch + THROTTLE_MS - Date.now()));
  lastFetch = Date.now();
  const res = await fetch(`${API}/${path}`, { headers: { Origin: "https://www.shopkshm.com", Referer: "https://www.shopkshm.com/" } });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  const text = await res.text();
  await writeFile(file, text);
  console.log("fetched", path);
  return JSON.parse(text);
}

const ref = (url) => ({ id: url });
const rows = (await json(`${REF}shop-all-product-list.json`)).plpCardImageOverrides;
const products = await json(`${DATA}products.json`);

for (const product of products) {
  const handle = MAP[product.handle];
  if (!handle) throw new Error(`no KSHM product mapped for ${product.handle}`);
  const colours = rows.filter((r) => r.productHandle === handle);
  if (colours.length < product.variants.length) throw new Error(`${handle} has ${colours.length} colours, ${product.handle} needs ${product.variants.length}`);
  const detail = (await cached(`products/${handle}`)).product;
  const overrides = (await cached(`product-pdp-gallery-overrides/${handle}`)).galleryVariantOverrides ?? {};
  // one gallery per colour: the override of that colour's first size variant
  const gallery = new Map();
  for (const v of detail.variants) if (!gallery.has(v.colorLabel) && overrides[v.variantId]) gallery.set(v.colorLabel, overrides[v.variantId]);

  product.variants.forEach((variant, i) => {
    const row = colours[i];
    const male = [row.malePrimaryImageUrl, row.maleSecondaryImageUrl || row.malePrimaryImageUrl];
    const female = [row.femalePrimaryImageUrl || male[0], row.femaleSecondaryImageUrl || row.femalePrimaryImageUrl || male[1]];
    const g = gallery.get(row.colorLabel);
    const maleGallery = g?.maleImageUrls?.length ? g.maleImageUrls : male;
    const femaleGallery = g?.femaleImageUrls?.length ? g.femaleImageUrls : g?.useSameImagesForBothGenders ? maleGallery : female;
    // KSHM galleries hold six or more images; short ones are topped up from the product's listing shots.
    const pool = [...male, ...female, ...colours.flatMap((c) => [c.malePrimaryImageUrl, c.maleSecondaryImageUrl, c.femalePrimaryImageUrl, c.femaleSecondaryImageUrl])].filter(Boolean);
    const fill = (list) => [...new Set([...list, ...pool])].slice(0, Math.max(list.length, 6));
    variant.card = { product: male.map(ref), styled: female.map(ref) };
    variant.images = { product: fill(maleGallery).map(ref), styled: fill(femaleGallery).map(ref) };
  });
}

await writeFile(`${DATA}products.json`, JSON.stringify(products, null, 2) + "\n");
console.log(`mapped images for ${products.length} products, ${products.reduce((n, p) => n + p.variants.length, 0)} finishes`);
