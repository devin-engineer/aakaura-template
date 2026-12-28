import { gql } from "@shopify/hydrogen";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import collectionsJson from "@/data/collections.json";
import type { BadgeKey, ImageRef, Product, SizeOption, Variant } from "../types";
import { getCatalogClient } from "./client";
import { shopify } from "./config";
import { finishId, isSizeOption } from "./options";

const REVALIDATE_SECONDS = 300;

const PRODUCTS_QUERY = gql(`
  query CatalogProducts($cursor: String, $country: CountryCode, $language: LanguageCode) @inContext(country: $country, language: $language) {
    products(first: 25, after: $cursor, sortKey: ID) {
      pageInfo { hasNextPage endCursor }
      nodes {
        id
        handle
        title
        productType
        description
        tags
        publishedAt
        collections(first: 20) { nodes { handle } }
        featuredImage { url }
        images(first: 20) { nodes { url } }
        priceRange { minVariantPrice { amount } }
        chakra: metafield(namespace: "aakaura", key: "chakra") { value }
        summary: metafield(namespace: "aakaura", key: "summary") { value }
        materialLine: metafield(namespace: "aakaura", key: "material_line") { value }
        launchDate: metafield(namespace: "aakaura", key: "launch_date") { value }
        bestseller: metafield(namespace: "aakaura", key: "bestseller") { value }
        popularity: metafield(namespace: "aakaura", key: "popularity") { value }
        details: metafield(namespace: "aakaura", key: "details") { value }
        features: metafield(namespace: "aakaura", key: "features") { value }
        faqs: metafield(namespace: "aakaura", key: "faqs") { value }
        finishes: metafield(namespace: "aakaura", key: "finishes") { value }
        options { name optionValues { name swatch { color } } }
        variants(first: 100) {
          nodes {
            id
            availableForSale
            price { amount }
            image { url }
            selectedOptions { name value }
            sizeIn: metafield(namespace: "aakaura", key: "size_in") { value }
            sizeCm: metafield(namespace: "aakaura", key: "size_cm") { value }
          }
        }
      }
    }
  }
`);

async function queryPage(cursor: string | null) {
  const { data, errors } = await getCatalogClient().graphql(PRODUCTS_QUERY, { variables: { cursor } });
  if (errors || !data) throw new Error(`Shopify catalogue query failed: ${JSON.stringify(errors)}`);
  return data.products;
}

type ShopifyProduct = Awaited<ReturnType<typeof queryPage>>["nodes"][number];
type Metafield = { value: string } | null | undefined;
/** Optional gallery override for one finish (`aakaura.finishes`); Shopify's own images are used without it. */
type FinishMeta = { name: string; swatch?: string; card?: Variant["card"]; images?: Variant["images"] };

const BADGES: BadgeKey[] = ["new", "limited", "firstTime", "restocked", "gift"];
const collectionSlugs = new Set(collectionsJson.filter((c) => c.layout !== "grouped").map((c) => c.slug));
const PLACEHOLDER_IMAGE: ImageRef = { id: "/icon.svg" };

function json<T>(m: Metafield, fallback: T): T {
  if (!m) return fallback;
  try {
    return JSON.parse(m.value) as T;
  } catch {
    return fallback;
  }
}

const refs = (urls: (string | undefined)[]): ImageRef[] => [...new Set(urls.filter((u): u is string => Boolean(u)))].map((id) => ({ id }));

function toVariants(p: ShopifyProduct): Variant[] {
  const swatches = new Map(p.options.flatMap((o) => o.optionValues.map((v) => [v.name, v.swatch?.color] as const)));
  const finishMeta = json<FinishMeta[]>(p.finishes, []);
  const productImages = refs([p.featuredImage?.url, ...p.images.nodes.map((i) => i.url)]);
  const out = new Map<string, Variant>();

  for (const v of p.variants.nodes) {
    const options = v.selectedOptions.filter((o) => o.value !== "Default Title");
    const name = options.filter((o) => !isSizeOption(o.name)).map((o) => o.value).join(" / ") || "Standard";
    const size: SizeOption = {
      label: options.find((o) => isSizeOption(o.name))?.value ?? "One size",
      detailIn: v.sizeIn?.value ?? "",
      detailCm: v.sizeCm?.value ?? "",
      available: v.availableForSale,
      merchandiseId: v.id,
      selectedOptions: v.selectedOptions,
      price: Number(v.price.amount),
    };
    const existing = out.get(name);
    if (existing) {
      existing.sizes.push(size);
      continue;
    }
    const meta = finishMeta.find((f) => f.name === name);
    const own = refs([v.image?.url, ...productImages.map((i) => i.id)]);
    const gallery = own.length ? own : [PLACEHOLDER_IMAGE];
    const pair: [ImageRef, ImageRef] = [gallery[0], gallery[1] ?? gallery[0]];
    out.set(name, {
      id: finishId(p.handle, name),
      name,
      swatch: swatches.get(name) ?? meta?.swatch ?? "#E8D7BD",
      card: meta?.card ?? { product: pair, styled: pair },
      images: meta?.images ?? { product: gallery, styled: [] },
      sizes: [size],
    });
  }
  return [...out.values()];
}

function toProduct(p: ShopifyProduct): Product {
  return {
    id: p.id,
    handle: p.handle,
    title: p.title,
    collection: p.collections.nodes.find((c) => collectionSlugs.has(c.handle))?.handle ?? "",
    category: p.productType,
    chakra: p.chakra?.value ?? "",
    summary: p.summary?.value ?? p.description,
    materialLine: p.materialLine?.value ?? "",
    price: Number(p.priceRange.minVariantPrice.amount),
    priceTodo: p.tags.includes("price-todo"),
    tags: BADGES.filter((b) => p.tags.includes(b)),
    rating: null,
    createdAt: p.launchDate?.value ?? p.publishedAt.slice(0, 10),
    popularity: Number(p.popularity?.value ?? 0),
    bestseller: p.bestseller?.value === "true",
    variants: toVariants(p),
    details: json(p.details, []),
    features: json(p.features, []),
    faqs: json(p.faqs, []),
  };
}

const getPage = unstable_cache(
  async (cursor: string | null) => {
    const { nodes, pageInfo } = await queryPage(cursor);
    return { products: nodes.map(toProduct), next: pageInfo.hasNextPage ? (pageInfo.endCursor ?? null) : null };
  },
  ["shopify-catalogue", shopify.storeDomain ?? ""],
  { revalidate: REVALIDATE_SECONDS, tags: ["shopify-catalogue"] },
);

export const getShopifyProducts = cache(async (): Promise<Product[]> => {
  const products: Product[] = [];
  let cursor: string | null = null;
  do {
    const page: Awaited<ReturnType<typeof getPage>> = await getPage(cursor);
    products.push(...page.products);
    cursor = page.next;
  } while (cursor);
  return products;
});
