/**
 * Catalog data layer. Every page and component reads data through these functions only.
 *
 * Products come from Shopify when NEXT_PUBLIC_STORE_DOMAIN is set (src/lib/shopify) and from
 * src/data/products.json otherwise. Editorial content (collection copy, rails, drops, blogs)
 * stays in src/data and refers to products and collections by handle.
 */
import productsJson from "@/data/products.json";
import collectionsJson from "@/data/collections.json";
import chakrasJson from "@/data/chakras.json";
import railsJson from "@/data/rails.json";
import dropsJson from "@/data/drops.json";
import blogsJson from "@/data/blogs.json";
import reviewsJson from "@/data/reviews.json";
import type { BlogPost, CartVariantInfo, Chakra, Collection, Drop, Facet, ListingItem, ListingQuery, Product, Review, Variant } from "./types";
import { shopifyEnabled } from "./shopify/config";
import { getShopifyProducts } from "./shopify/products";
import { sortItems } from "./sort";
import { productHref } from "./links";

const loadProducts = async (): Promise<Product[]> => (shopifyEnabled ? getShopifyProducts() : (productsJson as Product[]));
const collections = collectionsJson as Collection[];
const chakras = chakrasJson as Chakra[];
const rails = railsJson as Record<"fresh" | "loved" | "cartPicks", string[]>;
const drops = dropsJson as Drop[];
const blogs = blogsJson as { categories: string[]; posts: BlogPost[] };
const reviews = reviewsJson as { byProduct: Record<string, Review[]> };

function toListingItem(p: Product, v: Variant, subtitle: "category" | "finish"): ListingItem {
  return {
    key: v.id,
    productId: p.id,
    handle: p.handle,
    variantId: v.id,
    title: p.title,
    subtitle: subtitle === "category" ? p.category : v.name,
    colorLabel: v.name,
    price: p.price,
    sizes: v.sizes,
    priceTodo: p.priceTodo,
    primaryImage: v.card.product[0],
    secondaryImage: v.card.product[1],
    styledImage: v.card.styled[0],
    styledSecondaryImage: v.card.styled[1],
    tags: p.tags,
    rating: p.rating,
    href: productHref(p.handle, v.id),
    chakra: p.chakra,
    collection: p.collection,
    createdAt: p.createdAt,
    popularity: p.popularity,
  };
}

/** Variant-level listing (one card per finish), filtered and sorted. */
export async function getListing(q: ListingQuery = {}): Promise<ListingItem[]> {
  const products = await loadProducts();
  let ps = products;
  if (q.handles) {
    const set = new Set(q.handles);
    ps = ps.filter((p) => set.has(p.handle));
  }
  if (q.collection) ps = ps.filter((p) => p.collection === q.collection);
  if (q.bestsellers) ps = ps.filter((p) => p.bestseller);
  if (q.chakra?.length) ps = ps.filter((p) => q.chakra!.includes(p.chakra));
  if (q.products?.length) ps = ps.filter((p) => q.products!.includes(p.handle));
  let items = ps.flatMap((p) => p.variants.map((v) => toListingItem(p, v, "finish")));
  if (q.colors?.length) items = items.filter((i) => q.colors!.includes(i.colorLabel));
  return sortItems(items, q.sort);
}

/** Product-level rail items (first variant of each product), in the given order. */
export async function getRail(name: keyof typeof rails): Promise<ListingItem[]> {
  const products = await loadProducts();
  const picked = rails[name].map((h) => products.find((p) => p.handle === h)).filter((p): p is Product => Boolean(p));
  return (picked.length ? picked : products.slice(0, rails[name].length)).map((p) => toListingItem(p, p.variants[0], "category"));
}

export async function getRailForProducts(handles: string[]): Promise<ListingItem[]> {
  const products = await loadProducts();
  return handles
    .map((h) => products.find((p) => p.handle === h))
    .filter((p): p is Product => Boolean(p))
    .map((p) => toListingItem(p, p.variants[0], "category"));
}

