import type { Metadata } from "next";
import { WishlistView } from "@/components/WishlistView";
import { getListing } from "@/lib/catalog";

export const metadata: Metadata = { title: "My Wishlist", robots: { index: false } };

export default async function WishlistPage() {
  return <WishlistView catalog={await getListing()} />;
}
