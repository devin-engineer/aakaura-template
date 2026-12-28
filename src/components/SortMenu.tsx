"use client";

import { useEffect, useRef, useState } from "react";
import { Overlay } from "./Overlay";
import { CheckIcon, ChevronDown, CloseIcon, SortIcon } from "./icons";
import { k } from "@/lib/parity";
import type { SortKey } from "@/lib/types";

type Props = {
  value: SortKey;
  options: { key: SortKey; label: string }[];
  onChange: (k: SortKey) => void;
  /** "desktop": inline popover under the toolbar control; "mobile": icon button opening a bottom sheet. */
  variant?: "desktop" | "mobile";
};

/**
 * KSHM sort control. Desktop: "Sort by:" control with a 246px popover (role=dialog "Sort options").
 * Mobile: 16px icon button opening a bottom sheet titled "Sort by" with pressed option rows.
 */
export function SortMenu({ value, options, onChange, variant = "desktop" }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || variant !== "desktop") return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, variant]);

  const choose = (key: SortKey) => {
    onChange(key);
    setOpen(false);
  };

  if (variant === "mobile") {
    return (
      <>
        <button
          {...k("ShopAllProductGrid-mobile.ShopAllToolbarControlEl")}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Sort by"
          onClick={() => setOpen(true)}
          className="flex min-h-[20px] items-center gap-[8px] text-center text-[14px] font-[450] leading-[18.9px] text-ink"
        >
          <span {...k("ShopAllProductGrid-mobile.ShopAllToolbarIconBtnEl")} className="flex size-[16px] flex-none items-center justify-center">
            <SortIcon size={16} />
          </span>
        </button>
        <Overlay
          open={open}
          onClose={() => setOpen(false)}
          label="Sort by"
          placement="bottom"
          mobile="bottom"
          kPanel={open ? "ShopAllProductGrid-mobile.ShopAllMobileFilterSheetEl" : undefined}
          kBackdrop={open ? "ShopAllProductGrid-mobile.ShopAllMobileFilterBackdropEl" : undefined}
          className="w-full rounded-t-[12px] border border-line bg-card lg:hidden"
        >
          <div {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterHeaderEl")} className="flex min-h-[64px] flex-none items-center justify-between gap-[10px] p-[10px_15px_10px_20px]">
            <h2 {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterTitleEl")} className="m-0 p-0 text-[20px] font-medium leading-[24px] text-ink">
              Sort by
            </h2>
            <button
              {...k("ShopAllProductGrid-mobile.ShopAllMobileFilterCloseBtnEl")}
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-[8px] p-[5px] text-ink hover:bg-ink/[.06]"
            >
              <CloseIcon size={12} />
            </button>
          </div>
          <div {...k("ShopAllProductGrid-mobile.ShopAllMobileSortOptionListEl")} className="flex flex-none flex-col items-stretch px-0 pb-[24px] pt-[8px]">
            {options.map((o) => (
              <button
                key={o.key}
                {...k("ShopAllProductGrid-mobile.ShopAllMobileSortOptionBtnEl")}
                type="button"
                aria-pressed={o.key === value}
                onClick={() => choose(o.key)}
                className="flex w-full flex-none items-center justify-between gap-[16px] p-[14px_20px] text-left text-[14px] leading-[18.9px] text-ink"
              >
                <span>
                  {o.label.includes(": ") ? (
                    <>
                      {o.label.split(": ")[0]}:{" "}
                      <span {...k("ShopAllProductGrid-mobile.ShopAllMobileSortOptionStrongEl")} className="inline font-medium">
                        {o.label.split(": ")[1]}
                      </span>
                    </>
                  ) : (
                    o.label
                  )}
                </span>
                <span {...k("ShopAllProductGrid-mobile.ShopAllMobileSortOptionCheckSlotEl")} className="flex size-[20px] flex-none items-center justify-center">
                  {o.key === value && <CheckIcon size={16} className="text-accent" />}
                </span>
              </button>
            ))}
          </div>
        </Overlay>
      </>
    );
  }

  return (
    <div ref={ref} {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2SortClusterEl")} className="relative flex min-w-0 items-center">
      <button
        {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2ControlEl")}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-[20px] items-center gap-[8px] text-center text-[14px] font-normal leading-[18.9px] text-ink"
      >
        <span {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2IconEl")} className="inline-flex size-[16px] flex-none items-center justify-center">
          <SortIcon size={16} />
        </span>
        <span {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2SortTextPairEl")} className="inline-flex min-w-0 items-center gap-[8px]">
          <span {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2SortLabelEl")} className="whitespace-nowrap text-center text-[14px] font-normal leading-[18.9px] text-ink">
            Sort by:
          </span>
        </span>
        <span {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2CaretEl")} className="inline-flex size-[16px] flex-none items-center justify-center">
          <ChevronDown size={16} />
        </span>
      </button>
      {open && (
        <div
          {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2SortPanelEl")}
          role="dialog"
          aria-label="Sort options"
          className="absolute left-0 top-[calc(100%+8px)] z-[30] w-[246px] rounded-[8px] border border-line bg-card py-[12px] shadow-[0_4px_16px_rgba(0,0,0,0.12)]"
        >
          {options.map((o) => (
            <button
              key={o.key}
              {...k("ShopAllProductGrid-toolbar-v2.ShopAllToolbarV2SortOptionEl")}
              type="button"
              onClick={() => choose(o.key)}
              className="flex w-full items-center justify-between p-[10px_14px] text-left text-[14px] leading-[18.9px] text-ink hover:bg-ink/[.04]"
            >
              <span>{o.label}</span>
              <span className="flex size-[16px] flex-none items-center justify-center" style={{ opacity: o.key === value ? 1 : 0 }}>
                <CheckIcon size={16} className="text-accent" />
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
