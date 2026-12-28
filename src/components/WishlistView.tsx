"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useStore } from "./StoreProvider";
import { ProductCard } from "./ProductCard";
import { QuickAddSheet } from "./QuickAddSheet";
import { k } from "@/lib/parity";
import type { ListingItem } from "@/lib/types";

const EMPTY_ART = "https://d116dz6qy5a9nd.cloudfront.net/uploads/8d2a6a5b-9986-44d5-8e40-cc9d3f54be56.svg";

/** KSHM /wishlist: header with count, empty state ("No favorites spotted" + Explore Now) or quick-add grid. */
export function WishlistView({ catalog }: { catalog: ListingItem[] }) {
  const { wishlist, hydrated } = useStore();
  const [quick, setQuick] = useState<ListingItem | null>(null);
  const items = useMemo(
    () => wishlist.map((w) => catalog.find((c) => c.variantId === w.variantId) ?? catalog.find((c) => c.handle === w.handle)).filter((x): x is ListingItem => Boolean(x)),
    [wishlist, catalog],
  );

  return (
    <div
      {...k("WishlistPage-desktop.WishlistMainEl|WishlistPage-mobile.WishlistMainEl")}
      className="flex min-h-[844px] flex-col items-center bg-surface lg:min-h-[900px] lg:items-stretch"
    >
      <header
        {...k("WishlistPage-desktop.WishlistHeaderEl|WishlistPage-mobile.WishlistHeaderEl")}
        className="flex w-full flex-col items-start gap-[10px] px-[20px] pb-[30px] pt-[40px] lg:px-[30px] lg:pt-[60px]"
      >
        <div {...k("WishlistPage-desktop.WishlistHeaderInnerEl|WishlistPage-mobile.WishlistHeaderInnerEl")} className="flex w-full flex-col items-start gap-[9px]">
          <h1
            {...k("WishlistPage-desktop.WishlistTitleEl|WishlistPage-mobile.WishlistTitleEl")}
            className="w-full text-[28px] font-[450] leading-[33.6px] text-ink lg:text-[32px] lg:leading-[38.4px]"
          >
            My Wishlist
          </h1>
          <div
            {...k("WishlistPage-desktop.WishlistMetaRowEl|WishlistPage-mobile.WishlistMetaRowEl")}
            className="flex w-full items-end justify-between gap-[9px] lg:items-start"
          >
            <p
              {...k("WishlistPage-desktop.WishlistSubtitleEl|WishlistPage-mobile.WishlistSubtitleEl")}
              className="max-w-[168px] text-[14px] leading-[18.9px] text-muted lg:max-w-none lg:text-[16px] lg:leading-[21.6px]"
            >
              All your favourite pieces are saved here.
            </p>
            <p
              {...k("WishlistPage-desktop.WishlistCountEl|WishlistPage-mobile.WishlistCountEl")}
              className="shrink-0 whitespace-nowrap text-[12px] leading-[16.2px] text-ink lg:text-[16px] lg:leading-[21.6px]"
            >
              {hydrated ? items.length : 0} products
            </p>
          </div>
        </div>
      </header>
      <section
        {...k("WishlistPage-desktop.WishlistBodyEl|WishlistPage-mobile.WishlistBodyEl")}
        className="relative flex min-h-[493px] w-full flex-auto flex-col items-center justify-center gap-[24px] px-[20px] pb-[30px] pt-0 lg:items-stretch lg:px-[30px]"
      >
        {!hydrated ? (
          <div className="min-h-[400px]" aria-busy="true" />
        ) : items.length === 0 ? (
          <div
            {...k("WishlistEmptyState.WishlistEmptyRootEl")}
            className="mx-auto flex w-full max-w-[286px] flex-col items-start gap-[30px] pb-[30px] pt-[60px]"
          >
            <div {...k("WishlistEmptyState.WishlistEmptyMessageBlockEl")} className="flex w-full flex-col items-center gap-[30px]">
              <div {...k("WishlistEmptyState.WishlistEmptyIllustrationWrapEl")} className="shrink-0 grow-0">
                <Image src={EMPTY_ART} alt="" width={165} height={150} unoptimized className="block" />
              </div>
              <div {...k("WishlistEmptyState.WishlistEmptyCopyEl")} className="flex w-full flex-col items-center gap-[8px]">
                <h2
                  {...k("WishlistEmptyState-content.WishlistEmptyHeadingEl")}
                  className="w-full text-center text-[20px] font-[500] leading-[24px] text-ink"
                >
                  No favorites spotted
                </h2>
                <p
                  {...k("WishlistEmptyState-content.WishlistEmptySubtitleEl")}
                  className="w-full text-center text-[14px] leading-[18.9px] text-muted"
                >
                  Looks like you haven&apos;t added anything yet
                </p>
              </div>
            </div>
            <Link
              {...k("WishlistEmptyState-content.WishlistEmptyCtaEl")}
              href="/collections"
              className="flex min-h-[48px] w-full items-center justify-center rounded-[24px] bg-ink p-[10px] text-[16px] font-[500] leading-[19.2px] text-surface transition-colors duration-200 hover:bg-ink/90"
            >
              Explore Now
            </Link>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-2.5 gap-y-6 md:grid-cols-3 md:gap-x-4 xl:grid-cols-4">
            {items.map((it) => (
              <li key={it.key}>
                <ProductCard item={it} variant="quickAdd" onQuickAdd={setQuick} />
              </li>
            ))}
          </ul>
        )}
      </section>
      <QuickAddSheet item={quick} onClose={() => setQuick(null)} />
    </div>
  );
}
