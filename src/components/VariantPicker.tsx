"use client";

import { RulerIcon } from "./icons";
import { pdpName, type Vp } from "./pdp/InfoParts";
import { k } from "@/lib/parity";
import type { Variant } from "@/lib/types";

/**
 * KSHM PDP selectors:
 * - finish picker ("Choose your finish" + swatches): Aakaura finishes (variants); hidden for a single finish
 * - size section ("What's your size?", "Size guide" link, size chips) + the "Selected size" measurements row
 * `VariantPicker` is the self-contained pair for surfaces that show both together (quick-add modal);
 * the PDP places the pieces in its desktop/mobile trees.
 */
export function FinishPicker({ vp, variants, variantId, onVariant }: { vp: Vp; variants: Variant[]; variantId: string; onVariant: (id: string) => void }) {
  const v = variants.find((x) => x.id === variantId) ?? variants[0];
  if (variants.length <= 1) return null;
  return (
    <div {...k(pdpName(vp, "OptionGroup"))} className="flex flex-col gap-[12px]">
      <div {...k(pdpName(vp, "OptionLabelRow"))} className="flex items-center gap-[8px]">
        <span {...k(pdpName(vp, "OptionLabel"))} className="text-[12px] font-[500] leading-[14.4px] text-ink">
          Choose your finish:
        </span>
        <span {...k(pdpName(vp, "OptionValue"))} className="text-[12px] leading-[16.2px] text-ink">
          {v.name}
        </span>
      </div>
      <div {...k(pdpName(vp, "OptionButtons"))} className="flex flex-wrap gap-[12px]">
        {variants.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-label={x.name}
            aria-pressed={x.id === v.id}
            onClick={() => onVariant(x.id)}
            className={`relative flex size-[40px] shrink-0 items-center justify-center rounded-[8px] border transition-[border-color] duration-150 ease-[ease] ${
              x.id === v.id ? "border-ink/50" : "border-transparent hover:border-line"
            }`}
          >
            <span className="relative block size-[32px] shrink-0 overflow-hidden rounded-[6px] border border-line" style={{ background: x.swatch }} />
          </button>
        ))}
      </div>
    </div>
  );
}

export type GalleryView = "product" | "styled";

const VIEWS: { id: GalleryView; label: string }[] = [
  { id: "product", label: "Product" },
  { id: "styled", label: "Styled" },
];

