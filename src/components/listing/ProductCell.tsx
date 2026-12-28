"use client";

import { ProductCard } from "../ProductCard";
import { k } from "@/lib/parity";
import type { ListingItem } from "@/lib/types";

type Props = {
  item: ListingItem;
  view?: "product" | "styled";
  onQuickAdd?: (item: ListingItem) => void;
  eager?: boolean;
  sizes?: string;
};

/**
 * KSHM listing grid cell: a stretched quick-add button under the card chrome (aspect 396/638 desktop,
 * 170/320 mobile) that holds the `ProductCard`. Clicking the card body opens quick add, as on KSHM.
 */
export function ProductCell({ item, view, onQuickAdd, eager, sizes }: Props) {
  return (
    <div {...k("ShopAllProductGrid-desktop.ShopAllProductCellEl|ShopAllProductGrid-mobile.ShopAllProductCellEl")} className="relative block h-full min-w-0">
      <button
        {...k("ShopAllProductGrid-desktop.ShopAllProductStretchedBtnEl|ShopAllProductGrid-mobile.ShopAllProductStretchedBtnEl")}
        type="button"
        tabIndex={-1}
        onClick={() => onQuickAdd?.(item)}
        className="absolute inset-0 z-[1] block text-left focus-visible:rounded-[4px] focus-visible:outline-offset-2"
      >
        <span {...k("ShopAllProductGrid-desktop.ShopAllVisuallyHiddenEl|ShopAllProductGrid-mobile.ShopAllVisuallyHiddenEl")} className="sr-only">
          Add {item.title}
        </span>
      </button>
      <div
        {...k("ShopAllProductGrid-desktop.ShopAllProductCardChromeEl|ShopAllProductGrid-mobile.ShopAllProductCardChromeEl")}
        className="pointer-events-none relative z-[2] flex aspect-[170/320] min-h-0 w-full flex-none flex-col lg:aspect-[396/638]"
      >
        <ProductCard item={item} view={view} onQuickAdd={onQuickAdd} eager={eager} sizes={sizes} />
      </div>
    </div>
  );
}
