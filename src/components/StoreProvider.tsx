"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { track } from "@/lib/track";
import type { ImageRef } from "@/lib/types";

/** Cart line, modelled on KSHM's `kshm_cart` localStorage entries. */
export type CartLine = {
  id: string; // variantId + size
  variantId: string;
  productId: string;
  handle: string;
  title: string;
  variantTitle: string; // "Finish / Size"
  options: { Finish: string; Size: string };
  price: number;
  quantity: number;
  image: ImageRef;
  url: string;
};

export type WishItem = { handle: string; variantId: string };

type Overlay = "cart" | "search" | "menu" | null;
type Toast = { id: number; title: string; body: string } | null;

type StoreCtx = {
  cart: CartLine[];
  cartCount: number;
  cartTotal: number;
  addToCart: (line: Omit<CartLine, "id" | "quantity">, qty?: number) => void;
  setQuantity: (id: string, qty: number) => void;
  removeLine: (id: string) => void;
  wishlist: WishItem[];
  isWished: (handle: string) => boolean;
  toggleWish: (item: WishItem) => void;
  overlay: Overlay;
  open: (o: Exclude<Overlay, null>) => void;
  close: () => void;
  toast: Toast;
  dismissToast: () => void;
  hydrated: boolean;
};

const Ctx = createContext<StoreCtx | null>(null);

const CART_KEY = "aakaura_cart";
const WISH_KEY = "aakaura_wishlist";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const noopSubscribe = () => () => {};

export function StoreProvider({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<WishItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [toast, setToast] = useState<Toast>(null);

  // Load persisted state once on the client.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage
    setCart(read<CartLine[]>(CART_KEY, []));
    setWishlist(read<WishItem[]>(WISH_KEY, []));
    setLoaded(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === CART_KEY) setCart(read<CartLine[]>(CART_KEY, []));
      if (e.key === WISH_KEY) setWishlist(read<WishItem[]>(WISH_KEY, []));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, loaded]);
  useEffect(() => {
    if (loaded) localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist, loaded]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = useCallback<StoreCtx["addToCart"]>((line, qty = 1) => {
    const id = `${line.variantId}::${line.options.Size}`;
    setCart((prev) => {
      const existing = prev.find((l) => l.id === id);
      if (existing) return prev.map((l) => (l.id === id ? { ...l, quantity: l.quantity + qty } : l));
      return [...prev, { ...line, id, quantity: qty }];
    });
    setToast({ id: Date.now(), title: `${qty} item added to your Bag`, body: line.title });
    track("AddToCart", {
      currency: "INR",
      value: line.price * qty,
      content_ids: [line.variantId],
      contents: [{ id: line.variantId, quantity: qty }],
      content_type: "product",
    });
  }, []);

  const setQuantity = useCallback((id: string, qty: number) => {
    setCart((prev) => (qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, quantity: qty } : l))));
  }, []);
  const removeLine = useCallback((id: string) => setCart((prev) => prev.filter((l) => l.id !== id)), []);

  const isWished = useCallback((handle: string) => wishlist.some((w) => w.handle === handle), [wishlist]);
  const toggleWish = useCallback((item: WishItem) => {
    setWishlist((prev) => (prev.some((w) => w.handle === item.handle) ? prev.filter((w) => w.handle !== item.handle) : [...prev, item]));
  }, []);

  const value = useMemo<StoreCtx>(
    () => ({
      cart,
      cartCount: cart.reduce((n, l) => n + l.quantity, 0),
      cartTotal: cart.reduce((n, l) => n + l.quantity * l.price, 0),
      addToCart,
      setQuantity,
      removeLine,
      wishlist,
      isWished,
      toggleWish,
      overlay,
      open: setOverlay,
      close: () => setOverlay(null),
      toast,
      dismissToast: () => setToast(null),
      hydrated,
    }),
    [cart, wishlist, overlay, toast, hydrated, addToCart, setQuantity, removeLine, isWished, toggleWish],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
