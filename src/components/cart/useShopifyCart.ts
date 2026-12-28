"use client";

import { createCartComponents } from "@shopify/hydrogen/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { cartHandlers } from "@/lib/shopify/cart-handlers";
import { finishId, isSizeOption } from "@/lib/shopify/options";
import { productHref } from "@/lib/links";
import type { CartVariantInfo, ImageRef } from "@/lib/types";
import type { CartBackend, CartLine } from "./types";

const { CartProvider, useCart } = createCartComponents<typeof cartHandlers>();
export { CartProvider };

type LineChange = { merchandiseId: string; quantity: number } | { id: string; quantity: number; merchandiseId?: string };
type UpdateCart = ((change: { lines: LineChange[] }, options?: { event: { detail: { products: unknown[] } } }) => Promise<{ userErrors?: unknown[] } | undefined>) & { isDefault: () => boolean };

const READY_TIMEOUT_MS = 8000;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function getUpdateCart(): UpdateCart | undefined {
  return (window as unknown as { Shopify?: { actions?: { updateCart?: UpdateCart } } }).Shopify?.actions?.updateCart;
}

/** Bag held by Shopify: prices, stock and checkout come from the store. */
export function useShopifyCart(onError: (message: string) => void): CartBackend {
  const state = useCart((s) => s);
  const latest = useRef(state);
  const addQueue = useRef<Promise<unknown>>(Promise.resolve());
  const [images, setImages] = useState<Record<string, ImageRef>>({});

  useEffect(() => {
    latest.current = state;
  }, [state]);

  const until = useCallback(async (done: () => boolean) => {
    const deadline = Date.now() + READY_TIMEOUT_MS;
    while (!done()) {
      if (Date.now() > deadline) throw new Error("The bag is taking too long to respond. Please try again.");
      await sleep(50);
    }
  }, []);

  const update = useCallback(
    async (line: LineChange, preview?: unknown) => {
      try {
        await until(() => getUpdateCart()?.isDefault() === false && !latest.current.loading);
        const result = await getUpdateCart()!({ lines: [line] }, preview ? { event: { detail: { products: [preview] } } } : undefined);
        return !result?.userErrors?.length;
      } catch (error) {
        onError(error instanceof Error ? error.message : "Please try again.");
        return false;
      }
    },
    [until, onError],
  );

  const { errors } = state;
  const reported = useRef(errors.lastUpdatedAt);
  useEffect(() => {
    if (errors.lastUpdatedAt === reported.current) return;
    reported.current = errors.lastUpdatedAt;
    const groups = [errors.cart, ...errors.lines.values()];
    const message = groups.flatMap((g) => [...g.userErrors, ...g.warnings])[0]?.message;
    if (message) onError(message);
  }, [errors, onError]);

  const cart = useMemo<CartLine[]>(
    () =>
      state.data.lines.nodes.flatMap((line) => {
        const m = line.merchandise;
        if (!m) return [];
        const handle = m.product.handle ?? "";
        const options = (m.selectedOptions ?? []).filter((o) => o.value !== "Default Title");
        const finish = options.filter((o) => !isSizeOption(o.name)).map((o) => o.value).join(" / ") || "Standard";
        const size = options.find((o) => isSizeOption(o.name))?.value ?? "One size";
        const variantId = finishId(handle, finish);
        return [
          {
            id: line.id,
            variantId,
            merchandiseId: m.id,
            productId: String(m.product.id ?? ""),
            handle,
            title: m.product.title,
            variantTitle: `${finish} / ${size}`,
            options: { Finish: finish, Size: size },
            price: Number(line.cost.amountPerQuantity.amount),
            quantity: line.quantity,
            image: images[variantId] ?? (m.image ? { id: m.image.url } : null),
            url: productHref(handle, variantId),
          },
        ];
      }),
    [state.data.lines.nodes, images],
  );

  // Finish galleries can override Shopify's variant image, so look up the ones not added in this visit.
  const missing = cart.filter((l) => !images[l.variantId]).map((l) => l.variantId).join(",");
  useEffect(() => {
    if (!missing) return;
    const ctrl = new AbortController();
    fetch(`/api/cart-variants?ids=${encodeURIComponent(missing)}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : { variants: {} }))
      .then((d: { variants: Record<string, CartVariantInfo> }) =>
        setImages((prev) => ({ ...prev, ...Object.fromEntries(Object.entries(d.variants).map(([id, v]) => [id, v.image])) })),
      )
      .catch(() => {});
    return () => ctrl.abort();
  }, [missing]);

  const add = useCallback<CartBackend["add"]>(
    (line, qty) => {
      const merchandiseId = line.merchandiseId;
      if (!merchandiseId) {
        onError("This piece can't be added right now.");
        return Promise.resolve(false);
      }
      if (line.image) setImages((prev) => ({ ...prev, [line.variantId]: line.image! }));
      const preview = {
        id: merchandiseId,
        title: line.variantTitle,
        price: { amount: String(line.price), currencyCode: "INR" },
        product: { id: line.productId, title: line.title, handle: line.handle },
        selectedOptions: Object.entries(line.options).map(([name, value]) => ({ name, value })),
      };
      // The first add creates the cart; a second one sent alongside it would create another.
      return new Promise<boolean>((resolve) => {
        addQueue.current = addQueue.current.then(async () => {
          const sent = update({ merchandiseId, quantity: qty }, preview);
          void sent.then(resolve);
          if (!latest.current.data.id) await sent;
        });
      });
    },
    [update, onError],
  );

  const setQuantity = useCallback<CartBackend["setQuantity"]>(
    (id, qty) => {
      if (!id.startsWith("optimistic:")) void update({ id, quantity: Math.max(0, qty) });
    },
    [update],
  );

  const changeSize = useCallback<CartBackend["changeSize"]>(
    (line, _size, merchandiseId) => {
      if (merchandiseId && !line.id.startsWith("optimistic:")) void update({ id: line.id, merchandiseId, quantity: line.quantity });
    },
    [update],
  );

  const getCheckoutUrl = useCallback(async () => {
    await addQueue.current;
    await until(() => latest.current.pending.lines.size === 0 && !latest.current.revalidating && !latest.current.loading);
    const url = latest.current.data.checkoutUrl;
    if (!url) throw new Error("Checkout isn't available right now. Please try again.");
    return url;
  }, [until]);

  const settled = !state.pending.cost && !state.revalidating;
  const cartTotal = settled ? Number(state.data.cost.subtotalAmount.amount) : cart.reduce((n, l) => n + l.quantity * l.price, 0);

  return { cart, cartTotal, add, setQuantity, changeSize, getCheckoutUrl };
}
