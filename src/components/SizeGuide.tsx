"use client";

import Image from "next/image";
import { useState } from "react";
import { Overlay } from "./Overlay";
import { CloseIcon } from "./icons";
import info from "@/data/pdp/info.json";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { ImageRef, SizeOption } from "@/lib/types";

const D = "PdpSizeGuideModal-desktop";
const M = "PdpSizeGuideModal-mobile";
const C = "PdpSizeGuideModal-content";

/** Split an Aakaura dimension string (`12" × 12"`) into the table's Width / Height / Depth cells. */
function dimParts(detail: string) {
  const parts = detail.split("×").map((s) => s.trim()).filter(Boolean);
  return [parts[0] ?? "—", parts[1] ?? "—", parts[2] ?? "—"];
}

/**
 * KSHM size guide: centred modal on desktop (634 wide, fixed 580 high, radius 20, underline tabs),
 * bottom sheet on mobile (radius 12 top, 50px top padding). Tabs "Size Guide" / "How to measure",
 * IN / CM toggle, size table; "How to measure" shows the illustration + steps.
 */
export function SizeGuide({ open, onClose, title, sizes }: { open: boolean; onClose: () => void; title: string; sizes: SizeOption[]; category?: string }) {
  const [tab, setTab] = useState<"guide" | "measure">("guide");
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const close = () => {
    setTab("guide");
    setUnit("in");
    onClose();
  };
  const measure = info.sizeGuide.measure;
  const steps = measure.steps;
  const columns = info.sizeGuide.columns;

  const tabs = (
    <div {...k(`${D}.PdpSizeGuideTabsBlockWrapEl|${M}.PdpSizeGuideTabsBlockWrapEl`)} className="px-[20px] pt-[50px] lg:pt-[20px]">
      <div {...k(`${D}.PdpSizeGuideTabsBlockEl|${M}.PdpSizeGuideTabsBlockEl`)} className="flex flex-col items-center gap-[2px]">
        <div {...k(`${D}.PdpSizeGuideTabsRowEl|${M}.PdpSizeGuideTabsRowEl`)} className="flex w-full shrink-0 items-center gap-[12px] overflow-auto lg:gap-[32px]">
          {(
            [
              ["guide", "Size Guide"],
              ["measure", "How to measure"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              {...k(`${D}.PdpSizeGuideTabBtnEl|${M}.PdpSizeGuideTabBtnEl`)}
              type="button"
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
              className="flex shrink-0 flex-col items-center gap-[8px] text-center text-[13.333px] first:ml-auto last:mr-auto"
            >
              <span {...k(`${D}.PdpSizeGuideTabLabelWrapEl|${M}.PdpSizeGuideTabLabelWrapEl`)} className="flex h-[40px] items-center justify-center px-[6px] lg:px-[8px]">
                <span
                  {...k(`${D}.PdpSizeGuideTabLabelEl|${M}.PdpSizeGuideTabLabelEl`)}
                  className={`whitespace-nowrap text-center font-[500] ${tab === key ? "text-ink" : "text-ink/40"} text-[16px] leading-[19.2px] lg:text-[20px] lg:leading-[24px]`}
                >
                  {label}
                </span>
              </span>
              <span
                {...k(`${D}.PdpSizeGuideTabUnderlineEl|${M}.PdpSizeGuideTabUnderlineEl`)}
                className={`h-[2px] w-[30px] shrink-0 rounded-t-[1px] bg-accent ${tab === key ? "" : "opacity-0"}`}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
        <div {...k(`${D}.PdpSizeGuideHeaderRuleEl|${M}.PdpSizeGuideHeaderRuleEl`)} className="shrink-0 self-stretch border-t border-line" aria-hidden="true" />
      </div>
    </div>
  );

  const measureStep = (s: (typeof steps)[number], i: number, mobile: boolean) => (
    <div key={s.name} {...k(`${mobile ? M : C}.PdpSizeGuideMeasureStepEl`)} className="flex flex-col gap-[8px]">
      <div {...k(`${mobile ? M : C}.PdpSizeGuideMeasureStepTitleEl`)} className="flex items-center gap-[8px]">
        <span {...k(`${mobile ? M : C}.PdpSizeGuideMeasureStepLetterEl`)} className="shrink-0 text-[16px] font-[500] leading-[19.2px] text-ink">
          {String.fromCharCode(65 + i)}.
        </span>
        <span {...k(`${mobile ? M : C}.PdpSizeGuideMeasureStepNameEl`)} className="text-[16px] font-[500] leading-[19.2px] text-ink">
          {s.name}
        </span>
      </div>
      <p {...k(`${mobile ? M : C}.PdpSizeGuideMeasureStepBodyEl`)} className={`text-ink ${mobile ? "text-[14px] leading-[18.9px]" : "text-[12px] leading-[16.2px]"}`}>
        {s.body}
      </p>
    </div>
  );

  return (
    <Overlay
      open={open}
      onClose={close}
      label={`${title} size guide`}
      placement="center"
      mobile="bottom"
      kPanel={`${D}.PdpSizeGuidePanelEl|${M}.PdpSizeGuidePanelEl`}
      className="items-stretch overflow-hidden max-lg:max-h-[100dvh] max-lg:rounded-t-[12px] max-lg:rounded-b-none max-lg:border max-lg:border-b-0 max-lg:border-line max-lg:shadow-none lg:!h-[580px] lg:!max-h-[calc(100dvh-200px)] lg:w-[min(634px,100%)] lg:rounded-[20px] lg:shadow-none"
    >
      <div {...k(`${D}.PdpSizeGuideHeaderEl|${M}.PdpSizeGuideHeaderEl`)} className="relative flex shrink-0 flex-col items-stretch">
        <button
          {...k(`${D}.PdpSizeGuideCloseBtnEl|${M}.PdpSizeGuideCloseBtnEl`)}
          type="button"
          onClick={close}
          aria-label="Close size guide"
          className="absolute right-[20px] top-[22px] z-[1] flex size-[12px] items-center justify-center text-ink lg:size-[14px]"
        >
          <CloseIcon size={14} className="size-[12px] lg:size-[14px]" />
        </button>
        {tabs}
      </div>
      <div {...k(`${D}.PdpSizeGuideBodyEl|${M}.PdpSizeGuideBodyEl`)} className="flex flex-auto flex-col items-center gap-[24px] overflow-y-auto overflow-x-hidden px-[20px] pb-[64px] pt-[24px] lg:overflow-auto lg:pb-[28px]">
        {tab === "guide" ? (
          <>
            <div {...k(`${C}.PdpSizeGuideIntroEl|${M}.PdpSizeGuideIntroEl`)} className="flex w-full max-w-full flex-col items-center gap-[8px]">
              <h2 {...k(`${C}.PdpSizeGuideProductTitleEl|${M}.PdpSizeGuideProductTitleEl`)} className="text-center text-[16px] font-[450] leading-[21.6px] text-ink">
                {title}
              </h2>
              <p {...k(`${C}.PdpSizeGuideProductSubTitleEl|${M}.PdpSizeGuideProductSubTitleEl`)} className="text-center text-[12px] leading-[16.2px] text-muted">
                {info.sizeGuide.subtitle}
              </p>
            </div>
            <div {...k(`${C}.PdpSizeGuideChartSectionEl|${M}.PdpSizeGuideChartSectionEl`)} className="flex w-full flex-col items-center gap-[24px]">
              <div {...k(`${C}.PdpSizeGuideUnitToggleEl|${M}.PdpSizeGuideUnitToggleEl`)} role="group" aria-label="Measurement unit" className="flex items-stretch overflow-hidden rounded-[14px] border border-line">
                {(
                  [
                    ["in", "IN"],
                    ["cm", "CM"],
                  ] as const
                ).map(([u, label]) => (
                  <button
                    key={u}
                    {...k(`${C}.PdpSizeGuideUnitBtnEl|${M}.PdpSizeGuideUnitBtnEl`)}
                    type="button"
                    aria-pressed={unit === u}
                    onClick={() => setUnit(u)}
                    className={`flex h-[26px] w-[75px] flex-1 basis-1/2 items-center justify-center p-[10px] text-[12px] text-center ${
                      unit === u ? "bg-ink font-[500] leading-[14.4px] text-surface" : "font-[400] leading-[16.2px] text-ink"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div {...k(`${C}.PdpSizeGuideTableWrapEl|${M}.PdpSizeGuideTableWrapEl`)} className="flex w-full flex-col overflow-hidden rounded-[12px]">
                <div {...k(`${C}.PdpSizeGuideTableHeaderRowEl|${M}.PdpSizeGuideTableHeaderRowEl`)} className="grid grid-cols-[70px_repeat(3,minmax(0,1fr))] items-center lg:grid-cols-4">
                  {["Size", ...columns].map((h) => (
                    <div key={h} {...k(`${C}.PdpSizeGuideTableHeaderCellEl|${M}.PdpSizeGuideTableHeaderCellEl`)} className="flex min-h-[32px] items-center justify-center p-[10px_4px] text-[12px] font-[500] leading-[14.4px] text-ink lg:p-[10px] lg:text-[14px] lg:leading-[16.8px]">
                      {h}
                    </div>
                  ))}
                </div>
                <div {...k(`${C}.PdpSizeGuideTableHeaderRuleEl|${M}.PdpSizeGuideTableHeaderRuleEl`)} className="border-t border-sand" aria-hidden="true" />
                <div {...k(`${C}.PdpSizeGuideTableBodyEl|${M}.PdpSizeGuideTableBodyEl`)} className="flex flex-col">
                  {sizes.map((s) => {
                    const cells = dimParts(unit === "in" ? s.detailIn : s.detailCm);
                    return (
                      <div key={s.label} {...k(`${C}.PdpSizeGuideTableGroupEl|${M}.PdpSizeGuideTableGroupEl`)} className="flex flex-col border-b border-dashed border-ink/20">
                        <div {...k(`${C}.PdpSizeGuideTableGroupRowEl|${M}.PdpSizeGuideTableGroupRowEl`)} className="grid grid-cols-[70px_minmax(0,1fr)] items-stretch lg:grid-cols-[148.5px_minmax(0,1fr)]">
                          <div {...k(`${C}.PdpSizeGuideSizeLabelCellEl|${M}.PdpSizeGuideSizeLabelCellEl`)} className="flex min-h-[48px] items-center justify-center p-[10px_4px] text-[12px] leading-[16.2px] text-ink lg:p-[10px] lg:text-[14px] lg:leading-[18.9px]">
                            {s.label}
                          </div>
                          <div {...k(`${C}.PdpSizeGuideSubRowsEl|${M}.PdpSizeGuideSubRowsEl`)} className="flex flex-col">
                            <div {...k(`${C}.PdpSizeGuideSubRowEl|${M}.PdpSizeGuideSubRowEl`)} className="grid grid-cols-3 items-stretch">
                              {cells.map((c, i) => (
                                <div
                                  key={i}
                                  {...k(`${C}.PdpSizeGuideDataCellEl|${M}.PdpSizeGuideDataCellEl`)}
                                  className={`flex min-h-[48px] items-center justify-center p-[10px_4px] text-[12px] leading-[16.2px] text-ink lg:p-[10px] lg:text-[14px] lg:leading-[18.9px] ${i === 1 ? "bg-ink/[.03]" : ""}`}
                                >
                                  {c}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Desktop: illustration left, intro + steps right */}
            <div {...k(`${C}.PdpSizeGuideMeasureLayoutEl`)} className="hidden w-full items-end justify-between gap-[16px] lg:flex">
              <div {...k(`${C}.PdpSizeGuideMeasureIllustrationEl`)} className="relative min-h-[380px] max-w-[289px] flex-[0_1_289px] overflow-hidden rounded-[12px] border border-line bg-cream/30">
                <Image {...k(`${C}.PdpSizeGuideMeasureImageEl`)} src={imageUrl(measure.image as ImageRef, 600, 800)} alt={measure.alt} fill sizes="289px" className="object-contain object-[50%_0%]" />
              </div>
              <div {...k(`${C}.PdpSizeGuideMeasureCopyEl`)} className="flex flex-1 basis-[289px] flex-col justify-between gap-[24px] self-stretch py-[12px]">
                <p {...k(`${C}.PdpSizeGuideMeasureIntroEl`)} className="text-[12px] leading-[16.2px] text-muted">
                  {measure.intro}
                </p>
                <div {...k(`${C}.PdpSizeGuideMeasureStepsEl`)} className="flex flex-col gap-[32px]">
                  {steps.map((s, i) => measureStep(s, i, false))}
                </div>
              </div>
            </div>
            {/* Mobile: stacked */}
            <div {...k(`${M}.PdpSizeGuideMeasureStackEl`)} className="flex w-full flex-col items-stretch gap-[24px] lg:hidden">
              <p {...k(`${M}.PdpSizeGuideMeasureIntroEl`)} className="text-[14px] leading-[18.9px] text-muted">
                {measure.intro}
              </p>
              <div {...k(`${M}.PdpSizeGuideMeasureIllustrationBlockEl`)} className="flex flex-col gap-[16px]">
                <div {...k(`${M}.PdpSizeGuideMeasureIllustrationEl`)} className="relative min-h-[460px] overflow-hidden rounded-[12px] border border-line bg-cream/30">
                  <Image {...k(`${M}.PdpSizeGuideMeasureImageEl`)} src={imageUrl(measure.image as ImageRef, 700, 920)} alt={measure.alt} fill sizes="348px" className="object-contain object-[50%_0%]" />
                </div>
              </div>
              <div {...k(`${M}.PdpSizeGuideMeasureStepsEl`)} className="flex flex-col gap-[32px]">
                {steps.map((s, i) => measureStep(s, i, true))}
              </div>
            </div>
          </>
        )}
      </div>
    </Overlay>
  );
}
