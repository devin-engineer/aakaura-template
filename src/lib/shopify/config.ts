import { defineShopifyI18n, defineShopifyRouteTemplates } from "@shopify/hydrogen";

/** Server-only: read these from server code and pass values to client components as props. */
export const shopify = {
  storeDomain: process.env.NEXT_PUBLIC_STORE_DOMAIN || undefined,
  publicToken: process.env.NEXT_PUBLIC_STOREFRONT_API_TOKEN || undefined,
  privateToken: process.env.PRIVATE_STOREFRONT_API_TOKEN || undefined,
};

/** Without a store domain the template runs on the local JSON catalogue and a browser-only bag. */
export const shopifyEnabled = Boolean(shopify.storeDomain);

export const i18n = defineShopifyI18n({ defaultLocale: { language: "EN", country: "IN" } });

export const routeTemplates = defineShopifyRouteTemplates({
  product: "/products/:productHandle",
  collection: "/collections/:collectionHandle",
});
