"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ProductCard } from "../ProductCard";
import { ChevronLeft, ChevronRight } from "../icons";
import { k } from "@/lib/parity";
import story from "@/data/pdp/story.json";
import type { ListingItem } from "@/lib/types";

const navClass =
  "flex size-[44px] flex-shrink-0 items-center justify-center rounded-[22px] border border-line bg-card p-[12px] text-ink enabled:hover:bg-ink/[.02] disabled:cursor-not-allowed disabled:opacity-35";

/** KSHM PdpRecommendedProductsSection: "More from <collection>" card carousel (desktop arrows / mobile swipe). */
export function StoryRecommended({ collectionName, items }: { collectionName: string; items: ListingItem[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  if (items.length === 0) return null;

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const start = el.scrollLeft <= 1;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
    if (start !== edge.start || end !== edge.end) setEdge({ start, end });
  };
  const page = (dir: 1 | -1) => viewportRef.current?.scrollBy({ left: dir * viewportRef.current.clientWidth, behavior: "smooth" });

  return (
    <>
      <div className="hidden lg:block">
        <section
          {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopOuterEl")}
          aria-label="Recommended products"
          className="flex flex-col items-start gap-[10px] px-[30px] py-[26px]"
        >
          <div {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopInnerEl")} className="flex w-full flex-col items-start gap-[30px]">
            <div {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopHeaderRowEl")} className="flex w-full items-end justify-between gap-[16px]">
              <h2 {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopTitleBlockEl")} className="flex flex-auto flex-wrap items-baseline gap-x-[6px] text-[24px] font-bold text-ink">
                <span {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopTitlePrefixEl")} className="text-[32px] font-[450] leading-[38.4px] text-muted">
                  {story.recommended.titlePrefix}
                </span>
                <span {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopTitleAccentEl")} className="text-[32px] font-[450] leading-[38.4px] text-ink">
                  {collectionName}
                </span>
              </h2>
              <div {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopNavGroupEl")} className="flex flex-shrink-0 items-center gap-[12px]">
                <button type="button" {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopNavPrevEl")} aria-label="Previous products" disabled={edge.start} onClick={() => page(-1)} className={navClass}>
                  <ChevronLeft size={20} />
                </button>
                <button type="button" {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopNavNextEl")} aria-label="Next products" disabled={edge.end} onClick={() => page(1)} className={navClass}>
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
            <div
              ref={viewportRef}
              {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopViewportEl")}
              role="region"
              aria-label="Recommended products carousel"
              onScroll={onScroll}
              className="relative w-full min-w-0 snap-x snap-mandatory overflow-x-auto overflow-y-clip scroll-smooth transition-opacity duration-200 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <div {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopTrackEl")} className="flex items-start gap-[16px] after:block after:w-[20px] after:flex-[0_0_20px] after:self-stretch">
                {items.map((item) => (
                  <div key={item.handle} {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopSlideEl")} className="relative flex aspect-[293/493] flex-[0_0_333px] snap-start items-stretch self-start">
                    <div {...k("PdpRecommendedProductsSection-desktop.PdpRpDesktopCardChromeEl")} className="relative z-[2] flex flex-auto flex-col self-stretch overflow-hidden">
                      <ProductCard item={item} sizes="333px" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="lg:hidden">
        <section
          {...k("PdpRecommendedProductsSection-mobile.PdpRpMobileOuterEl")}
          aria-label="Recommended products"
          className="flex flex-none flex-col items-stretch gap-[30px] pb-[40px] pt-[26px]"
        >
          <h2 {...k("PdpRecommendedProductsSection-mobile.PdpRpMobileTitleEl")} className="flex flex-col items-start gap-[4px] self-stretch px-[20px] text-[24px] font-bold text-ink">
            <span {...k("PdpRecommendedProductsSection-mobile.PdpRpMobileTitlePrefixEl")} className="text-[28px] font-[450] leading-[33.6px] text-muted">
              {story.recommended.titlePrefix}
            </span>
            <span {...k("PdpRecommendedProductsSection-mobile.PdpRpMobileTitleAccentEl")} className="text-[28px] font-[450] leading-[33.6px] text-ink">
              {collectionName}
            </span>
          </h2>
          <div
            {...k("PdpRecommendedProductsSection-mobile.PdpRpMobileScrollEl")}
            role="region"
            aria-label="Recommended products carousel"
            className="min-h-[404px] flex-none snap-x snap-mandatory self-stretch overflow-x-auto overflow-y-clip transition-opacity duration-200 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div {...k("PdpRecommendedProductsSection-mobile.PdpRpMobileTrackEl")} className="inline-flex min-h-[404px] min-w-max items-stretch gap-[16px] px-[20px]">
              {items.map((item) => (
                <div key={item.handle} {...k("PdpRecommendedProductsSection-mobile.PdpRpMobileSlideEl")} className="relative flex min-h-[404px] min-w-[254px] flex-[0_0_254px] snap-start flex-col">
                  <Link
                    href={item.href}
                    tabIndex={-1}
                    {...k("PdpRecommendedProductsSection-mobile.PdpRpMobileStretchedLinkEl")}
                    className="absolute inset-0 z-[1] block"
                  >
                    <span {...k("PdpRecommendedProductsSection-mobile.PdpRpMobileVisuallyHiddenEl")} className="sr-only">
                      View {item.title}
                    </span>
                  </Link>
                  <div {...k("PdpRecommendedProductsSection-mobile.PdpRpMobileCardChromeEl")} className="relative z-[2] flex min-h-[404px] flex-none flex-col">
                    <ProductCard item={item} sizes="254px" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
