"use client";

import { useState } from "react";
import { CopyIcon } from "../icons";
import content from "@/data/cart.json";
import { k } from "@/lib/parity";
import { colors } from "@/theme/tokens";

/** KSHM `MiniCart-filled.CartFilledPromoEl`: gradient offer banner; a click copies the coupon code. */
export function CartPromo() {
  const { promo } = content;
  const [copied, setCopied] = useState(false);
  if (!promo.enabled) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(promo.couponCode);
    } catch {
      /* clipboard unavailable: still show feedback */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      {...k("MiniCart-filled.CartFilledPromoEl")}
      type="button"
      onClick={copy}
      aria-label={`Copy coupon code ${promo.couponCode}`}
      style={{ backgroundImage: `linear-gradient(61.44deg, ${colors.ink} 30.34%, ${colors.accent} 69.66%)` }}
      className="relative block h-[80px] w-full flex-none overflow-hidden rounded-[8px] text-left hover:brightness-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <div {...k("MiniCart-filled.CartFilledPromoArtEl")} className="pointer-events-none absolute left-[-11px] top-[5.42px] h-[82px] w-[102px] text-cream">
        <svg width="102" height="82" viewBox="0 0 102 82" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="block">
          <path d="M30 34h44v36H30z" className="fill-accent/40" />
          <path d="M26 24h52v10H26zM52 24v46" />
          <path d="M52 24c-5-11-17-11-16-3 1 5 9 4 16 3Zm0 0c5-11 17-11 16-3-1 5-9 4-16 3Z" />
          <path d="M86 14v8M82 18h8M16 46v6M13 49h6M90 44v4M88 46h4" />
        </svg>
      </div>
      <div {...k("MiniCart-filled.CartFilledPromoCopyEl")} className="pointer-events-none absolute left-[97px] top-[calc(50%-24.5px)] flex w-[193px] max-w-[min(193px,calc(100%-108px))] flex-col items-start gap-[8px]">
        <p {...k("MiniCart-filled.CartFilledPromoHeadlineEl")} className="w-full text-[16px] font-medium leading-[19.2px] text-cream">
          {promo.headline}
        </p>
        <div {...k("MiniCart-filled.CartFilledPromoPriceRowEl")} className="flex h-[22px] w-full items-center gap-[6px]">
          <span {...k("MiniCart-filled.CartFilledPromoPriceEl")} className="text-[18px] font-medium leading-[21.6px] text-cream">
            {promo.priceText}
          </span>
          <span {...k("MiniCart-filled.CartFilledPromoStrikeEl")} className="text-[18px] leading-[21.6px] text-cream/60 line-through">
            {promo.strikethroughPrice}
          </span>
          <span {...k("MiniCart-filled.CartFilledPromoSuffixEl")} className="text-[18px] font-medium leading-[21.6px] text-cream">
            {promo.suffixText}
          </span>
        </div>
      </div>
      <span
        {...k("MiniCart-filled.CartFilledCouponEl")}
        aria-live="polite"
        className="pointer-events-none absolute right-[12px] top-[12px] flex h-[24px] min-w-[79px] items-center justify-center gap-[4px] whitespace-nowrap rounded-[6px] border border-cream/20 px-[8px] text-left text-[12px] font-medium leading-[14.4px] text-cream"
      >
        <span {...k("MiniCart-filled.CartFilledCouponIconEl")} className="flex size-[14px] flex-none items-center justify-center">
          <CopyIcon size={14} strokeWidth={2} />
        </span>
        {copied ? "Copied" : promo.couponCode}
      </span>
    </button>
  );
}
