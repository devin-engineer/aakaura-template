"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, useSyncExternalStore } from "react";
import { Collapse } from "../Accordion";
import { CopyIcon, LeafIcon, MinusIcon, PlusIcon, ReturnIcon, SparkleIcon, StarIcon, TruckIcon } from "../icons";
import { Price } from "../Price";
import info from "@/data/pdp/info.json";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { ImageRef, Product, Rating } from "@/lib/types";

export type Vp = "desktop" | "mobile";

/** Parity name of a mirrored element: `ProductDetailPage-<vp>.Pdp<Vp><suffix>El` for both trees. */
export const pdpName = (vp: Vp, suffix: string) => `ProductDetailPage-${vp}.${vp === "desktop" ? "PdpDesktop" : "PdpMobile"}${suffix}El`;

/** Title + one-line summary. */
export function InfoHeader({ vp, product }: { vp: Vp; product: Product }) {
  return (
    <div {...k(pdpName(vp, "HeaderGroup"))} className={vp === "desktop" ? "flex flex-col gap-[8px]" : "flex flex-col gap-[12px]"}>
      <h1 {...k(pdpName(vp, "Title"))} className={`font-[450] text-ink ${vp === "desktop" ? "text-[32px] leading-[38.4px]" : "text-[28px] leading-[33.6px]"}`}>
        {product.title}
      </h1>
      <p {...k(pdpName(vp, "Tagline"))} className="text-[14px] leading-[18.9px] text-muted">
        {product.summary}
      </p>
    </div>
  );
}

/** Rating row: "Be the first to review" while the rating is null, otherwise the rating pill; material line on the right. */
export function RatingRow({ vp, rating, materialLine }: { vp: Vp; rating: Rating; materialLine: string }) {
  const scrollToReviews = () => document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" });
  const desktop = vp === "desktop";
  return (
    <div {...k(pdpName(vp, "RatingRow"))} className={`flex items-center justify-between rounded-[8px] border border-hairline ${desktop ? "p-[10px_12px]" : "min-h-[36px] px-[12px]"}`}>
      <button {...k(pdpName(vp, "RatingButton"))} type="button" onClick={scrollToReviews} className={`flex items-center gap-[8px] text-[13.333px] leading-[normal] text-ink ${desktop ? "h-[18px]" : "h-[17px]"}`}>
        <StarIcon size={14} className="shrink-0 text-accent" />
        {rating ? (
          <>
            <span {...k(pdpName(vp, "RatingValue"))} className={`font-[500] text-ink ${desktop ? "text-[14px]" : "text-[13px]"}`}>
              {rating.average}
            </span>
            <span {...k(pdpName(vp, "RatingCount"))} className={`flex items-center ${desktop ? "text-[12px] text-muted" : "text-[11px] text-ink/80"}`}>
              (<span {...k(pdpName(vp, "RatingCountText"))} className="underline">
                {rating.count} reviews
              </span>
              )
            </span>
          </>
        ) : (
          <span className={`underline underline-offset-2 ${desktop ? "text-[14px]" : "text-[13px]"}`}>{info.reviewPrompt}</span>
        )}
      </button>
      <div {...k(pdpName(vp, "FabricTag"))} className="flex items-center gap-[6px]">
        <p {...k(pdpName(vp, "FabricText"))} className="text-[12px] leading-[16.2px] text-muted">
          <span>{materialLine.split(/\*(.+?)\*/g).map((part, i) => (i % 2 ? <em key={i} className="not-italic text-ink">{part}</em> : part))}</span>
        </p>
        <LeafIcon size={13} className="shrink-0 text-accent" />
      </div>
    </div>
  );
}

