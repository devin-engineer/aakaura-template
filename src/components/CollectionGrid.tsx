"use client";

import { Fragment, useMemo, useState } from "react";
import { ProductCell } from "./listing/ProductCell";
import { ViewSwitch } from "./listing/ViewSwitch";
import { useListingParams } from "./listing/useListingParams";
import { QuickAddSheet } from "./QuickAddSheet";
import { SortMenu } from "./SortMenu";
import { FilterSortPanel } from "./FilterSortPanel";
import { PromoTile, type Promo } from "./PromoTile";
import { ScrollToTopButton } from "./ScrollToTopButton";
import { FilterIcon, GridIcon } from "./icons";
import { k } from "@/lib/parity";
import { SORT_OPTIONS, sortItems } from "@/lib/sort";
import type { Facet, FilterState, ListingItem, SortKey } from "@/lib/types";

type Props = {
  items: ListingItem[];
  facets: Facet[];
  /** In-grid promo tiles, each placed after the product at index `after`. */
  promos?: Promo[];
  /** KSHM bestsellers: grid density toggles (4 / 5 per row desktop, 2 / 1 mobile) replace the view switch. */
  densityToggle?: boolean;
};

const toggleCls = (on: boolean) =>
  `flex size-[16px] flex-none items-center justify-center rounded-[2px] leading-[0] text-ink hover:bg-ink/[.06] ${on ? "bg-accent/10 ring-1 ring-inset ring-accent/45" : "opacity-55"}`;

/**
 * KSHM Shop All listing: toolbar (count, sort, filter, view switch or density toggles) above the
 * product grid with promo tiles. Sort, filters, view and density live in the URL
 * (?sort=&chakra=&product=&color=&view=&cols=&mcols=); filter edits are staged in the panel until Apply.
 */
