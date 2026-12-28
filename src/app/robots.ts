import type { MetadataRoute } from "next";
import { brand } from "@/theme/tokens";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/cart", "/checkout", "/login", "/wishlist"] }],
    sitemap: `${brand.siteUrl}/sitemap.xml`,
  };
}
