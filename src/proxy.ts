import { createShopifyRequestContext, createStorefrontClient, handleShopifyRoutes } from "@shopify/hydrogen";
import { NextResponse, type NextRequest } from "next/server";
import { cartHandlers } from "@/lib/shopify/cart-handlers";
import { i18n, routeTemplates, shopify } from "@/lib/shopify/config";

/** Serves Shopify's own routes (cart API, checkout and cart permalinks) before Next.js routing. */
export function proxy(request: NextRequest) {
  if (!shopify.storeDomain) return NextResponse.next();

  const requestContext = createShopifyRequestContext({ request, i18n });
  const storefrontClient = createStorefrontClient({
    type: "public",
    requestContext,
    config: { storeDomain: shopify.storeDomain, publicStorefrontToken: shopify.publicToken },
  });

  const shopifyRoute = handleShopifyRoutes({ request, requestContext, storefrontClient, routeTemplates, handlers: [cartHandlers] });
  if (shopifyRoute) return shopifyRoute;

  const response = NextResponse.next({ request: { headers: requestContext.getForwardedRequestHeaders() } });
  // Next.js drops a route's own Link header when the proxy already set one.
  const link = response.headers.get("link");
  requestContext.applyResponseHeaders(response.headers);
  if (link === null) response.headers.delete("link");
  else response.headers.set("link", link);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|_next/data|favicon.ico|icon.svg).*)"],
};