/** Price block with the "Inclusive of taxes" line and the round badge image. */
export function PriceBlock({ vp, price: value, priceTodo }: { vp: Vp; price: number; priceTodo: boolean }) {
  const badge = info.badge.image as ImageRef;
  const badgeImg = (
    <div {...k(pdpName(vp, "PriceBlockBadgeWrap"))} className="relative shrink-0">
      <Image {...k(pdpName(vp, "PriceBlockBadgeImg"))} src={imageUrl(badge, 120, 120)} alt={info.badge.alt} width={60} height={60} sizes="60px" className="block size-[60px] max-w-none" />
    </div>
  );
  const price = (
    <span {...k(pdpName(vp, "Price"))} className="text-[24px] font-[450] leading-[28.8px] text-ink">
      <Price value={value} todo={priceTodo} />
    </span>
  );
  const meta = (
    <p {...k(pdpName(vp, "PriceMeta"))} className={`text-[12px] leading-[16.2px] text-muted ${vp === "mobile" ? "col-start-1 row-start-2 self-baseline" : ""}`}>
      {info.priceMeta}
    </p>
  );
  if (vp === "desktop") {
    return (
      <div {...k(pdpName(vp, "PriceBlock"))} className="relative flex items-center justify-between">
        <div {...k(pdpName(vp, "PriceLeft"))} className="flex flex-col gap-[8px]">
          <div {...k(pdpName(vp, "PriceRow"))} className="flex items-center gap-[12px]">
            {price}
          </div>
          {meta}
        </div>
        <div {...k(pdpName(vp, "PriceBlockAside"))} className="flex flex-col items-end gap-[8px]">
          {badgeImg}
        </div>
      </div>
    );
  }
  return (
    <div {...k(pdpName(vp, "PriceBlock"))} className="relative grid grid-cols-[minmax(0,1fr)_60px] grid-rows-[60px_auto] gap-x-[12px] gap-y-[8px] [align-items:end]">
      <div {...k(pdpName(vp, "PriceRow"))} className="col-start-1 row-start-1 flex items-center gap-[12px]">
        {price}
      </div>
      <div {...k(pdpName(vp, "PriceAsideTop"))} className="col-start-2 row-start-1 flex flex-col items-end gap-[8px]">
        {badgeImg}
      </div>
      {meta}
    </div>
  );
}

type Offer = { label: string; code: string };

