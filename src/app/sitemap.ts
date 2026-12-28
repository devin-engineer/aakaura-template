import type { MetadataRoute } from "next";
import { getBlogPosts, getCollections, getProducts } from "@/lib/catalog";
import { productHref } from "@/lib/links";
import { brand } from "@/theme/tokens";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, collections, posts] = await Promise.all([getProducts(), getCollections(), getBlogPosts()]);
  const u = (p: string) => `${brand.siteUrl}${p}`;
  const staticPaths = ["/", "/collections", "/bestsellers", "/aura-drops", "/about-us", "/blogs", "/contact-us", "/faq", "/shipping-and-delivery", "/returns-and-exchanges", "/privacy-policy", "/terms-and-conditions", "/track-order"];
  return [
    ...staticPaths.map((p) => ({ url: u(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.6 })),
    ...collections.map((c) => ({ url: u(`/collections/${c.slug}`), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...products.map((p) => ({ url: u(productHref(p.handle)), lastModified: p.createdAt, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...posts.map((p) => ({ url: u(`/blogs/${p.slug}`), lastModified: p.date, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
