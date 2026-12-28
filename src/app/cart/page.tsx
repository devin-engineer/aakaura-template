import type { Metadata } from "next";
import { OpenBag } from "@/components/cart/OpenBag";

export const metadata: Metadata = { title: "My Bag", robots: { index: false } };

/** Shopify links back here from checkout; the bag itself is a drawer. */
export default function CartPage() {
  return (
    <div className="min-h-[70vh]">
      <OpenBag />
    </div>
  );
}