export function CollectionGrid({ items, facets, promos = [], densityToggle }: Props) {
  const { params, update } = useListingParams();
  const [filterOpen, setFilterOpen] = useState(false);
  const [quick, setQuick] = useState<ListingItem | null>(null);

  const sort = (params.get("sort") as SortKey) || "whats-new";
  const view = params.get("view") === "styled" ? "styled" : "product";
  const cols = params.get("cols") === "5" ? 5 : 4;
  const mcols = params.get("mcols") === "1" ? 1 : 2;
  const filters: FilterState = useMemo(
    () => ({ products: params.getAll("product"), colors: params.getAll("color"), chakra: params.getAll("chakra") }),
    [params],
  );
  const q = params.get("q")?.toLowerCase().trim() ?? "";

  const visible = useMemo(() => {
    const out = items.filter(
      (i) =>
        (!filters.products.length || filters.products.includes(i.handle)) &&
        (!filters.colors.length || filters.colors.includes(i.colorLabel)) &&
        (!filters.chakra.length || filters.chakra.includes(i.chakra)) &&
        (!q || `${i.title} ${i.subtitle} ${i.colorLabel}`.toLowerCase().includes(q)),
    );
    return sortItems(out, sort);
  }, [items, filters, sort, q]);

  const applyFilters = (f: FilterState) =>
    update((p) => {
      p.delete("product");
      p.delete("color");
      p.delete("chakra");
      f.products.forEach((v) => p.append("product", v));
      f.colors.forEach((v) => p.append("color", v));
      f.chakra.forEach((v) => p.append("chakra", v));
    });
  const setSort = (s: SortKey) => update((p) => (s === "whats-new" ? p.delete("sort") : p.set("sort", s)));
  const activeCount = filters.products.length + filters.colors.length + filters.chakra.length;
  const filterLabel = `Filter${activeCount ? ` (${activeCount})` : ""}`;
  const divider = (tone: string) => <span {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2VertDividerEl")} aria-hidden="true" className={`h-[20px] w-px flex-none self-center ${tone}`} />;

  return (
    <div {...k("ShopAllProductGrid-desktop.ShopAllListingStackEl|ShopAllProductGrid-mobile.ShopAllListingStackEl")} className="flex w-full flex-col items-stretch gap-[16px]">
      {/* Desktop toolbar */}
      <div {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2FrameEl")} className="relative flex flex-col items-stretch border-b border-line bg-surface py-[16px] max-lg:hidden">
        <div {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2RowEl")} className="flex min-h-[24px] w-full items-center justify-between">
          <div {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2LeftEl")} className="flex min-w-0 items-center gap-[16px]">
            <p {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2CountEl")} aria-live="polite" className="m-0 whitespace-nowrap text-[14px] font-medium leading-[16.8px] text-ink">
              {visible.length} products
            </p>
            {divider("bg-line")}
            <SortMenu value={sort} options={SORT_OPTIONS} onChange={setSort} />
          </div>
          <div {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2RightEl")} className="ml-auto flex flex-none items-center gap-[16px]">
            <button
              {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2FilterBtnEl")}
              type="button"
              aria-haspopup="dialog"
              onClick={() => setFilterOpen(true)}
              className="inline-flex items-center gap-[8px] text-center text-[14px] leading-[18.9px] text-ink"
            >
              <span {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2IconEl")} className="inline-flex size-[16px] flex-none items-center justify-center">
                <FilterIcon size={16} />
              </span>
              {filterLabel}
            </button>
            {divider("bg-ink/20")}
            {densityToggle ? (
              <div {...k("ShopAllProductGrid-desktop.ShopAllGridLayoutGroupEl")} role="group" aria-label="Grid layout" className="flex flex-none items-center gap-[16px]">
                {[4, 5].map((n) => (
                  <button
                    key={n}
                    {...k("ShopAllProductGrid-desktop.ShopAllGridColToggleEl")}
                    type="button"
                    aria-label={`Show ${n} products per row`}
                    aria-pressed={cols === n}
                    onClick={() => update((p) => (n === 4 ? p.delete("cols") : p.set("cols", "5")))}
                    className={toggleCls(cols === n)}
                  >
                    <GridIcon cols={n} size={16} />
                  </button>
                ))}
              </div>
            ) : (
              <ViewSwitch />
            )}
          </div>
        </div>
      </div>

      {/* Mobile toolbar */}
      <div {...k("ShopAllProductGrid-mobile.ShopAllToolbarFrameEl")} className="relative flex flex-col items-stretch gap-[10px] pt-[16px] lg:hidden">
        <div {...k("ShopAllProductGrid-mobile.ShopAllToolbarRowEl")} className="flex min-h-[20px] flex-wrap items-center justify-between gap-x-[16px] gap-y-[8px]">
          <div {...k("ShopAllProductGrid-mobile.ShopAllToolbarLeftEl")} className="flex items-center gap-[20px]">
            <div {...k("ShopAllProductGrid-mobile.ShopAllToolbarItemWithPopoverEl")} className="relative flex flex-none items-center">
              <SortMenu value={sort} options={SORT_OPTIONS} onChange={setSort} variant="mobile" />
            </div>
            <div {...k("ShopAllProductGrid-mobile.ShopAllToolbarItemWithPopoverEl")} className="relative flex flex-none items-center">
              <button
                {...k("ShopAllProductGrid-mobile.ShopAllToolbarControlEl")}
                type="button"
                aria-haspopup="dialog"
                aria-expanded={filterOpen}
                onClick={() => setFilterOpen(true)}
                className="flex min-h-[20px] items-center gap-[8px] text-center text-[14px] font-[450] leading-[18.9px] text-ink"
              >
                <span {...k("ShopAllProductGrid-mobile.ShopAllToolbarIconBtnEl")} className="flex size-[16px] flex-none items-center justify-center">
                  <FilterIcon size={16} />
                </span>
                <span {...k("ShopAllProductGrid-mobile.ShopAllVisuallyHiddenEl")} className="sr-only">
                  {filterLabel}
                </span>
              </button>
            </div>
          </div>
          <div {...k("ShopAllProductGrid-mobile.ShopAllToolbarRightEl")} role="group" aria-label="Product grid density" className="flex flex-none items-center gap-[20px]">
            {densityToggle
              ? [2, 1].map((n) => (
                  <button
                    key={n}
                    {...k("ShopAllProductGrid-mobile.ShopAllGridColToggleEl")}
                    type="button"
                    aria-label={n === 1 ? "Show 1 product per row" : "Show 2 products per row"}
                    aria-pressed={mcols === n}
                    onClick={() => update((p) => (n === 2 ? p.delete("mcols") : p.set("mcols", "1")))}
                    className={toggleCls(mcols === n)}
                  >
                    <GridIcon cols={n} size={16} />
                  </button>
                ))
              : <ViewSwitch />}
          </div>
        </div>
        <div {...k("ShopAllProductGrid-mobile.ShopAllToolbarLineEl")} role="presentation" className="flex-none self-stretch border-t border-line" />
      </div>

      <ScrollToTopButton />

      {visible.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-[28px]">Nothing matches these filters</p>
          <button type="button" onClick={() => applyFilters({ products: [], colors: [], chakra: [] })} className="mt-4 text-[15px] underline underline-offset-4">
            Clear filters
          </button>
        </div>
      ) : (
        <div
          {...k("ShopAllProductGrid-desktop.ShopAllProductGridEl|ShopAllProductGrid-mobile.ShopAllProductGridEl")}
          className={`grid w-full items-stretch gap-x-[10px] gap-y-[24px] max-[480px]:grid-flow-dense lg:gap-x-[16px] ${mcols === 1 ? "grid-cols-1" : "grid-cols-2"} ${cols === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}
        >
          {visible.map((it, n) => (
            <Fragment key={it.key}>
              <ProductCell
                item={it}
                view={view}
                onQuickAdd={setQuick}
                eager={n < cols}
                sizes={`(min-width:1024px) ${Math.round(100 / cols)}vw, ${mcols === 1 ? 100 : 50}vw`}
              />
              {promos
                .filter((p) => p.after === n)
                .map((p, i) => (
                  <PromoTile key={i} promo={p} view={view} />
                ))}
            </Fragment>
          ))}
        </div>
      )}

      <FilterSortPanel open={filterOpen} onClose={() => setFilterOpen(false)} facets={facets} value={filters} onApply={applyFilters} items={items} />
      <QuickAddSheet item={quick} onClose={() => setQuick(null)} />
    </div>
  );
}
