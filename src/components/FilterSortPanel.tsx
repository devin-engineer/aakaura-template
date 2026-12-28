"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import { Overlay } from "./Overlay";
import { CheckIcon, ChevronDown, CloseIcon, SunIcon } from "./icons";
import { k } from "@/lib/parity";
import { imageUrl } from "@/lib/format";
import type { Facet, FilterState, ImageRef, ListingItem } from "@/lib/types";

type Props = {
  open: boolean;
  onClose: () => void;
  facets: Facet[];
  value: FilterState;
  onApply: (v: FilterState) => void;
  /** Listing rows, used to show a product photo in each finish swatch. */
  items?: ListingItem[];
};

/**
 * KSHM filter surface. Desktop: 420px right drawer ("Filters", facet accordions with a 2-col
 * checkbox grid / swatch grid / size chips, dashed dividers, Reset + Apply footer). Mobile: bottom
 * sheet ("Filter", 2-col rows, sticky footer with "Apply Filters"). Edits are staged until Apply.
 */
export function FilterSortPanel({ open, onClose, facets, value, onApply, items = [] }: Props) {
  const [draft, setDraft] = useState<FilterState>(value);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  // Re-sync staged edits each time the panel opens (state adjusted during render, not in an effect).
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setDraft(value);
      setExpanded({});
    }
  }

  const toggle = (key: Facet["key"], v: string) =>
    setDraft((d) => ({ ...d, [key]: d[key].includes(v) ? d[key].filter((x) => x !== v) : [...d[key], v] }));
  const reset = () => setDraft({ products: [], colors: [], chakra: [] });
  const apply = () => {
    onApply(draft);
    onClose();
  };
  const isOpen = (key: string, n: number) => expanded[key] ?? n === 0;
  const toggleSection = (key: string, n: number) => setExpanded((e) => ({ ...e, [key]: !isOpen(key, n) }));

  const swatches = new Map<string, ImageRef>();
  for (const it of items) if (!swatches.has(it.handle)) swatches.set(it.handle, it.primaryImage);

  return (
    <Overlay
      open={open}
      onClose={onClose}
      label="Filters"
      placement="right"
      mobile="bottom"
      kPanel={open ? "ShopAllFilterModal.ShopAllFilterModalPanelEl|ShopAllProductGrid-mobile.ShopAllMobileFilterSheetEl" : undefined}
      kBackdrop={open ? "ShopAllFilterModal.ShopAllFilterModalOverlayEl|ShopAllProductGrid-mobile.ShopAllMobileFilterBackdropEl" : undefined}
      className="w-full max-lg:max-h-[min(792px,90dvh)] max-lg:rounded-t-[12px] max-lg:border max-lg:border-line lg:h-[calc(100vh-40px)] lg:max-h-[860px] lg:w-[420px] lg:rounded-[12px] lg:border lg:border-line lg:shadow-[0_24px_48px_rgba(0,0,0,0.12)]"
    >
      {/* ── Desktop drawer ─────────────────────────────────────────────── */}
      <div {...k("ShopAllFilterModal.ShopAllFilterModalHeaderEl")} className="flex h-[64px] flex-none items-center justify-between gap-[10px] p-[10px_15px_10px_20px] max-lg:hidden">
        <h2 {...k("ShopAllFilterModal.ShopAllFilterModalTitleEl")} className="m-0 text-[20px] font-medium leading-[120%] text-ink">
          Filters
        </h2>
        <button
          {...k("ShopAllFilterModal.ShopAllFilterModalCloseEl")}
          type="button"
          aria-label="Close filters"
          onClick={onClose}
          className="inline-flex items-center justify-center rounded-[8px] p-[5px] text-ink hover:bg-ink/5"
        >
          <CloseIcon size={14} />
        </button>
      </div>

      <div {...k("ShopAllFilterModal.ShopAllFilterModalBodyEl")} className="no-scrollbar flex min-h-0 flex-1 flex-col items-stretch gap-[8px] overflow-y-auto p-[0_20px_12px] max-lg:hidden">
        {facets.map((f, n) => {
          const show = isOpen(f.key, n);
          return (
            <Fragment key={f.key}>
              {n > 0 && <div {...k("ShopAllFilterModal.ShopAllFilterModalDividerEl")} className="h-0 w-full flex-none border-t border-dashed border-line" />}
              <section {...k("ShopAllFilterModal.ShopAllFilterModalSectionEl")} className="m-0 flex w-full flex-col gap-[10px] p-[12px_0px]">
                <button
                  {...k("ShopAllFilterModal.ShopAllFilterModalSectionHeaderEl")}
                  type="button"
                  aria-expanded={show}
                  onClick={() => toggleSection(f.key, n)}
                  className="flex h-[20px] w-full flex-none items-center justify-between text-left text-[13.3333px] font-normal text-ink"
                >
                  <span {...k("ShopAllFilterModal.ShopAllFilterModalSectionTitleGroupEl")} className="inline-flex items-center gap-[8px]">
                    <SunIcon size={20} className="text-ink" />
                    <span {...k("ShopAllFilterModal.ShopAllFilterModalSectionTitleEl")} className="text-[16px] font-medium leading-[120%] text-ink">
                      {f.label}
                    </span>
                  </span>
                  <span {...k("ShopAllFilterModal.ShopAllFilterModalSectionToggleGlyphEl")} className="inline-flex size-[20px] flex-none items-center justify-center text-ink">
                    <ChevronDown size={20} className={`transition-transform ${show ? "rotate-180" : ""}`} />
                  </span>
                </button>

                {show && f.key === "chakra" && (
                  <div {...k("ShopAllFilterModal.ShopAllFilterModalGridTwoEl")} className="grid w-full grid-cols-2 gap-[4px_12px]">
                    {f.options.map((o) => {
                      const checked = draft[f.key].includes(o.value);
                      return (
                        <label
                          key={o.value}
                          {...k("ShopAllFilterModal.ShopAllFilterModalProductRowEl")}
                          className="m-0 flex min-h-[36px] cursor-pointer items-center gap-[11px] p-[10px_0px] text-[16px] font-normal text-ink"
                        >
                          <input
                            {...k("ShopAllFilterModal.ShopAllFilterModalCheckboxEl")}
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggle(f.key, o.value)}
                            className="absolute size-0 opacity-0"
                          />
                          <span
                            {...k("ShopAllFilterModal.ShopAllFilterModalCheckboxMarkEl")}
                            className={`inline-flex size-[16px] flex-none items-center justify-center rounded-[3px] border ${checked ? "border-accent bg-accent text-accent-ink" : "border-ink/60 bg-transparent text-transparent"}`}
                          >
                            <CheckIcon size={12} strokeWidth={2.5} />
                          </span>
                          <span {...k("ShopAllFilterModal.ShopAllFilterModalProductLabelEl")} className="text-[14px] font-normal leading-[18.9px] text-muted">
                            {o.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}

                {show && f.key === "products" && (
                  <div {...k("ShopAllFilterModal.ShopAllFilterModalGridTwoEl")} className="grid w-full grid-cols-2 gap-[4px_12px]">
                    {f.options.map((o) => {
                      const sel = draft[f.key].includes(o.value);
                      const img = swatches.get(o.value);
                      return (
                        <button
                          key={o.value}
                          {...k("ShopAllFilterModal.ShopAllFilterModalColorRowEl")}
                          type="button"
                          aria-pressed={sel}
                          onClick={() => toggle(f.key, o.value)}
                          className="flex min-h-[36px] items-center justify-start p-[10px_0px] text-left text-[13.3333px] font-normal text-ink"
                        >
                          <span {...k("ShopAllFilterModal.ShopAllFilterModalColorLeadEl")} className="flex items-center gap-[12px]">
                            <span
                              {...k("ShopAllFilterModal.ShopAllFilterModalSwatchOuterEl")}
                              className={`relative flex size-[22px] flex-none items-center justify-center rounded-[6px] border p-[2px] ${sel ? "border-accent" : "border-transparent"}`}
                            >
                              <span {...k("ShopAllFilterModal.ShopAllFilterModalSwatchInnerEl")} className="relative block size-[18px] flex-none overflow-hidden rounded-[4px] border border-line bg-sand">
                                {img && <Image src={imageUrl(img, 36, 36)} alt="" fill sizes="18px" className="object-cover" />}
                              </span>
                            </span>
                            <span {...k("ShopAllFilterModal.ShopAllFilterModalColorNameEl")} className="text-left text-[14px] font-normal leading-[18.9px] text-muted">
                              {o.label}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {show && f.key === "colors" && (
                  <div {...k("ShopAllFilterModal.ShopAllFilterModalSizeWrapEl")} className="flex w-full flex-col gap-[12px] p-[8px_0px_0px]">
                    <div {...k("ShopAllFilterModal.ShopAllFilterModalSizeRowEl")} className="flex flex-wrap items-center gap-[12px]">
                      {f.options.map((o) => {
                        const sel = draft[f.key].includes(o.value);
                        return (
                          <button
                            key={o.value}
                            {...k("ShopAllFilterModal.ShopAllFilterModalSizeChipEl")}
                            type="button"
                            aria-pressed={sel}
                            onClick={() => toggle(f.key, o.value)}
                            className={`flex h-[40px] min-w-[40px] flex-none items-center justify-center rounded-[8px] border px-[10px] text-center text-[14px] font-normal leading-[18.9px] ${sel ? "border-accent bg-accent text-accent-ink" : "border-line bg-card text-ink"}`}
                          >
                            {o.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            </Fragment>
          );
        })}
      </div>

      <div {...k("ShopAllFilterModal.ShopAllFilterModalFooterEl")} className="flex flex-none flex-col items-stretch gap-[10px] bg-card p-[20px] max-lg:hidden">
        <div {...k("ShopAllFilterModal.ShopAllFilterModalFooterBtnRowEl")} className="mx-auto flex w-full max-w-[380px] items-center gap-[16px]">
          <button
            {...k("ShopAllFilterModal.ShopAllFilterModalResetBtnEl")}
            type="button"
            onClick={reset}
            className="h-[48px] min-w-0 flex-1 rounded-[24px] border border-ink/50 bg-card text-center text-[16px] font-medium leading-[120%] text-ink"
          >
            Reset
          </button>
          <button
            {...k("ShopAllFilterModal.ShopAllFilterModalApplyBtnEl")}
            type="button"
            onClick={apply}
            className="h-[48px] min-w-0 flex-1 rounded-[24px] bg-accent text-center text-[16px] font-medium leading-[120%] text-accent-ink"
          >
            Apply
          </button>
        </div>
      </div>

      {/* ── Mobile sheet ───────────────────────────────────────────────── */}
      <div {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterHeaderEl")} className="flex min-h-[64px] flex-none items-center justify-between gap-[10px] p-[10px_15px_10px_20px] lg:hidden">
        <h2 {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterTitleEl")} className="m-0 p-0 text-[20px] font-medium leading-[120%] text-ink">
          Filter
        </h2>
        <button
          {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterCloseBtnEl")}
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="inline-flex items-center justify-center rounded-[8px] p-[5px] text-ink hover:bg-ink/[.06]"
        >
          <CloseIcon size={12} />
        </button>
      </div>

      <div {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterScrollOuterEl")} className="relative flex min-h-0 flex-1 flex-col lg:hidden">
        <div {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterScrollEl")} className="no-scrollbar flex min-h-0 flex-1 flex-col gap-[8px] overflow-y-auto p-[0_20px_8px]">
          {facets.map((f, n) => {
            const show = isOpen(f.key, n);
            const rows: (typeof f.options)[] = [];
            if (f.key !== "colors") for (let i = 0; i < f.options.length; i += 2) rows.push(f.options.slice(i, i + 2));
            return (
              <Fragment key={f.key}>
                {n > 0 && <div {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterSectionDividerEl")} className="h-0 w-full flex-none border-t border-dashed border-line" />}
                <div {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterAccordionBlockEl")} className="flex w-full flex-col items-stretch gap-[10px]">
                  <button
                    {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterAccordionHeaderBtnEl")}
                    type="button"
                    aria-expanded={show}
                    onClick={() => toggleSection(f.key, n)}
                    className="flex w-full items-center justify-between gap-[8px] p-[10px_0px] text-left text-[13.3333px] font-normal text-ink"
                  >
                    <span {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterAccordionLeadingEl")} className="inline-flex min-w-0 items-center gap-[8px]">
                      <SunIcon size={20} className="text-ink" />
                      <span {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterAccordionTitleEl")} className="text-left text-[16px] font-medium leading-[120%] text-ink">
                        {f.label}
                      </span>
                    </span>
                    <span {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterAccordionToggleEl")} className="inline-flex size-[20px] flex-none items-center justify-center text-ink">
                      <ChevronDown size={20} className={`transition-transform ${show ? "rotate-180" : ""}`} />
                    </span>
                  </button>

                  {show && f.key === "chakra" && (
                    <div {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterTwoColGridEl")} className="flex w-full flex-col gap-[15px] pb-[20px]">
                      {rows.map((row, r) => (
                        <div key={r} {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterTwoColRowEl")} className="flex w-full items-start gap-[12px]">
                          {row.map((o) => {
                            const checked = draft[f.key].includes(o.value);
                            return (
                              <div key={o.value} {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterGridCellEl")} className="flex min-w-0 flex-1 flex-col justify-center">
                                <label
                                  {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterCheckboxRowLabelEl")}
                                  className="relative flex min-h-[20px] items-center gap-[8px] text-[16px] font-normal text-ink"
                                >
                                  <input
                                    {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterCheckboxInputEl")}
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggle(f.key, o.value)}
                                    className="pointer-events-none absolute size-px opacity-0"
                                  />
                                  <span
                                    {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterCheckboxMarkEl")}
                                    className={`flex size-[18px] flex-none items-center justify-center rounded-[3px] border ${checked ? "border-accent bg-accent text-accent-ink" : "border-ink/60 bg-transparent text-transparent"}`}
                                  >
                                    <CheckIcon size={14} strokeWidth={2.5} />
                                  </span>
                                  <span {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterOptionLabelEl")} className="min-w-0 flex-1 text-[14px] font-normal leading-[18.9px] text-muted">
                                    {o.label}
                                  </span>
                                </label>
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  )}

                  {show && f.key === "products" && (
                    <div {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterTwoColGridEl")} className="flex w-full flex-col gap-[15px] pb-[20px]">
                      {rows.map((row, r) => (
                        <div key={r} {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterTwoColRowEl")} className="flex w-full items-start gap-[12px]">
                          {row.map((o) => {
                            const sel = draft[f.key].includes(o.value);
                            const img = swatches.get(o.value);
                            return (
                              <div key={o.value} {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterGridCellEl")} className="flex min-w-0 flex-1 flex-col justify-center">
                                <button
                                  {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterColorRowBtnEl")}
                                  type="button"
                                  aria-pressed={sel}
                                  onClick={() => toggle(f.key, o.value)}
                                  className="flex w-full items-center justify-between gap-[12px] text-left text-[13.3333px] font-normal text-ink"
                                >
                                  <span {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterColorLeadingEl")} className="inline-flex min-w-0 items-center gap-[12px]">
                                    <span
                                      {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterSwatchOuterEl")}
                                      className={`relative inline-flex size-[24px] flex-none items-center justify-center rounded-[6px] border ${sel ? "border-accent" : "border-transparent"}`}
                                    >
                                      <span {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterSwatchInnerEl")} className="relative block size-[17px] flex-none overflow-hidden rounded-[4px] border border-line bg-sand">
                                        {img && <Image src={imageUrl(img, 34, 34)} alt="" fill sizes="17px" className="object-cover" />}
                                      </span>
                                    </span>
                                    <span {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterOptionLabelEl")} className="min-w-0 flex-1 text-left text-[14px] font-normal leading-[18.9px] text-muted">
                                      {o.label}
                                    </span>
                                  </span>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  )}

                  {show && f.key === "colors" && (
                    <div {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterSizeWrapEl")} className="flex w-full flex-wrap gap-[10px] p-[4px_0_0]">
                      {f.options.map((o) => {
                        const sel = draft[f.key].includes(o.value);
                        return (
                          <button
                            key={o.value}
                            {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterSizeChipEl")}
                            type="button"
                            aria-pressed={sel}
                            onClick={() => toggle(f.key, o.value)}
                            className={`inline-flex min-h-[36px] flex-none items-center justify-center rounded-[8px] border px-[14px] text-center text-[14px] font-normal leading-[18.9px] ${sel ? "border-accent bg-accent text-accent-ink" : "border-line bg-card text-muted"}`}
                          >
                            {o.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>

      <div {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterFooterEl")} className="flex w-full flex-none flex-col gap-[10px] bg-card p-[10px_20px] lg:hidden">
        <div {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterFooterRowEl")} className="flex w-full items-center gap-[16px]">
          <button
            {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterResetBtnEl")}
            type="button"
            onClick={reset}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-[24px] border border-ink/50 bg-card px-[12px] text-center text-[16px] font-medium leading-[120%] text-ink"
          >
            Reset
          </button>
          <button
            {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterApplyBtnEl")}
            type="button"
            onClick={apply}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-[24px] bg-accent px-[12px] text-center text-[16px] font-medium leading-[120%] text-accent-ink"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </Overlay>
  );
}
