"use client";

import { OfferStrip, pdpName, type Vp } from "../pdp/InfoParts";
import { SelectedSizeRow, type GalleryView } from "../VariantPicker";
import { k } from "@/lib/parity";
import type { Product, Variant } from "@/lib/types";

const VIEWS: { id: GalleryView; label: string }[] = [
  { id: "product", label: "Product" },
  { id: "styled", label: "Styled" },
];

const label = "text-[14px] font-[500] leading-[16.8px] text-ink";
const value = "text-[14px] font-normal leading-[18.9px] text-ink";

/**
 * Option rows of the quick-add modal (KSHM `WishlistQuickAddOptionsWrap`): coupon strip, view picker
 * (KSHM "Choose your fit"), finish swatches and the size section. The rows carry the PDP's parity names;
 * the modal sets its labels at 14px where the PDP uses 12px, so the markup lives here.
 */
export function QuickAddOptions({
  vp,
  product,
  variant,
  size,
  view,
  onVariant,
  onSize,
  onView,
}: {
  vp: Vp;
  product: Product;
  variant: Variant;
  size: string | null;
  view: GalleryView;
  onVariant: (id: string) => void;
  onSize: (label: string) => void;
  onView: (view: GalleryView) => void;
}) {
  const desktop = vp === "desktop";
  const sizeSection = (
    <div {...k(pdpName(vp, "SizeSection"))} className={`flex flex-col ${desktop ? "gap-[16px]" : "gap-[12px]"}`}>
      <div {...k(pdpName(vp, "OptionLabelRow"))} className="flex items-center gap-[8px]">
        <span {...k(pdpName(vp, "OptionLabel"))} className={label}>
          {variant.sizes.length === 1 ? "Size" : "What's your size?"}
        </span>
      </div>
      <div {...k(pdpName(vp, "SizeFlatOptions"))} className="flex flex-wrap items-center gap-[12px]">
        {variant.sizes.map((s) => (
          <button
            key={s.label}
            {...k(pdpName(vp, "SizeOpt"))}
            type="button"
            aria-pressed={size === s.label}
            aria-label={s.available ? undefined : `${s.label} (sold out)`}
            disabled={!s.available}
            onClick={() => onSize(s.label)}
            className={`relative flex h-[36px] max-w-fit shrink-0 flex-col items-center justify-center gap-[4px] overflow-hidden rounded-[8px] border p-[8.5px_14px] transition-[border-color,background] duration-150 ease-[ease] disabled:cursor-not-allowed ${
              desktop ? "min-w-[52px]" : "min-w-[36px]"
            } ${size === s.label ? "border-accent bg-accent/10" : "border-line bg-card enabled:hover:border-ink/35"} ${
              s.available
                ? ""
                : "after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(to_right_top,transparent_calc(50%-0.5px),theme(colors.ink/20%)_calc(50%-0.5px),theme(colors.ink/20%)_calc(50%+0.5px),transparent_calc(50%+0.8px))] after:content-['']"
            }`}
          >
            <span {...k(pdpName(vp, "SizeOptLabel"))} className={`text-center text-[14px] font-normal leading-[18.9px] ${s.available ? "text-ink" : "text-muted"}`}>
              {s.label}
            </span>
          </button>
        ))}
      </div>
      {desktop && <SelectedSizeRow vp={vp} variant={variant} size={size} />}
    </div>
  );

  return (
    <div
      {...k(`WishlistQuickAddModal-${vp}.WishlistQuickAddOptionsWrapEl`)}
      className={`${desktop ? "hidden lg:flex" : "flex lg:hidden"} animate-[quick-add-in_0.32s_cubic-bezier(0.32,0.72,0,1)_both] flex-col gap-[32px] transition-opacity duration-[280ms] ease-[cubic-bezier(0.32,0.72,0,1)]`}
    >
      <OfferStrip vp={vp} />
      {variant.images.styled.length > 0 && (
        <div className="flex flex-col gap-[12px]">
          <div className="flex flex-wrap items-center gap-[8px]">
            <span className={label}>Choose your view:</span>
            <span className={value}>{VIEWS.find((x) => x.id === view)?.label}</span>
          </div>
          <div role="group" aria-label="Gallery view" className="flex flex-wrap gap-[12px]">
            {VIEWS.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={x.id === view}
                onClick={() => onView(x.id)}
                className={`flex h-[36px] items-center justify-center whitespace-nowrap rounded-[8px] border px-[12px] text-center ${value} transition-[border-color,background,color] duration-150 ease-[ease] ${
                  x.id === view ? "border-accent bg-accent/10" : "border-line bg-card hover:border-ink/35"
                }`}
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>
      )}
      {product.variants.length > 1 && (
        <div {...k(pdpName(vp, "OptionGroup"))} className="flex flex-col gap-[12px]">
          <div {...k(pdpName(vp, "OptionLabelRow"))} className="flex items-center gap-[8px]">
            <span {...k(pdpName(vp, "OptionLabel"))} className={label}>
              Choose your finish:
            </span>
            <span {...k(pdpName(vp, "OptionValue"))} className={value}>
              {variant.name}
            </span>
          </div>
          <div {...k(pdpName(vp, "OptionButtons"))} className="flex flex-wrap gap-[12px]">
            {product.variants.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-label={x.name}
                aria-pressed={x.id === variant.id}
                onClick={() => onVariant(x.id)}
                className={`relative flex size-[40px] shrink-0 items-center justify-center rounded-[8px] border transition-[border-color] duration-150 ease-[ease] ${
                  x.id === variant.id ? "border-ink/50" : "border-transparent hover:border-line"
                }`}
              >
                <span className="relative block size-[32px] shrink-0 overflow-hidden rounded-[6px] border border-line" style={{ background: x.swatch }} />
              </button>
            ))}
          </div>
        </div>
      )}
      {desktop ? (
        <div>{sizeSection}</div>
      ) : (
        <div {...k(pdpName(vp, "SizeAndInfoGroup"))} className="flex flex-col gap-[16px]">
          {sizeSection}
          <SelectedSizeRow vp={vp} variant={variant} size={size} />
        </div>
      )}
    </div>
  );
}
