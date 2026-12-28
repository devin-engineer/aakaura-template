"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { ImageRef } from "@/lib/types";

const name = (suffix: string) => k(`WishlistQuickAddModal-desktop.WishlistQuickAdd${suffix}El|WishlistQuickAddModal-mobile.WishlistQuickAdd${suffix}El`);

/** 120×169 swipeable image strip (scroll snap) with the card-style dot pill that follows the scroll position. */
export function QuickAddGallery({ images, title, href }: { images: ImageRef[]; title: string; href: string }) {
  const [index, setIndex] = useState(0);
  const active = Math.min(index, images.length - 1);
  return (
    <div {...name("Image")} className="relative h-[169px] w-[120px] shrink-0 rounded-[8px] bg-ink/[.03]">
      <div
        {...name("ImageTrack")}
        aria-label={`${title} product images`}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="no-scrollbar absolute inset-0 flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden rounded-[inherit]"
      >
        {images.map((img, i) => (
          <div key={`${img.id}-${i}`} {...name("ImageSlide")} className="relative h-full flex-[0_0_100%] snap-start overflow-hidden">
            <Link {...name("ImageLink")} href={href} aria-label={`${title}, image ${i + 1} of ${images.length}`} className="absolute inset-0 block">
              <Image
                {...name("ImageImg")}
                src={imageUrl(img, 240, 338)}
                alt=""
                width={240}
                height={338}
                sizes="120px"
                loading={i === 0 ? "eager" : "lazy"}
                className="absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 object-contain"
              />
            </Link>
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <div
          {...k("ShopAllProductCard.ShopAllProductCardDotsEl")}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-12px] right-0 z-[9999] flex -translate-x-[8px] gap-[6px] rounded-[10px] bg-card p-[9px_12px] max-sm:p-[6.5px_10px]"
        >
          {images.map((img, i) => (
            <span
              key={`${img.id}-${i}`}
              {...k("ShopAllProductCard.ShopAllProductCardDotEl")}
              className={`pointer-events-none block h-[4px] shrink-0 transition-[background] duration-200 ease-[ease] max-sm:h-[3px] ${
                i === active ? "w-[12px] rounded-[6px] bg-ink/50" : "w-[4px] rounded-[4px] bg-ink/20 max-sm:w-[3px]"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
