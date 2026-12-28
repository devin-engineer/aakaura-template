"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { readStored } from "@/lib/storage";
import { track } from "@/lib/track";
import type { CartBackend, CartLine, NewCartLine } from "./cart/types";
import { useLocalCart } from "./cart/useLocalCart";
import { CartProvider, useShopifyCart } from "./cart/useShopifyCart";

export type { CartLine };
export type WishItem = { handle: string; variantId: string };

type Overlay = "cart" | "search" | "menu" | null;
type Toast = { id: number; title: string; body: string } | null;

type StoreCtx = Omit<CartBackend, "add"> & {
  cartCount: number;
  addToCart: (line: NewCartLine, qty?: number) => Promise<boolean>;
  wishlist: WishItem[];
  isWished: (handle: string) => boolean;
  toggleWish: (item: WishItem) => void;
  overlay: Overlay;
  open: (o: Exclude<Overlay, null>) => void;
  close: () => void;
  toast: Toast;
  notify: (title: string, body: string) => void;
  dismissToast: () => void;
  hydrated: boolean;
};

const Ctx = createContext<StoreCtx | null>(null);

const WISH_KEY = "aakaura_wishlist";

const noopSubscribe = () => () => {};

/** `shopify` switches the bag from localStorage to the connected Shopify store. */
export function StoreProvider({ shopify, children }: { shopify: boolean; children: ReactNode }) {
  if (!shopify) return <LocalStore>{children}</LocalStore>;
  return (
    <CartProvider>
      <ShopifyStore>{children}</ShopifyStore>
    </CartProvider>
  );
}

function useToast() {
  const [toast, setToast] = useState<Toast>(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);
  const notify = useCallback((title: string, body: string) => setToast({ id: Date.now(), title, body }), []);
  const dismissToast = useCallback(() => setToast(null), []);
  return { toast, notify, dismissToast };
}

type ToastState = ReturnType<typeof useToast>;

function LocalStore({ children }: { children: ReactNode }) {
  return (
    <Store backend={useLocalCart()} toastState={useToast()}>
      {children}
    </Store>
  );
}

function ShopifyStore({ children }: { children: ReactNode }) {
  const toastState = useToast();
  const { notify } = toastState;
  const onError = useCallback((message: string) => notify("Your Bag wasn't updated", message), [notify]);
  return (
    <Store backend={useShopifyCart(onError)} toastState={toastState}>
      {children}
    </Store>
  );
}

function Store({ backend, toastState, children }: { backend: CartBackend; toastState: ToastState; children: ReactNode }) {
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [wishlist, setWishlist] = useState<WishItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const { cart, cartTotal, add, setQuantity, changeSize, getCheckoutUrl } = backend;
  const { toast, notify, dismissToast } = toastState;

  // Load persisted state once on the client.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage
    setWishlist(readStored<WishItem[]>(WISH_KEY, []));
    setLoaded(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === WISH_KEY) setWishlist(readStored<WishItem[]>(WISH_KEY, []));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist, loaded]);

  const addToCart = useCallback<StoreCtx["addToCart"]>(
    async (line, qty = 1) => {
      const adding = add(line, qty);
      notify(`${qty} item added to your Bag`, line.title);
      if (!(await adding)) return false;
      const id = line.merchandiseId ?? line.variantId;
      track("AddToCart", {
        currency: "INR",
        value: line.price * qty,
        content_ids: [id],
        contents: [{ id, quantity: qty }],
        content_type: "product",
      });
      return true;
    },
    [add, notify],
  );

  const isWished = useCallback((handle: string) => wishlist.some((w) => w.handle === handle), [wishlist]);
  const toggleWish = useCallback((item: WishItem) => {
    setWishlist((prev) => (prev.some((w) => w.handle === item.handle) ? prev.filter((w) => w.handle !== item.handle) : [...prev, item]));
  }, []);

  const value = useMemo<StoreCtx>(
    () => ({
      cart,
      cartCount: cart.reduce((n, l) => n + l.quantity, 0),
      cartTotal,
      addToCart,
      setQuantity,
      changeSize,
      getCheckoutUrl,
      wishlist,
      isWished,
      toggleWish,
      overlay,
      open: setOverlay,
      close: () => setOverlay(null),
      toast,
      notify,
      dismissToast,
      hydrated,
    }),
    [cart, cartTotal, addToCart, setQuantity, changeSize, getCheckoutUrl, wishlist, isWished, toggleWish, overlay, toast, notify, dismissToast, hydrated],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
