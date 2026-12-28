"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Overlay } from "./Overlay";
import { useStore } from "./StoreProvider";
import { BagIcon, CloseIcon } from "./icons";
import { CartLineRow } from "./cart/CartLineRow";
import { CartPicks } from "./cart/CartPicks";
import { CartPromo } from "./cart/CartPromo";
import { EmptyBagArt } from "./cart/EmptyBagArt";
import content from "@/data/cart.json";
import { formatPrice } from "@/lib/format";
import { k } from "@/lib/parity";
import { track } from "@/lib/track";
import type { ListingItem, CartVariantInfo } from "@/lib/types";

/**
 * KSHM mini cart: right drawer (420 wide, 20px inset, radius 20, full screen below 768px),
 * "My Bag (N items)". Empty: illustration + message + Start Shopping + popular picks.
 * Filled: lines (finish chip, size dropdown, quantity stepper), promo banner, picks,
 * footer tag, total and Checkout (Shopify checkout, or a stub dialog while no store is connected).
 */
export function CartDrawer({ picks }: { picks: ListingItem[] }) {
  const { overlay, close, cart, cartCount, cartTotal, open, notify, getCheckoutUrl } = useStore();
  const [checkout, setCheckout] = useState(false);
  const [backdrop, setBackdrop] = useState(false);
  const [variants, setVariants] = useState<Record<string, CartVariantInfo>>({});
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isOpen = overlay === "cart";

  useEffect(() => () => clearTimeout(timer.current ?? undefined), []);

  // Coming back from checkout can restore the page with the backdrop still up.
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => e.persisted && setBackdrop(false);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  const ids = cart.map((l) => l.variantId).join(",");
  useEffect(() => {
    if (!isOpen || !ids) return;
    let alive = true;
    fetch(`/api/cart-variants?ids=${encodeURIComponent(ids)}`)
      .then((r) => (r.ok ? r.json() : { variants: {} }))
      .then((d: { variants: Record<string, CartVariantInfo> }) => {
        if (alive) setVariants(d.variants);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [isOpen, ids]);

  /** KSHM fades its GlobalBackdrop ("Opening checkout") over 380ms before the checkout page takes over. */
  const startCheckout = () => {
    track("InitiateCheckout", {
      currency: "INR",
      value: cartTotal,
      num_items: cartCount,
      contents: cart.map((l) => ({ id: l.merchandiseId ?? l.variantId, quantity: l.quantity })),
    });
    close();
    setBackdrop(true);
    timer.current = setTimeout(async () => {
      try {
        const url = await getCheckoutUrl();
        if (url) return window.location.assign(url);
        setCheckout(true);
      } catch (error) {
        notify("Checkout didn't open", error instanceof Error ? error.message : "Please try again.");
        open("cart");
      }
      setBackdrop(false);
    }, 380);
  };

  return (
    <>
      <Overlay
        open={isOpen}
        onClose={close}
        label="My Bag"
        kPanel="MiniCart.CartDrawerEl"
        kBackdrop="MiniCart.CartOverlayEl"
        backdropClassName="bg-scrim-strong transition-[opacity,visibility] duration-[350ms] ease-[ease]"
        className="w-full overflow-hidden max-lg:shadow-none lg:inset-y-5 lg:right-5 lg:w-[420px] lg:max-w-[1400px] lg:max-h-[calc(100vh-40px)] lg:rounded-[20px] lg:border lg:border-line"
      >
        <div {...k("MiniCart.CartInnerEl")} className="flex h-full flex-col">
          <header {...k("MiniCart.CartHeaderEl")} className="flex min-h-[64px] flex-none items-center bg-card p-[10px_20px]">
            <div {...k("MiniCart.CartHeaderRowEl")} className="flex w-full items-center justify-between gap-[10px]">
              <div {...k("MiniCart.CartTitleGroupEl")} className="flex items-end gap-[12px]">
                <div {...k("MiniCart.CartTitleWithIconEl")} className="flex items-center gap-[12px]">
                  <BagIcon size={24} strokeWidth={1.8} className="size-[24px] text-ink" />
                  <h2 {...k("MiniCart.CartTitleEl")} className="text-[20px] font-medium leading-[24px] text-ink">
                    {content.title}
                  </h2>
                </div>
                <span {...k("MiniCart.CartCountEl")} className="text-[16px] leading-[21.6px] text-muted">
                  ( {cartCount} {cartCount === 1 ? "item" : "items"} )
                </span>
              </div>
              <button
                {...k("MiniCart.CartCloseButtonEl")}
                type="button"
                onClick={close}
                aria-label="Close bag"
                className="flex size-[20px] flex-none items-center justify-center text-ink transition-opacity duration-200 ease-[ease] hover:opacity-65"
              >
                <CloseIcon size={14} strokeWidth={1.8} className="size-[12px] lg:size-[14px]" />
              </button>
            </div>
          </header>

          <div {...k("MiniCart.CartBodyEl")} className="no-scrollbar flex min-h-0 flex-[1_1_auto] flex-col overflow-y-auto overflow-x-hidden">
            {cart.length === 0 ? (
              <div {...k("MiniCart-empty.CartEmptyRootEl")} className="flex min-h-0 w-full flex-[1_1_auto] flex-col items-center justify-between gap-[36px]">
                <div {...k("MiniCart-empty.CartEmptyTopEl")} className="mx-[52px] flex w-[286px] max-w-[286px] flex-none flex-col items-start gap-[30px] p-[60px_0_30px] lg:mx-[66px]">
                  <div {...k("MiniCart-empty.CartEmptyMessageBlockEl")} className="flex w-full flex-col items-center gap-[30px]">
                    <div {...k("MiniCart-empty.CartEmptyIllustrationWrapEl")} className="flex-none">
                      <EmptyBagArt />
                    </div>
                    <div {...k("MiniCart-empty.CartEmptyCopyEl")} className="flex flex-col items-center gap-[8px]">
                      <h2 {...k("MiniCart-empty.CartEmptyHeadingEl")} className="text-center text-[20px] font-medium leading-[24px] text-ink">
                        {content.empty.heading}
                      </h2>
                      <p {...k("MiniCart-empty.CartEmptySubtitleEl")} className="text-center text-[14px] leading-[18.9px] text-muted">
                        {content.empty.subtitle}
                      </p>
                    </div>
                  </div>
                  <Link
                    {...k("MiniCart-empty.CartEmptyCtaEl")}
                    href={content.empty.cta.href}
                    onClick={close}
                    className="flex min-h-[48px] w-full items-center justify-center rounded-[24px] bg-ink p-[10px] text-[16px] font-medium leading-[19.2px] text-cream transition-[background-color] duration-200 ease-[ease] hover:bg-ink/90"
                  >
                    {content.empty.cta.label}
                  </Link>
                </div>
                <CartPicks picks={picks} filled={false} />
              </div>
            ) : (
              <div {...k("MiniCart-filled.CartFilledRootEl")} className="flex w-full flex-col items-center gap-[36px] px-[20px] pb-[24px]">
                <div {...k("MiniCart-filled.CartFilledItemsBlockEl")} className="flex w-full flex-col items-start gap-[16px]">
                  {cart.map((l) => (
                    <CartLineRow key={l.id} line={l} info={variants[l.variantId]} />
                  ))}
                </div>
                <CartPromo />
                <CartPicks picks={picks} filled />
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div {...k("StorefrontToast.ToastInlineStackEl")} className="relative min-h-0 w-full flex-none">
              <footer
                {...k("MiniCart-filled.CartFilledFooterEl")}
                className="relative w-full flex-none rounded-[12px_12px_0_0] bg-card p-[12px_20px_20px] shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
              >
                {content.footerTag.enabled && (
                  <span
                    {...k("MiniCart-filled.CartFilledFooterTagEl")}
                    className="absolute right-[20px] top-[-15px] z-[99] flex items-center rounded-[4px] bg-cream p-[6px_12px] text-[10px] font-[450] leading-[13px] text-ink"
                  >
                    {content.footerTag.text}
                  </span>
                )}
                <div {...k("MiniCart-filled.CartFilledFooterTotalRowEl")} className="mb-[12px] flex items-center justify-between">
                  <span {...k("MiniCart-filled.CartFilledFooterTotalLabelEl")} className="text-[14px] leading-[18.9px] text-ink">
                    {content.totalLabel}
                  </span>
                  <div {...k("MiniCart-filled.CartFilledFooterPricesEl")} className="flex items-center gap-[8px]">
                    <span {...k("MiniCart-filled.CartFilledFooterTotalEl")} className="text-[14px] font-medium leading-[16.8px] text-ink">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>
                </div>
                <button
                  {...k("MiniCart-filled.CartFilledCheckoutBtnEl")}
                  type="button"
                  onClick={startCheckout}
                  className="flex min-h-[48px] w-full items-center justify-center gap-[8px] rounded-[24px] bg-accent p-[0_16px] text-[16px] font-medium leading-[19.2px] text-accent-ink transition-[background,opacity] duration-200 ease-[ease] hover:opacity-92"
                >
                  {content.checkoutLabel}
                </button>
              </footer>
            </div>
          )}
        </div>
      </Overlay>

      {/* KSHM `GlobalBackdrop.GlobalBackdropEl`: the scrim that fades in while checkout opens. */}
      <GlobalBackdrop active={backdrop} />

      <Overlay open={checkout} onClose={() => setCheckout(false)} label="Checkout" placement="center" className="w-[min(92vw,480px)] rounded-panel p-8 text-center">
        <h2 className="font-display text-[32px]">Checkout goes here</h2>
        <p className="mt-2 text-[14px] text-muted">
          Payment is not connected in this template. Plug GoKwik or Razorpay into <code className="rounded bg-sand px-1">CartDrawer.startCheckout</code>.
        </p>
        <button
          type="button"
          onClick={() => {
            setCheckout(false);
            open("cart");
          }}
          className="mt-6 min-h-12 rounded-full border border-ink px-8 text-[15px]"
        >
          Back to bag
        </button>
      </Overlay>
    </>
  );
}

/** Full-viewport fade KSHM plays before checkout takes over; inert unless `active`. */
function GlobalBackdrop({ active }: { active: boolean }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- portal needs a client mount
    setMounted(true);
  }, []);
  if (!mounted) return null;
  return createPortal(
    <button
      {...k("GlobalBackdrop.GlobalBackdropEl")}
      type="button"
      aria-label="Opening checkout"
      tabIndex={-1}
      aria-hidden="true"
      className={`fixed inset-0 z-[290] cursor-pointer bg-scrim transition-opacity duration-[380ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        active ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    />,
    document.body,
  );
}
