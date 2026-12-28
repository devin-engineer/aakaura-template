"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useStore } from "../StoreProvider";
import { BADGE_LABELS } from "../Badges";
import { HeartIcon, PlusIcon } from "../icons";
import { Price } from "../Price";
import { Rating } from "../Rating";
import content from "@/data/cart.json";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import { badgeStyles } from "@/theme/tokens";
import type { ListingItem } from "@/lib/types";

/** KSHM `MiniCart-empty.CartEmptyRecCardEl`: image frame (wishlist, quick add, rating, tags) over title and price. */
function PickCard({ item }: { item: ListingItem }) {
  const { addToCart, close, isWished, toggleWish } = useStore();
  const router = useRouter();
  const wished = isWished(item.handle);
  const option = item.sizes.find((s) => s.available);
  const size = option?.label;

  const view = () => {
    close();
    router.push(item.href);
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    view();
  };
  const add = () => {
    if (!size) return;
    addToCart({
      variantId: item.variantId,
      merchandiseId: option?.merchandiseId,
      productId: item.productId,
      handle: item.handle,
      title: item.title,
      variantTitle: `${item.colorLabel} / ${size}`,
      options: { Finish: item.colorLabel, Size: size },
      price: option?.price ?? item.price,
      image: item.primaryImage,
      url: item.href,
    });
  };

  return (
    <article {...k("MiniCart-empty.CartEmptyRecCardEl")} className="flex w-[152px] flex-[0_0_152px] snap-start flex-col items-start gap-[8px]">
      <div
        {...k("MiniCart-empty.CartRecImageFrameEl")}
        role="button"
        tabIndex={0}
        aria-label={`View ${item.title}`}
        onClick={view}
        onKeyDown={onKey}
        className="relative aspect-[152/214.59] w-full flex-none cursor-pointer overflow-hidden rounded-[8px] bg-ink/[.03] lg:rounded-[12px] lg:bg-ink/[.06]"
      >
        <Image {...k("MiniCart-empty.CartRecImageNativeEl")} src={imageUrl(item.primaryImage, 304, 430)} alt="" fill sizes="152px" className="max-w-none object-cover" />
        <button
          {...k("MiniCart-empty.CartRecWishlistBtnEl")}
          type="button"
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          onClick={(e) => {
            e.stopPropagation();
            toggleWish({ handle: item.handle, variantId: item.variantId });
          }}
          className="absolute right-[8px] top-[8px] z-[2] flex size-[24px] items-center justify-center rounded-[4px] bg-card/30 p-[6px] text-ink backdrop-blur-[4px]"
        >
          <HeartIcon size={16} filled={wished} className="flex-none" />
        </button>
        <button
          {...k("MiniCart-empty.CartRecAddBtnEl")}
          type="button"
          aria-label={`Add ${item.title} to bag`}
          disabled={!size}
          onClick={(e) => {
            e.stopPropagation();
            add();
          }}
          className="absolute bottom-[8px] right-[8px] z-[2] flex size-[24px] items-center justify-center rounded-[4px] border border-ink/20 bg-card p-[6px] text-ink backdrop-blur-[4px] disabled:opacity-40"
        >
          <PlusIcon {...k("MiniCart-empty.CartRecAddIconEl")} size={12} strokeWidth={2} className="block flex-none" />
        </button>
        <Rating rating={item.rating} />
        {item.tags.length > 0 && (
          <div {...k("MiniCart-empty.CartRecTagsStackEl")} className="pointer-events-none absolute left-0 top-[8px] z-20 flex max-w-[calc(100%-16px)] flex-col items-start gap-[6px]">
            {item.tags.map((t) => (
              <span
                key={t}
                {...k("MiniCart-empty.CartRecTagEl")}
                className="relative flex min-h-[24px] max-w-full items-center gap-[8px] overflow-hidden text-ellipsis whitespace-nowrap rounded-[0px_4px_4px_0px] p-[4px_6px] text-[9px] font-medium leading-[10.8px]"
                style={{ background: badgeStyles[t].bg, color: badgeStyles[t].fg }}
              >
                {BADGE_LABELS[t]}
              </span>
            ))}
          </div>
        )}
      </div>
      <div
        {...k("MiniCart-empty.CartRecInfoEl")}
        role="button"
        tabIndex={-1}
        aria-label={`View ${item.title}`}
        onClick={view}
        onKeyDown={onKey}
        className="flex w-full flex-none cursor-pointer flex-col items-start p-[4px] lg:p-[8px_12px]"
      >
        <div {...k("MiniCart-empty.CartRecTitlePriceColEl")} className="flex w-full flex-col items-start gap-[6px]">
          <span {...k("MiniCart-empty.CartRecTitleEl")} className="block text-[14px] font-medium leading-[16.8px] text-ink">
            {item.title}
          </span>
          <span {...k("MiniCart-empty.CartRecPriceEl")} className="block text-[14px] leading-[18.9px] text-ink">
            <Price value={item.price} todo={item.priceTodo} />
          </span>
        </div>
      </div>
    </article>
  );
}

/**
 * "Other Popular Picks" rail of the bag drawer. KSHM names the section, title and track differently in the
 * empty (`MiniCart-empty.CartEmptyRec*`) and filled (`MiniCart-filled.CartFilledRec*`) bag; the cards are shared.
 */
export function CartPicks({ picks, filled }: { picks: ListingItem[]; filled: boolean }) {
  if (!picks.length) return null;
  return (
    <div
      {...k(filled ? "MiniCart-filled.CartFilledRecSectionEl" : "MiniCart-empty.CartEmptyRecommendationsEl")}
      className={filled ? "mx-[-20px] flex w-[calc(100%+40px)] min-w-0 flex-col items-center gap-[20px]" : "flex max-w-full flex-none flex-col items-start gap-[20px] self-stretch pb-[24px]"}
    >
      <h3
        {...k(filled ? "MiniCart-filled.CartFilledRecTitleEl" : "MiniCart-empty.CartEmptyRecTitleEl")}
        className={`flex w-full flex-wrap items-baseline gap-[4.68px] ${filled ? "px-[16px]" : "max-w-[380px] px-[20px]"}`}
      >
        <span {...k("MiniCart-empty.CartEmptyRecTitleHeadingEl")} className="text-[20px] font-medium leading-[24px] text-muted">
          {content.picks.heading}
        </span>
        <span {...k("MiniCart-empty.CartEmptyRecTitleAccentEl")} className="text-[20px] font-medium leading-[24px] text-ink">
          {content.picks.accent}
        </span>
      </h3>
      <div
        {...k(filled ? "MiniCart-filled.CartFilledRecTrackWrapEl" : "MiniCart-empty.CartEmptyRecTrackWrapEl")}
        className={`no-scrollbar relative z-[2] min-h-[320px] w-full min-w-0 max-w-full flex-none snap-x scroll-px-[20px] overflow-x-auto overflow-y-hidden overscroll-x-contain ${filled ? "" : "self-stretch"}`}
      >
        <div {...k(filled ? "MiniCart-filled.CartFilledRecTrackEl" : "MiniCart-empty.CartEmptyRecTrackEl")} className="inline-flex min-w-max items-start gap-[10px] px-[20px]">
          {picks.map((p) => (
            <PickCard key={p.key} item={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
