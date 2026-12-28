"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCell } from "../listing/ProductCell";
import { ViewSwitch } from "../listing/ViewSwitch";
import { QuickAddSheet } from "../QuickAddSheet";
import { ChevronsDown, SparkleIcon } from "../icons";
import { k } from "@/lib/parity";
import type { ListingItem, Product } from "@/lib/types";
import category from "@/data/category.json";

export type CategoryGroup = { product: Product; items: ListingItem[] };

const BANDS_ID = "category-bands";
const D = "CategoryPage-desktop.";
const M = "CategoryPage-mobile.";
const both = (name: string) => k(`${D}${name}|${M}${name}`);

/** The bottom nav shows once the hero has scrolled away and hides again after the last band. */
const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
};
const navShown = () => {
  const r = document.getElementById(BANDS_ID)?.getBoundingClientRect();
  return !!r && r.top < 0 && r.bottom > window.innerHeight / 2;
};

function Feature({ text, vp }: { text: string; vp: "desktop" | "mobile" }) {
  const p = vp === "desktop" ? D : M;
  return (
    <div {...k(`${p}CategoryFeatureRowEl`)} className={`flex flex-wrap items-center gap-[8px] ${vp === "desktop" ? "justify-end" : "w-full justify-start lg:hidden"}`}>
      <span {...k(`${p}CategoryFeatureIconWrapEl`)} className="inline-flex flex-none items-center justify-center text-accent">
        <span className="grid size-[16px] flex-none items-center">
          <SparkleIcon size={16} strokeWidth={2} />
        </span>
      </span>
      <span {...k(`${p}CategoryFeatureTextEl`)} className="text-[12px] font-medium leading-[14.4px] text-ink lg:text-[14px] lg:leading-[16.8px]">
        {text}
      </span>
    </div>
  );
}

