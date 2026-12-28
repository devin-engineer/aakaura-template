"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useStore } from "./StoreProvider";
import { BADGE_LABELS } from "./Badges";
import { Rating } from "./Rating";
import { Price } from "./Price";
import { HeartIcon } from "./icons";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import { badgeStyles } from "@/theme/tokens";
import type { ListingItem } from "@/lib/types";

/**
 * Rail card (KSHM "ProductSpotlightCard"): the whole card is one link to the product; inside it a
 * bordered card holds an image frame with hover image swap, wishlist button top-right, rating pill
 * bottom-left, ribbon tags top-left, then title + subtitle left / price right.
 * `pill` replaces the rating pill in the image frame (the chakra section shows its own).
 */
export function SpotlightCard({ item, preload, sizes = "(min-width:1024px) 28vw, 85vw", pill }: { item: ListingItem; preload?: boolean; sizes?: string; pill?: ReactNode }) {
  const { isWished, toggleWish } = useStore();
  const wished = isWished(item.handle);

  return (
    <Link {...k("ProductSpotlightCard.CardLinkEl")} href={item.href} className="flex size-full flex-auto flex-col self-stretch text-ink no-underline">
      <article {...k("ProductSpotlightCard.CardOuterEl")} role="group" aria-label={item.title} className="group/card relative flex size-full flex-[0_0_auto] flex-col items-start gap-[8px] overflow-hidden rounded-[12px] border border-hairline bg-card p-[8px] [container-type:inline-size] lg:p-[9px_8px_8px]">
        <div {...k("ProductSpotlightCard.ImageFrameEl")} className="relative aspect-[792/1118] w-full shrink-0 overflow-hidden rounded-[6px]">
          <Image {...k("ProductSpotlightCard.ImageEl")} src={imageUrl(item.primaryImage, 660, 932)} alt={item.title} fill sizes={sizes} preload={preload} className="rounded-[6px] object-cover" />
          <Image
            src={imageUrl(item.secondaryImage, 660, 932)}
            alt=""
            fill
            sizes={sizes}
            className="rounded-[6px] object-cover opacity-0 transition-opacity duration-500 group-hover/card:opacity-100 motion-reduce:transition-none"
          />
          <button
            {...k("ProductSpotlightCard.HeartButtonEl")}
            type="button"
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wished}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWish({ handle: item.handle, variantId: item.variantId });
            }}
            className="absolute right-[8px] top-[8px] z-[2] flex size-[24px] items-center justify-center gap-[10px] rounded-[4px] bg-card/30 p-[4px] text-ink backdrop-blur-[4px] md:size-[32px] md:p-[6px] lg:right-[12px] lg:top-[12px]"
          >
            <HeartIcon size={20} filled={wished} className={`size-[16px] md:size-[20px] ${wished ? "text-accent" : ""}`} />
          </button>
          {pill ?? <Rating rating={item.rating} />}
        </div>
        <div {...k("ProductSpotlightCard.CardBottomEl")} className="flex w-full flex-col items-start gap-[6px] p-[8px_8px_12px] lg:gap-[clamp(6px,1.5cqi,10px)] lg:p-[clamp(6px,2cqi,8px)_clamp(8px,3cqi,12px)]">
          <div {...k("ProductSpotlightCard.CardBottomRowEl")} className="flex w-full items-start justify-between gap-[20px] lg:gap-[clamp(8px,2.5cqi,12px)]">
            <div {...k("ProductSpotlightCard.CardTitleGroupEl")} className="flex min-w-0 max-w-fit flex-[1_1_0%] flex-col gap-[4px] [align-items:end] lg:gap-[clamp(4px,1.2cqi,8px)]">
              <div {...k("ProductSpotlightCard.CardTitleEl")} className="w-full text-[15px] font-medium leading-[20.25px] text-ink [overflow-wrap:anywhere] lg:text-[16px] lg:leading-[21.6px]">
                {item.title}
              </div>
              <div {...k("ProductSpotlightCard.CardSubtitleEl")} className="mt-0 w-full text-[14px] font-[450] leading-[18.9px] text-ink/50 [overflow-wrap:anywhere] lg:font-normal lg:text-ink/60">
                {item.subtitle}
              </div>
            </div>
            <div {...k("ProductSpotlightCard.CardPriceEl")} className="shrink-0 whitespace-nowrap text-[16px] leading-[21.6px] text-ink lg:text-[18px] lg:leading-[24.3px]">
              <Price value={item.price} todo={item.priceTodo} />
            </div>
          </div>
        </div>
        {item.tags.length > 0 ? (
          <div {...k("ProductSpotlightCard.TagsStackEl")} className="pointer-events-none absolute left-0 top-[16px] z-[2] flex flex-col items-start gap-[6px] lg:top-[21px]">
            {item.tags.map((t) => (
              <div
                key={t}
                {...k("ProductSpotlightCard.GenericTagEl")}
                className="relative flex min-h-[24px] items-center gap-[8px] rounded-r-[4px] px-[12px] py-[6px] text-[11px] font-[450] leading-[13.75px] lg:min-h-[28px] lg:text-[12px] lg:leading-[15px]"
                style={{ background: badgeStyles[t].bg, color: badgeStyles[t].fg }}
              >
                {BADGE_LABELS[t]}
              </div>
            ))}
          </div>
        ) : (
          <div {...k("ProductSpotlightCard.NewLaunchTagEl")} aria-hidden="true" className="pointer-events-none absolute left-0 top-[16px] flex h-[24px] items-center gap-[8px] rounded-r-[4px] bg-sand px-[12px] py-[6px] opacity-0 lg:top-[21px] lg:h-[28px]" />
        )}
      </article>
    </Link>
  );
}