export async function getProducts(): Promise<Product[]> {
  const products = await loadProducts();
  return products;
}

export async function getProduct(handle: string): Promise<Product | null> {
  const products = await loadProducts();
  return products.find((p) => p.handle === handle) ?? null;
}

export async function getRelated(product: Product, limit = 8): Promise<ListingItem[]> {
  const products = await loadProducts();
  return products
    .filter((p) => p.handle !== product.handle && (p.collection === product.collection || p.chakra === product.chakra))
    .slice(0, limit)
    .map((p) => toListingItem(p, p.variants[0], "category"));
}

export async function getReviews(productId: string): Promise<Review[]> {
  return reviews.byProduct[productId] ?? [];
}

export async function getCollections(): Promise<Collection[]> {
  return collections;
}

export async function getCollection(slug: string): Promise<Collection | null> {
  return collections.find((c) => c.slug === slug) ?? null;
}

export async function getChakras(): Promise<Chakra[]> {
  return chakras;
}

export async function getChakra(slug: string): Promise<Chakra | null> {
  return chakras.find((c) => c.slug === slug) ?? null;
}

export async function getDrops(): Promise<(Drop & { item: ListingItem | null })[]> {
  const products = await loadProducts();
  return [...drops]
    .sort((a, b) => b.number - a.number)
    .map((d) => {
      const p = products.find((x) => x.handle === d.product);
      return { ...d, item: p ? toListingItem(p, p.variants[0], "category") : null };
    });
}

/** Filter facets for a listing (KSHM: Product / Color / Size → Aakaura: Chakra / Product / Finish). */
export async function getFacets(items: ListingItem[]): Promise<Facet[]> {
  const productNames = new Map<string, string>();
  const colorsSet = new Set<string>();
  const chakraSet = new Set<string>();
  for (const i of items) {
    productNames.set(i.handle, i.title);
    colorsSet.add(i.colorLabel);
    chakraSet.add(i.chakra);
  }
  const facets: Facet[] = [
    { key: "chakra", label: "Chakra", options: chakras.filter((c) => chakraSet.has(c.slug)).map((c) => ({ value: c.slug, label: c.name })) },
    { key: "products", label: "Product", options: [...productNames].map(([value, label]) => ({ value, label })).sort((a, b) => a.label.localeCompare(b.label)) },
    { key: "colors", label: "Finish", options: [...colorsSet].sort().map((c) => ({ value: c, label: c })) },
  ];
  return facets.filter((f) => f.options.length > 1);
}

/** Search (KSHM: GET /search?q=). Matches title, category, collection, chakra, finish. */
export async function search(query: string, limit = 12): Promise<ListingItem[]> {
  const products = await loadProducts();
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  const hits = products.filter((p) => {
    const hay = [p.title, p.category, p.collection, p.chakra, chakras.find((c) => c.slug === p.chakra)?.name ?? "", ...p.variants.map((v) => v.name)]
      .join(" ")
      .toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
  return hits.slice(0, limit).map((p) => toListingItem(p, p.variants[0], "category"));
}

export async function getBlogCategories() {
  return blogs.categories;
}

export async function getBlogPosts(category?: string): Promise<BlogPost[]> {
  const posts = [...blogs.posts].sort((a, b) => b.date.localeCompare(a.date));
  return category && category !== "All" ? posts.filter((p) => p.category === category) : posts;
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  return blogs.posts.find((p) => p.slug === slug) ?? null;
}

/** Swatch and sizes of the given variants (bag drawer: colour chip and size dropdown), keyed by variant id. */
export async function getCartVariantInfo(variantIds: string[]): Promise<Record<string, CartVariantInfo>> {
  const products = await loadProducts();
  const wanted = new Set(variantIds);
  const out: Record<string, CartVariantInfo> = {};
  for (const p of products) for (const v of p.variants) if (wanted.has(v.id)) out[v.id] = { swatch: v.swatch, sizes: v.sizes, image: v.images.product[0] };
  return out;
}
