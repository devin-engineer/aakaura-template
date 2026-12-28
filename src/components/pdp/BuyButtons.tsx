"use client";

import { useEffect, useRef, useSyncExternalStore, type RefObject } from "react";
import { BagIcon, CartIcon } from "../icons";
import { pdpName, type Vp } from "./InfoParts";
import { Price } from "../Price";
import { k } from "@/lib/parity";
import type { Variant } from "@/lib/types";

type Actions = {
  added: boolean;
  disabled: boolean;
  onAdd: () => void;
  onBuy: () => void;
  onGoToBag: () => void;
};

/** Add to Bag / Buy Now pair (or the single "Go to Bag" after adding). */
function CtaButtons({ vp, added, disabled, onAdd, onBuy, onGoToBag }: { vp: Vp } & Actions) {
  const desktop = vp === "desktop";
  const base = `flex h-[48px] min-w-0 flex-[1_1_0px] items-center justify-center gap-[12px] whitespace-nowrap rounded-[24px] transition-[background] duration-200 ease-[ease] ${desktop ? "px-[12px]" : "px-[8px]"}`;
  if (added) {
    return (
      <button
        {...k(pdpName(vp, "AddToBagBtn"))}
        type="button"
        onClick={onGoToBag}
        className={`${base} bg-accent font-[500] text-accent-ink hover:bg-accent/90 ${desktop ? "text-[16px] leading-[19.2px]" : "text-[15px] leading-[18px]"}`}
      >
        <CartIcon size={desktop ? 20 : 17} className="shrink-0 text-accent-ink" />
        Go to Bag
      </button>
    );
  }
  return (
    <>
      <button
        {...k(pdpName(vp, "AddToBagBtn"))}
        type="button"
        disabled={disabled}
        onClick={onAdd}
        className={`${base} border border-accent bg-transparent font-[400] text-ink hover:bg-accent/10 disabled:cursor-not-allowed disabled:opacity-50 ${desktop ? "text-[16px] leading-[19.2px]" : "text-[16px] leading-[19.2px]"}`}
      >
        <BagIcon size={20} className={`shrink-0 text-accent ${desktop ? "h-[18px]" : ""}`} />
        Add to Bag
      </button>
      <button
        {...k(pdpName(vp, "AddToBagBtn"))}
        type="button"
        disabled={disabled}
        onClick={onBuy}
        className={`${base} bg-accent font-[500] text-accent-ink hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50 ${desktop ? "text-[16px] leading-[19.2px]" : "text-[15px] leading-[18px]"}`}
      >
        <CartIcon size={20} className={`shrink-0 text-accent-ink ${desktop ? "h-[18px]" : ""}`} />
        Buy Now
      </button>
    </>
  );
}

/** Desktop CTA row under the size picker. */
export function CtaRow({ added, disabled, onAdd, onBuy, onGoToBag }: { added: boolean; disabled: boolean; onAdd: () => void; onBuy: () => void; onGoToBag: () => void }) {
  return (
    <div {...k("ProductDetailPage-desktop.PdpDesktopCtaRowEl")} className="flex items-start gap-[16px]">
      <div {...k("ProductDetailPage-desktop.PdpDesktopAddToBagColEl")} className="flex flex-1 flex-col items-stretch gap-[8px]">
        <div {...k("ProductDetailPage-desktop.PdpDesktopCtaButtonsEl")} className="flex items-stretch gap-[8px]">
          <CtaButtons vp="desktop" added={added} disabled={disabled} onAdd={onAdd} onBuy={onBuy} onGoToBag={onGoToBag} />
        </div>
      </div>
    </div>
  );
}

/**
 * Mobile sticky buy bar: appears once the product section reaches the top of the viewport and
 * hides after it scrolls past. Sets `--sticky-bottom` on <html> to its height while visible so
 * the scroll-to-top button sits above it, and clears it when hidden or unmounted.
 */