/** Scrollable coupon cards with a copy action and edge fades. */
export function OfferStrip({ vp, offers }: { vp: Vp; offers?: Offer[] }) {
  const list = (offers ?? info.offers) as Offer[];
  const [copied, setCopied] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fade = useSyncExternalStore(
    (onChange) => {
      const el = trackRef.current;
      el?.addEventListener("scroll", onChange, { passive: true });
      window.addEventListener("resize", onChange);
      return () => {
        el?.removeEventListener("scroll", onChange);
        window.removeEventListener("resize", onChange);
      };
    },
    () => {
      const el = trackRef.current;
      if (!el) return "00";
      return `${el.scrollLeft > 1 ? 1 : 0}${el.scrollLeft + el.clientWidth < el.scrollWidth - 1 ? 1 : 0}`;
    },
    () => "00",
  );
  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      /* clipboard unavailable: still show feedback */
    }
    setCopied(code);
    setTimeout(() => setCopied(null), 1600);
  };
  const desktop = vp === "desktop";
  const card = (c: Offer) => (
    <div
      key={c.code}
      {...k(pdpName(vp, "OfferCard"))}
      role="button"
      tabIndex={0}
      aria-label={`Copy coupon code ${c.code}`}
      onClick={() => copy(c.code)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          copy(c.code);
        }
      }}
      className="relative flex min-w-[207px] shrink-0 cursor-pointer flex-col items-stretch justify-center gap-[6px] rounded-[8px] bg-accent/10 p-[11px_20px] before:absolute before:left-[-8px] before:top-1/2 before:z-[1] before:size-[16px] before:-translate-y-1/2 before:rounded-full before:bg-surface before:content-[''] after:absolute after:right-[-8px] after:top-1/2 after:z-[1] after:size-[16px] after:-translate-y-1/2 after:rounded-full after:bg-surface after:content-['']"
    >
      <div {...k(pdpName(vp, "OfferLabelRow"))} className="flex items-center gap-[8px]">
          <p {...k(pdpName(vp, "OfferLabel"))} className="min-w-0 flex-auto overflow-hidden text-ellipsis whitespace-nowrap text-left text-[12px] leading-[16.2px] text-ink">
          {c.label}
        </p>
      </div>
      <div {...k(pdpName(vp, "OfferFooter"))} className="flex min-h-[14px] items-center justify-between gap-[6px]">
        <div {...k(pdpName(vp, "OfferCodeRow"))} className="flex min-w-0 flex-auto items-center gap-[4px]">
          <span {...k(pdpName(vp, "OfferBadge"))} className="overflow-hidden text-ellipsis whitespace-nowrap text-[10px] font-[500] uppercase leading-[12px] text-muted">
            {c.code}
          </span>
        </div>
        <button {...k(pdpName(vp, "OfferApply"))} type="button" className="flex shrink-0 items-center gap-[4px] whitespace-nowrap text-[10px] font-[500] leading-[13.5px] text-ink">
          <span className="size-[12px] shrink-0 text-accent" aria-hidden="true">
            <CopyIcon size={12} strokeWidth={2} />
          </span>
          {copied === c.code ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
  return (
    <div {...k(pdpName(vp, "OfferStripWrap"))} className="relative min-h-[56px] overflow-hidden">
      <div ref={trackRef} {...k(pdpName(vp, "OfferTrack"))} className={`no-scrollbar relative flex min-h-[56px] items-stretch overflow-x-auto overflow-y-hidden ${desktop ? "gap-[16px]" : "gap-[10px]"}`}>
        {list.map(card)}
      </div>
      <div {...k(pdpName(vp, "OfferFadeLeft"))} className={`pointer-events-none absolute inset-y-0 left-0 z-[2] w-[32px] bg-[linear-gradient(270deg,transparent_0%,theme(colors.surface)_80%)] transition-opacity duration-[280ms] ease-[ease] ${fade[0] === "1" ? "" : "opacity-0"}`} aria-hidden="true" />
      <div {...k(pdpName(vp, "OfferFadeRight"))} className={`pointer-events-none absolute inset-y-0 right-0 z-[2] w-[32px] bg-[linear-gradient(90deg,transparent_0%,theme(colors.surface)_80%)] transition-opacity duration-[280ms] ease-[ease] ${fade[1] === "1" ? "" : "opacity-0"}`} aria-hidden="true" />
    </div>
  );
}

/** Ship / returns promise pair: icon well + label + meta + link. */
export function PromiseRow({ vp }: { vp: Vp }) {
  const desktop = vp === "desktop";
  const items = info.promises;
  const item = (p: (typeof items)[number]) => (
    <div key={p.label} {...k(pdpName(vp, "ShippingItem"))} className={desktop ? "flex items-center gap-[12px]" : "flex items-center gap-[8px]"}>
      <div {...k(pdpName(vp, "ShippingIconWrap"))} className={`flex shrink-0 items-center justify-center bg-ink/[.06] ${desktop ? "size-[48px] rounded-[30px]" : "size-[32px] rounded-[16px] p-[6px]"}`}>
        {p.icon === "truck" ? <TruckIcon size={desktop ? 28 : 20} className="text-ink" /> : <ReturnIcon size={desktop ? 28 : 20} className="text-ink" />}
      </div>
      <div {...k(pdpName(vp, "ShippingText"))} className={`flex flex-col gap-[2px] ${desktop ? "" : "flex-auto items-start"}`}>
        <span {...k(pdpName(vp, "ShippingLabel"))} className={`text-[12px] font-[500] leading-[14.4px] text-ink ${desktop ? "whitespace-nowrap" : ""}`}>
          {p.label}
        </span>
        <div {...k(pdpName(vp, "ShippingMeta"))} className={`flex items-center ${desktop ? "gap-[8px]" : "flex-wrap items-start gap-[6px]"}`}>
          <span {...k(pdpName(vp, "ShippingMetaText"))} className={`text-[10px] leading-[13.5px] text-muted ${desktop ? "whitespace-nowrap" : ""}`}>
            {p.meta}
          </span>
          <Link {...k(pdpName(vp, "ShippingLink"))} href={p.href} className={`text-center text-[10px] font-[500] leading-[13.5px] text-ink ${desktop ? "whitespace-nowrap" : ""}`}>
            {p.link}
          </Link>
        </div>
      </div>
    </div>
  );
  if (desktop) {
    return (
      <div {...k(pdpName(vp, "ShippingRow"))} className="flex items-center gap-[40px]">
        {items.map(item)}
      </div>
    );
  }
  return (
    <div {...k(pdpName(vp, "ShippingRow"))} className="flex min-h-[32px] items-center justify-between gap-[14px] self-stretch">
      {items.map((p, i) => (
        <div key={p.label} className="contents">
          {i > 0 && <div {...k(pdpName(vp, "ShippingDivider"))} className="h-[24px] w-px shrink-0 self-center border-l border-ink/20" aria-hidden="true" />}
          {item(p)}
        </div>
      ))}
    </div>
  );
}

