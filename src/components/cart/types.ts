import type { ImageRef } from "@/lib/types";

export type CartLine = {
  id: string;
  variantId: string; // finish
  /** Shopify variant (finish + size); absent on the local JSON catalogue. */
  merchandiseId?: string;
  productId: string;
  handle: string;
  title: string;
  variantTitle: string; // "Finish / Size"
  options: { Finish: string; Size: string };
  price: number;
  quantity: number;
  image: ImageRef | null;
  url: string;
};

export type NewCartLine = Omit<CartLine, "id" | "quantity">;

export type CartBackend = {
  cart: CartLine[];
  cartTotal: number;
  /** Resolves to false when the piece could not be added. */
  add: (line: NewCartLine, qty: number) => Promise<boolean>;
  setQuantity: (id: string, qty: number) => void;
  changeSize: (line: CartLine, size: string, merchandiseId?: string) => void;
  /** Resolves to the checkout page, or null when no store is connected. */
  getCheckoutUrl: () => Promise<string | null>;
};