export function StickyBuyBar({
  sectionRef,
  variant,
  size,
  price,
  priceTodo,
  added,
  disabled,
  onAdd,
  onBuy,
  onGoToBag,
}: {
  sectionRef: RefObject<HTMLElement | null>;
  variant: Variant;
  size: string | null;
  price: number;
  priceTodo: boolean;
  added: boolean;
  disabled: boolean;
  onAdd: () => void;
  onBuy: () => void;
  onGoToBag: () => void;
}) {
  const barRef = useRef<HTMLDivElement>(null);
  const shown = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("scroll", onChange, { passive: true });
      window.addEventListener("resize", onChange);
      return () => {
        window.removeEventListener("scroll", onChange);
        window.removeEventListener("resize", onChange);
      };
    },
    () => {
      const el = sectionRef.current;
      if (!el || !window.matchMedia("(max-width: 1023px)").matches) return false;
      const r = el.getBoundingClientRect();
      return r.top <= 0 && r.bottom > 0;
    },
    () => false,
  );

  useEffect(() => {
    const el = barRef.current;
    if (!shown || !el) {
      document.documentElement.style.removeProperty("--sticky-bottom");
      return;
    }
    document.documentElement.style.setProperty("--sticky-bottom", `${el.offsetHeight}px`);
    return () => {
      document.documentElement.style.removeProperty("--sticky-bottom");
    };
  }, [shown, added]);

  return (
    <div
      ref={barRef}
      {...k("ProductDetailPage-mobile.PdpMobileStickyCtaEl")}
      className={`fixed inset-x-0 bottom-0 z-50 flex flex-col items-start gap-[10px] rounded-t-[12px] border-t border-line bg-card px-[20px] pb-[20px] pt-[12px] shadow-[0_-2px_16px_rgba(0,0,0,0.12)] backdrop-blur-[4px] transition-[opacity,visibility] duration-200 ease-[ease] lg:hidden ${
        shown ? "" : "pointer-events-none invisible opacity-0"
      }`}
    >
      <div {...k("ProductDetailPage-mobile.PdpMobileStickyInnerEl")} className="flex flex-col items-start gap-[12px] self-stretch">
        <div {...k("ProductDetailPage-mobile.PdpMobileStickyInfoRowEl")} className="flex items-center justify-between self-stretch">
          <div {...k("ProductDetailPage-mobile.PdpMobileStickyInfoLeftEl")} className="flex min-w-0 flex-1 items-center gap-[8px]">
            <span {...k("ProductDetailPage-mobile.PdpMobileStickyColorNameEl")} className="text-[14px] font-[500] leading-[18.9px] text-ink">
              {variant.name}
            </span>
            <span {...k("ProductDetailPage-mobile.PdpMobileStickyDotEl")} className="size-[4px] shrink-0 rounded-[50%] bg-ink/20" aria-hidden="true" />
            <span {...k("ProductDetailPage-mobile.PdpMobileStickySelectSizeEl")} className="text-[14px] leading-[18.9px] text-ink">
              {size ?? "Select size"}
            </span>
          </div>
          {!added && (
            <span {...k("ProductDetailPage-mobile.PdpMobileStickyPriceEl")} className="text-[14px] font-[500] leading-[16.8px] text-ink">
              <Price value={price} todo={priceTodo} />
            </span>
          )}
        </div>
        <div {...k("ProductDetailPage-mobile.PdpMobileStickyBtnRowEl")} className="flex items-start gap-[16px] self-stretch">
          <div {...k("ProductDetailPage-mobile.PdpMobileAddToBagColEl")} className="flex flex-1 flex-col items-stretch gap-[8px]">
            <div {...k("ProductDetailPage-mobile.PdpMobileCtaButtonsEl")} className="flex items-stretch gap-[8px]">
              <CtaButtons vp="mobile" added={added} disabled={disabled} onAdd={onAdd} onBuy={onBuy} onGoToBag={onGoToBag} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
