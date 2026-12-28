"use client";

import { useCallback, useEffect, useState } from "react";
import { readStored } from "@/lib/storage";
import type { CartBackend, CartLine } from "./types";

const CART_KEY = "aakaura_cart";
const lineId = (variantId: string, size: string) => `${variantId}::${size}`;
const noCheckout = async () => null;

/** Browser-only bag kept in localStorage, used while no Shopify store is connected. */
export function useLocalCart(): CartBackend {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage
    setCart(readStored<CartLine[]>(CART_KEY, []));
    setLoaded(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === CART_KEY) setCart(readStored<CartLine[]>(CART_KEY, []));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, loaded]);

  const add = useCallback<CartBackend["add"]>((line, qty) => {
    const id = lineId(line.variantId, line.options.Size);
    setCart((prev) => {
      const existing = prev.find((l) => l.id === id);
      if (existing) return prev.map((l) => (l.id === id ? { ...l, quantity: l.quantity + qty } : l));
      return [...prev, { ...line, id, quantity: qty }];
    });
    return Promise.resolve(true);
  }, []);

  const setQuantity = useCallback<CartBackend["setQuantity"]>((id, qty) => {
    setCart((prev) => (qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, quantity: qty } : l))));
  }, []);

  /** Keeps the line's place and quantity, merging into an existing line of the new size. */
  const changeSize = useCallback<CartBackend["changeSize"]>((line, size) => {
    const id = lineId(line.variantId, size);
    setCart((prev) => {
      const merge = prev.some((l) => l.id === id);
      return prev.flatMap((l) => {
        if (l.id === line.id) return merge ? [] : [{ ...l, id, variantTitle: `${l.options.Finish} / ${size}`, options: { ...l.options, Size: size } }];
        if (l.id === id) return [{ ...l, quantity: l.quantity + line.quantity }];
        return [l];
      });
    });
  }, []);

  return { cart, cartTotal: cart.reduce((n, l) => n + l.quantity * l.price, 0), add, setQuantity, changeSize, getCheckoutUrl: noCheckout };
}
