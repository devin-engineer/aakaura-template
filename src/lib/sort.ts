import type { ListingItem, SortKey } from "./types";

/** Sort options shared by server listing and client grid (KSHM `?sort=` values). */
export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "whats-new", label: "What's New" },
  { key: "popularity", label: "Popularity" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "price-asc", label: "Price: Low to High" },
];

const comparators: Record<SortKey, (a: ListingItem, b: ListingItem) => number> = {
  "whats-new": (a, b) => b.createdAt.localeCompare(a.createdAt),
  popularity: (a, b) => b.popularity - a.popularity,
  "price-desc": (a, b) => b.price - a.price,
  "price-asc": (a, b) => a.price - b.price,
};

export function sortItems(items: ListingItem[], sort: SortKey = "whats-new") {
  return [...items].sort(comparators[sort] ?? comparators["whats-new"]);
}
