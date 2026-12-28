"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "./StoreProvider";
import { BADGE_LABELS } from "./Badges";
import { Rating } from "./Rating";
import { HeartIcon, PlusIcon } from "./icons";
import { Price } from "./Price";
import { k } from "@/lib/parity";
import { imageUrl } from "@/lib/format";
import { badgeStyles } from "@/theme/tokens";
import type { ListingItem } from "@/lib/types";

type Props = {
  item: ListingItem;
  /** Accepted from older call sites; every card renders KSHM's one card layout. */
  variant?: "rail" | "quickAdd";
  /** Listing image switch: "styled" shows the lifestyle images (KSHM Male / Female). */
  view?: "product" | "styled";
  /** Shows the round "Add to bag" button. */
  onQuickAdd?: (item: ListingItem) => void;
  /** Load the first image eagerly (cards in the first row). */
  eager?: boolean;
  sizes?: string;
};

/**
 * KSHM `ShopAllProductCard`: it fills its parent (the parent sets the aspect ratio). Image frame with a
 * hover image swap on desktop and a swipe carousel on mobile, tag ribbons, wishlist button, rating pill,
 * dots and the quick-add button, then title / subtitle / price (desktop) or title / price (mobile).
 */
export function ProductCard({ item, view = "product", onQuickAdd, eager, sizes = "(min-width:1024px) 25vw, 50vw" }: Props) {
  const { isWished, toggleWish } = useStore();
  const wished = isWished(item.handle);
  const [slide, setSlide] = useState(0);
  const images = view === "styled" ? [item.styledImage, item.styledSecondaryImage] : [item.primaryImage, item.secondaryImage];
  const loading = eager ? "eager" : undefined;
  const price = <Price value={item.price} todo={item.priceTodo} />;

  return (
    <article
      {...k("ShopAllProductCard.ShopAllProductCardOuterEl")}
      role="group"
      aria-label={item.title}
      className="group/card pointer-events-none relative flex min-h-0 w-full flex-auto flex-col items-start gap-[8px]"
    >
      <div {...k("ShopAllProductCard.ShopAllProductCardImageWrapEl")} className="relative flex min-h-0 w-full flex-auto flex-col">
        <div
          {...k("ShopAllProductCard.ShopAllProductCardImageFrameEl")}
          className="pointer-events-auto relative min-h-0 w-full flex-auto overflow-hidden rounded-[8px] bg-ink/[.03] lg:rounded-[12px] lg:bg-ink/[.06]"
        >
          <Image
            {...k("ShopAllProductCard.ShopAllProductCardImageEl")}
            src={imageUrl(images[0], 666, 928)}
            alt={item.title}
            fill
            sizes={sizes}
            loading={loading}
            draggable={false}
            className="pointer-events-none select-none object-cover object-[50%_100%] transition-opacity duration-[220ms] max-lg:hidden"
          />
          <Image
            src={imageUrl(images[1], 666, 928)}
            alt=""
            fill
            sizes={sizes}
            draggable={false}
            className="pointer-events-none select-none object-cover object-[50%_100%] opacity-0 transition-opacity duration-[220ms] group-hover/card:opacity-100 max-lg:hidden"
          />
          <Link href={item.href} aria-label={item.title} className="absolute inset-0 z-[1] focus-visible:outline-offset-[-3px] max-lg:hidden" />

          <div {...k("ShopAllProductCard.ShopAllProductCardImageCarouselEl")} className="pointer-events-auto relative size-full min-h-0 lg:hidden">
            <div
              {...k("HorizontalSnapCarousel.HorizontalSnapCarouselViewportEl")}
              role="region"
              aria-label={`${item.title} product images`}
              onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
              className="no-scrollbar flex size-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-smooth"
            >
              {images.map((img, i) => (
                <div key={i} {...k("HorizontalSnapCarousel.HorizontalSnapCarouselSlideEl")} className="h-full w-full min-w-0 flex-[0_0_100%] snap-start">
                  <div {...k("ShopAllProductCard.ShopAllProductCardImageSlideEl")} className="pointer-events-auto relative size-full">
                    <Image
                      {...k("ShopAllProductCard.ShopAllProductCardImageEl")}
                      src={imageUrl(img, 340, 512)}
                      alt={i ? "" : item.title}
                      fill
                      sizes={sizes}
                      loading={i ? undefined : loading}
                      draggable={false}
                      className="pointer-events-none select-none object-cover transition-opacity duration-[220ms]"
                    />
                    <Link href={item.href} aria-label={item.title} tabIndex={i ? -1 : undefined} className="absolute inset-0 focus-visible:outline-offset-[-3px]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            {...k("ShopAllProductCard.ShopAllProductCardHeartBtnEl")}
            type="button"
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wished}
            onClick={() => toggleWish({ handle: item.handle, variantId: item.variantId })}
            className="absolute right-[8px] top-[8px] z-[9] flex size-[24px] items-center justify-center gap-[10px] rounded-[4px] bg-card/30 p-[4px] text-ink backdrop-blur-[4px] md:size-[32px] md:p-[6px] lg:right-[13px] lg:top-[12px]"
          >
            <HeartIcon size={20} filled={wished} className={`size-[16px] md:size-[20px] ${wished ? "text-accent" : ""}`} />
          </button>
          <Rating rating={item.rating} />
          {item.tags.length > 0 && (
            <div {...k("ShopAllProductCard.ShopAllProductCardTagsStackEl")} className="pointer-events-none absolute left-0 top-[8px] z-[20] flex flex-col items-start gap-[6px] lg:top-[12px]">
              {item.tags.map((t) => (
                <div
                  key={t}
                  {...k("ShopAllProductCard.ShopAllProductCardTagEl")}
                  className="pointer-events-none relative flex items-center gap-[8px] rounded-[0_4px_4px_0] px-[10px] py-[4px] text-[11px] font-[450] leading-[13.75px] lg:text-[12px] lg:leading-[15px]"
                  style={{ background: badgeStyles[t].bg, color: badgeStyles[t].fg }}
                >
                  {BADGE_LABELS[t]}
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          {...k("ShopAllProductCard.ShopAllProductCardDotsEl")}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-12px] right-0 z-[9999] flex -translate-x-[8px] gap-[6px] rounded-[10px] bg-card p-[6.5px_10px] min-[481px]:p-[9px_12px]"
        >
          {images.map((_, i) => (
            <span
              key={i}
              {...k("ShopAllProductCard.ShopAllProductCardDotEl")}
              className={`block h-[3px] flex-none transition-[background,width] duration-200 min-[481px]:h-[4px] ${slide === i ? "w-[12px] rounded-[6px] bg-ink/50" : "w-[3px] rounded-[4px] bg-ink/20 min-[481px]:w-[4px]"} ${i ? "lg:group-hover/card:w-[12px] lg:group-hover/card:bg-ink/50" : "lg:group-hover/card:w-[4px] lg:group-hover/card:bg-ink/20"}`}
            />
          ))}
        </div>
        {onQuickAdd && (
          <button
            {...k("ShopAllProductCard.ShopAllProductCardQuickAddBtnEl")}
            type="button"
            aria-label="Add to bag"
            onClick={() => onQuickAdd(item)}
            className="pointer-events-auto absolute bottom-[16px] right-[8px] z-[10000] flex size-[36px] items-center justify-center rounded-[18px] bg-accent text-accent-ink shadow-[0_4px_16px_rgba(0,0,0,0.12)] lg:bottom-[20px] lg:right-[12px]"
          >
            <PlusIcon size={20} />
          </button>
        )}
      </div>

      <div {...k("ShopAllProductCard.ShopAllProductCardBottomEl")} className="pointer-events-none flex w-full flex-none flex-col items-start gap-[8px] p-[4px] lg:gap-[10px] lg:p-[8px_12px]">
        <div {...k("ShopAllProductCard.ShopAllProductCardBottomRowEl")} className="flex w-full items-start justify-between gap-[10px] max-lg:hidden">
          <div {...k("ShopAllProductCard.ShopAllProductCardTitleGroupEl")} className="flex min-w-0 flex-[1_1_0%] flex-col items-start gap-[8px]">
            <div {...k("ShopAllProductCard.ShopAllProductCardTitleEl")} className="w-full break-words text-[16px] font-medium leading-[21.6px] text-ink">
              {item.title}
            </div>
            <div {...k("ShopAllProductCard.ShopAllProductCardSubtitleEl")} className="w-full break-words text-[14px] leading-[18.9px] text-muted">
              {item.subtitle}
            </div>
          </div>
          <div {...k("ShopAllProductCard.ShopAllProductCardPriceEl")} className="flex-none whitespace-nowrap text-[18px] leading-[24.3px] text-ink">
            {price}
          </div>
        </div>
        <div {...k("ShopAllProductCard.ShopAllProductCardTitlePriceColEl")} className="flex w-full flex-col items-start gap-[6px] lg:hidden">
          <div {...k("ShopAllProductCard.ShopAllProductCardTitleGroupEl")} className="flex min-w-0 flex-[1_1_0%] flex-col items-start gap-[8px]">
            <div {...k("ShopAllProductCard.ShopAllProductCardTitleEl")} className="w-full break-words text-[15px] font-medium leading-[20.25px] text-ink">
              {item.title}
            </div>
          </div>
          <div {...k("ShopAllProductCard.ShopAllProductCardPriceEl")} className="flex-none self-start whitespace-nowrap text-[16px] leading-[21.6px] text-ink">
            {price}
          </div>
        </div>
      </div>
    </article>
  );
}