function Band({ group, index, view, onQuickAdd }: { group: CategoryGroup; index: number; view: "product" | "styled"; onQuickAdd: (item: ListingItem) => void }) {
  const { product, items } = group;
  const [open, setOpen] = useState(false);
  const shaded = index % 2 === 0;
  const count = items.length;
  // KSHM shows one row (4 cells desktop, 2 mobile) and the rest after "See more".
  const moreDesktop = count > 4;
  const moreMobile = count > 2;
  const more = moreDesktop || moreMobile;
  const feature = product.features[0]?.title;
  const surface = shaded
    ? `bg-ink/[.03] ${moreMobile ? "max-lg:pb-[60px]" : ""} ${moreDesktop ? "lg:pb-[60px]" : ""}`
    : `${moreMobile ? "max-lg:mb-[20px]" : ""} ${moreDesktop ? "lg:mb-[20px]" : ""}`;
  const hidden = open ? "" : "max-lg:[&:nth-child(n+3)]:hidden lg:[&:nth-child(n+5)]:hidden";

  return (
    <div
      {...both("CategoryBandEl")}
      id={`band-${product.handle}`}
      aria-labelledby={`band-title-${product.handle}`}
      role="group"
      className="-mt-[20px] flex w-full scroll-mt-[clamp(88px,18vw,120px)] flex-col items-center last:mb-[60px]"
    >
      <div {...both("CategoryProductBandSurfaceEl")} className={`relative mx-auto w-full px-[20px] pb-[40px] pt-[50px] lg:px-[29px] lg:py-[40px] ${surface}`}>
        <div {...both("CategoryInnerEl")} className="relative z-[1] flex w-full flex-col items-start gap-[20px] lg:gap-[30px]">
          <header {...both("CategoryHeaderRowEl")} className="flex w-full flex-col items-start gap-[16px] lg:flex-row lg:items-end lg:justify-between lg:gap-0">
            <div {...both("CategoryHeaderLeftEl")} className="flex w-full min-w-0 flex-col items-start gap-[8px] lg:max-w-[703px] lg:flex-auto lg:gap-[12px]">
              <h2
                {...both("CategoryProductBandTitleEl")}
                id={`band-title-${product.handle}`}
                className="m-0 flex flex-wrap items-baseline gap-[0.35em] text-[28px] font-[425] leading-[33.6px] text-ink lg:text-[32px] lg:leading-[38.4px]"
              >
                {product.title}
              </h2>
              <div {...both("CategoryDescriptionEl")} className="m-0 w-full text-[14px] leading-[18.9px] text-muted lg:text-[18px] lg:leading-[24.3px]">
                {product.summary}
              </div>
            </div>
            {feature && (
              <div {...k(`${D}CategoryHeaderRightEl`)} className="hidden min-w-0 flex-none flex-col items-end gap-[7px] lg:flex">
                <p {...k(`${D}CategoryHypeLabelEl`)} className="m-0 w-full text-right text-[14px] leading-[18.9px] text-muted">
                  {category.copy.hype}
                </p>
                <Feature text={feature} vp="desktop" />
              </div>
            )}
          </header>
          {feature && <Feature text={feature} vp="mobile" />}
          <div
            {...both("CategoryProductSpotlightScrollerEl")}
            role="region"
            aria-label={`${product.title} finishes`}
            className="relative z-[1] w-full self-stretch overflow-x-hidden overscroll-x-contain"
          >
            <div {...both("CategoryProductSpotlightTrackEl")} className="grid w-full grid-cols-2 gap-[10px] pb-[8px] lg:grid-cols-4 lg:gap-[16px]">
              {items.map((it) => (
                <div key={it.key} {...both("CategoryProductSpotlightSlideEl")} className={`min-w-0 ${hidden}`}>
                  <ProductCell item={it} view={view} onQuickAdd={onQuickAdd} eager={index === 0} sizes="(min-width:1024px) 25vw, 50vw" />
                </div>
              ))}
            </div>
          </div>
        </div>
        {more && (
          <div
            {...both("CategoryFooterRowEl")}
            className={`absolute bottom-0 left-1/2 z-[2] w-auto -translate-x-1/2 flex-col items-center ${shaded ? "" : "translate-y-[20px]"} ${moreMobile ? "flex" : "hidden"} ${moreDesktop ? "lg:flex" : "lg:hidden"}`}
          >
            <button
              {...both("CategorySeeMoreButtonEl")}
              type="button"
              aria-expanded={open}
              aria-label={`${open ? category.copy.seeLess : category.copy.seeMore} of ${product.title}`}
              onClick={() => setOpen((o) => !o)}
              className="m-0 inline-flex h-[40px] min-h-[40px] min-w-[133px] flex-none flex-row items-center justify-center gap-[10px] rounded-[40px] border border-ink bg-card py-[10px] pl-[24px] pr-[20px] text-[14px] font-medium leading-[16.8px] text-ink hover:bg-ink/[.02]"
            >
              {open ? category.copy.seeLess : category.copy.seeMore}
              <span {...both("CategorySeeMoreIconWrapEl")} className={`inline-flex leading-[0] text-ink transition-transform ${open ? "rotate-180" : ""}`}>
                <ChevronsDown size={16} />
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * KSHM category page body: the Product / Styled toolbar, one band per product (title, summary, a feature, the
 * product's finishes as listing cells, "See more") and the fixed bottom product nav that scroll-spies the bands.
 */
export function CategoryProducts({ groups }: { groups: CategoryGroup[] }) {
  const params = useSearchParams();
  const view = params.get("view") === "styled" ? "styled" : "product";
  const [quick, setQuick] = useState<ListingItem | null>(null);
  const [active, setActive] = useState(groups[0]?.product.handle);
  const track = useRef<HTMLDivElement>(null);
  const shown = useSyncExternalStore(subscribe, navShown, () => false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!hit) return;
        const handle = hit.target.id.replace("band-", "");
        setActive(handle);
        const pill = track.current?.querySelector<HTMLElement>(`[data-handle="${CSS.escape(handle)}"]`);
        if (pill && track.current) track.current.scrollTo({ left: pill.offsetLeft - 24, behavior: "smooth" });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    groups.forEach((g) => {
      const el = document.getElementById(`band-${g.product.handle}`);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [groups]);

  return (
    <section {...k("CategoryHero-desktop.CategoryPageProductsSectionEl|CategoryHero-mobile.CategoryPageProductsSectionEl")} className="mx-auto w-full max-lg:flex-auto">
      <div
        {...k("CategoryHero-desktop.CategoryGenderToolbarWrapEl|CategoryHero-mobile.CategoryGenderToolbarWrapEl")}
        className="relative z-[1] mb-[20px] bg-surface px-[20px] lg:-mt-[24px] lg:px-[29px]"
      >
        <div {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2FrameEl")} className="relative flex flex-col items-stretch bg-surface py-[16px] lg:border-b lg:border-line">
          <div {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2RowEl")} className="flex min-h-[24px] flex-wrap items-center justify-between gap-y-[12px] lg:flex-nowrap">
            <div {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2RightEl")} className="ml-auto flex flex-none items-center gap-[16px]">
              <ViewSwitch />
            </div>
          </div>
        </div>
      </div>

      <div id={BANDS_ID}>
        {groups.map((g, i) => (
          <Band key={g.product.handle} group={g} index={i} view={view} onQuickAdd={setQuick} />
        ))}
      </div>

      <div
        {...k("CategoryBottomProductNav.CategoryBottomNavHostEl")}
        className={`fixed inset-x-0 bottom-0 z-[170] transition-[opacity,visibility] duration-200 ${shown ? "" : "pointer-events-none invisible opacity-0"}`}
      >
        <nav
          {...k("CategoryBottomProductNav.CategoryBottomNavBarEl")}
          aria-label={category.copy.nav}
          className="mx-auto flex min-h-[calc(56px+max(16px,env(safe-area-inset-bottom,0px)))] w-full items-center justify-center rounded-t-[12px] bg-card/60 px-0 pb-[max(16px,env(safe-area-inset-bottom,0px))] pt-[16px] backdrop-blur-[4px]"
        >
          <div
            ref={track}
            {...k("CategoryBottomProductNav.CategoryBottomNavTrackEl")}
            className="no-scrollbar flex min-h-[40px] w-full flex-auto flex-row items-center justify-start gap-[12px] overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-px-[12px] px-[16px] lg:scroll-px-[24px] lg:px-[24px] lg:[&>:first-child]:ml-auto lg:[&>:last-child]:mr-auto"
          >
            {groups.map(({ product }) => (
              <button
                key={product.handle}
                {...k("CategoryBottomProductNav.CategoryBottomNavPillEl")}
                type="button"
                data-handle={product.handle}
                aria-current={active === product.handle ? "true" : undefined}
                onClick={() => document.getElementById(`band-${product.handle}`)?.scrollIntoView({ behavior: "smooth" })}
                className={`inline-flex min-h-[40px] flex-none items-center justify-center gap-[10px] whitespace-nowrap rounded-[24px] border bg-card px-[20px] py-[10px] text-[14px] font-[450] leading-[18.9px] text-ink ${active === product.handle ? "border-accent" : "border-ink/20"}`}
              >
                {product.title}
              </button>
            ))}
          </div>
        </nav>
      </div>

      <QuickAddSheet item={quick} onClose={() => setQuick(null)} />
    </section>
  );
}