/** Gallery view switch (KSHM "Choose your fit" Women's / Men's): product shots or styled room shots. */
export function ViewPicker({ view, onView }: { view: GalleryView; onView: (view: GalleryView) => void }) {
  return (
    <div className="flex flex-col gap-[12px]">
      <div className="flex flex-wrap items-center gap-[8px]">
        <span className="text-[12px] font-[500] leading-[14.4px] text-ink">Choose your view:</span>
        <span className="text-[12px] leading-[16.2px] text-ink">{VIEWS.find((x) => x.id === view)?.label}</span>
      </div>
      <div role="group" aria-label="Gallery view" className="flex flex-wrap gap-[12px]">
        {VIEWS.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={x.id === view}
            onClick={() => onView(x.id)}
            className={`flex h-[36px] items-center justify-center whitespace-nowrap rounded-[8px] border px-[12px] text-center text-[14px] leading-[18.9px] text-ink transition-[border-color,background,color] duration-150 ease-[ease] ${
              x.id === view ? "border-accent bg-accent/10" : "border-line bg-card hover:border-ink/50"
            }`}
          >
            {x.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Size chips with the "Size guide" link. The desktop tree also carries the selected-size row inside the section. */
export function SizeSection({
  vp,
  variant,
  size,
  onSize,
  onSizeGuide,
}: {
  vp: Vp;
  variant: Variant;
  size: string | null;
  onSize: (label: string) => void;
  onSizeGuide?: () => void;
}) {
  const desktop = vp === "desktop";
  const singleSize = variant.sizes.length === 1;
  return (
    <div {...k(pdpName(vp, "SizeSection"))} className={`flex flex-col ${desktop ? "gap-[16px]" : "gap-[12px]"}`}>
      <div {...k(pdpName(vp, "SizeHeader"))} className="flex items-center justify-between">
        <div {...k(pdpName(vp, "OptionLabelRow"))} className="flex items-center gap-[8px]">
          <span {...k(pdpName(vp, "OptionLabel"))} className="text-[12px] font-[500] leading-[14.4px] text-ink">
            {singleSize ? "Size" : "What's your size?"}
          </span>
        </div>
        {onSizeGuide && (
          <button {...k(pdpName(vp, "SizeGuide"))} type="button" onClick={onSizeGuide} className="flex items-center gap-[6px] text-center text-[12px] font-[500] leading-[14.4px] text-ink">
            <RulerIcon size={16} className="text-accent" />
            Size guide
          </button>
        )}
      </div>
      <div {...k(pdpName(vp, "SizeFlatOptions"))} className="flex flex-wrap items-center gap-[12px]">
        {variant.sizes.map((s) => (
          <button
            key={s.label}
            {...k(pdpName(vp, "SizeOpt"))}
            type="button"
            aria-pressed={size === s.label}
            disabled={!s.available}
            onClick={() => onSize(s.label)}
            className={`relative flex h-[36px] max-w-fit shrink-0 flex-col items-center justify-center gap-[4px] overflow-hidden rounded-[8px] border p-[8.5px_14px] transition-[border-color,background] duration-150 ease-[ease] disabled:cursor-not-allowed ${
              desktop ? "min-w-[52px]" : "min-w-[36px]"
            } ${size === s.label ? "border-accent bg-accent/10" : "border-line bg-card hover:border-ink/50"} ${!s.available ? "line-through" : ""}`}
          >
            <span {...k(pdpName(vp, "SizeOptLabel"))} className={`text-center text-[14px] font-[450] leading-[18.9px] ${s.available ? "text-ink" : "text-muted"}`}>
              {s.label}
            </span>
          </button>
        ))}
      </div>
      {desktop && <SelectedSizeRow vp={vp} variant={variant} size={size} />}
    </div>
  );
}

/** "Selected size:" + measurements line (inside the desktop size section, its own row on mobile). */
export function SelectedSizeRow({ vp, variant, size }: { vp: Vp; variant: Variant; size: string | null }) {
  const desktop = vp === "desktop";
  const selected = variant.sizes.find((s) => s.label === size);
  return (
    <div {...k(pdpName(vp, "SelectedSizeRow"))} className={`flex min-h-[16px] items-start justify-between self-stretch ${desktop ? "gap-[16px]" : "gap-[6px]"}`}>
      <span {...k(pdpName(vp, "SelectedSizeLabel"))} className="shrink-0 text-[12px] leading-[16.2px] text-muted">
        Selected size:
      </span>
      <span {...k(pdpName(vp, "SelectedSizeMeasurements"))} className={`text-right text-[12px] leading-[16.2px] text-muted ${desktop ? "shrink-0" : "min-w-0 flex-1"}`}>
        {selected?.detailIn ?? ""}
      </span>
    </div>
  );
}

/** Self-contained finish + size picker (reused by the quick-add modal). */
export function VariantPicker({
  variants,
  variantId,
  onVariant,
  size,
  onSize,
  onSizeGuide,
  vp = "desktop",
}: {
  variants: Variant[];
  variantId: string;
  onVariant: (id: string) => void;
  size: string | null;
  onSize: (label: string) => void;
  onSizeGuide?: () => void;
  vp?: Vp;
}) {
  const v = variants.find((x) => x.id === variantId) ?? variants[0];
  return (
    <div className="flex flex-col gap-[32px]">
      <FinishPicker vp={vp} variants={variants} variantId={variantId} onVariant={onVariant} />
      <SizeSection vp={vp} variant={v} size={size} onSize={onSize} onSizeGuide={onSizeGuide} />
    </div>
  );
}
