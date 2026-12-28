import { createShopifyRequestContext, createStorefrontClient, type StorefrontClient } from "@shopify/hydrogen";
import { i18n, shopify } from "./config";

let catalogClient: StorefrontClient | null = null;

/** Client for catalogue reads, which are the same for every shopper. */
export function getCatalogClient(): StorefrontClient {
  if (catalogClient) return catalogClient;
  const requestContext = createShopifyRequestContext({ request: { headers: new Headers() }, i18n, locale: i18n.defaultLocale });
  const storeDomain = shopify.storeDomain!;
  catalogClient = shopify.privateToken
    ? createStorefrontClient({ type: "private_no_buyer_context", requestContext, config: { storeDomain, privateStorefrontToken: shopify.privateToken } })
    : createStorefrontClient({ type: "public", requestContext, config: { storeDomain, publicStorefrontToken: shopify.publicToken } });
  return catalogClient;
}
