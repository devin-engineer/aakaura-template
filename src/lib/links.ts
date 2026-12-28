/** PDP route (KSHM: /products/{handle}/{m|f}?variant={id}; Aakaura has no audience segment). */
export function productHref(handle: string, variantId?: string) {
  return variantId ? `/products/${handle}?variant=${encodeURIComponent(variantId)}` : `/products/${handle}`;
}