const ACCORDION_ICONS = [SparkleIcon, LeafIcon, ReturnIcon];

/** Detail accordions: bordered card, icon + title trigger, plus/minus toggle, dotted separators. */
export function ProductAccordion({ details }: { details: Product["details"] }) {
  const baseId = useId();
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <div {...k("ProductAccordion.AccordionWrapperEl")} className="overflow-hidden rounded-[12px] border border-line p-[8px_16px]">
      {details.map((d, i) => {
        const Icon = ACCORDION_ICONS[i % ACCORDION_ICONS.length];
        const isOpen = !!open[i];
        const btnId = `${baseId}-t${i}`;
        const panelId = `${baseId}-p${i}`;
        return (
          <div key={d.title} className="contents">
            {i > 0 && <div {...k("ProductAccordion.AccordionSeparatorEl")} className="h-px w-full bg-[repeating-linear-gradient(to_right,theme(colors.line)_0px,theme(colors.line)_3px,transparent_3px,transparent_6px)]" aria-hidden="true" />}
            <div {...k("ProductAccordion.AccordionItemEl")}>
              <button
                {...k("ProductAccordion.AccordionTriggerEl")}
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
                className="flex h-[44px] w-full items-center justify-between gap-[12px] text-left text-[13.333px] text-ink"
              >
                <div {...k("ProductAccordion.AccordionTriggerLeftEl")} className="flex min-w-0 flex-1 items-center gap-[12px]">
                  <div {...k("ProductAccordion.AccordionIconSlotEl")} className="flex size-[24px] shrink-0 items-center justify-center">
                    <Icon size={i === 2 ? 18 : 20} className="text-ink" />
                  </div>
                  <span className="text-[16px] font-[450] leading-[19.2px] text-ink max-lg:text-[14px] max-lg:leading-[16.8px]">{d.title}</span>
                </div>
                <div {...k("ProductAccordion.AccordionToggleIconEl")} className="flex size-[14px] shrink-0 rotate-0 items-center justify-center transition-transform duration-200 ease-[ease]">
                  {isOpen ? <MinusIcon {...k("ProductAccordion.AccordionToggleIconImgEl")} size={14} className="shrink-0 text-ink" /> : <PlusIcon {...k("ProductAccordion.AccordionToggleIconImgEl")} size={14} className="shrink-0 text-ink" />}
                </div>
              </button>
              <Collapse open={isOpen} id={panelId} labelledBy={btnId}>
                <div {...k("ProductAccordion.AccordionBodyEl")} className="px-[5px] pb-[12px]">
                  <div {...k("ProductAccordion.AccordionBodyInnerEl")} className="pl-[16px]">
                    <div className="text-[14px] leading-[21px] text-muted max-lg:text-[13px] max-lg:leading-[19.5px]">{d.body}</div>
                  </div>
                </div>
              </Collapse>
            </div>
          </div>
        );
      })}
    </div>
  );
}
