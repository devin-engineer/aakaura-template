"use client";

import { k } from "@/lib/parity";
import { useListingParams } from "./useListingParams";

/** KSHM `ShopAllGenderSwitch` (Male / Female) mapped to Product / Styled images; writes `?view=styled`. */
export function ViewSwitch() {
  const { params, update } = useListingParams();
  const styled = params.get("view") === "styled";
  const set = (on: boolean) => update((p) => (on ? p.set("view", "styled") : p.delete("view")));
  const label = "min-w-0 text-left transition-opacity duration-[180ms]";

  return (
    <div {...k("ShopAllGenderSwitch.ShopAllGenderSwitchEl")} className="inline-flex flex-none items-center gap-[8px] text-[14px] font-[450] leading-[18.9px] text-ink lg:font-normal">
      <button {...k("ShopAllGenderSwitch.ShopAllGenderSwitchLabelEl")} type="button" aria-pressed={!styled} onClick={() => set(false)} className={`${label} ${styled ? "opacity-40" : ""}`}>
        Product
      </button>
      <button
        {...k("ShopAllGenderSwitch.ShopAllGenderSwitchTrackEl")}
        type="button"
        role="switch"
        aria-checked={styled}
        aria-label="Show styled images"
        onClick={() => set(!styled)}
        className="relative inline-block h-[18px] w-[32px] flex-none rounded-[9px] bg-ink"
      >
        <span
          {...k("ShopAllGenderSwitch.ShopAllGenderSwitchThumbEl")}
          className={`absolute left-[2px] top-[2px] size-[14px] rounded-[50%] bg-card transition-transform duration-[180ms] ${styled ? "translate-x-[14px]" : ""}`}
        />
      </button>
      <button {...k("ShopAllGenderSwitch.ShopAllGenderSwitchLabelEl")} type="button" aria-pressed={styled} onClick={() => set(true)} className={`${label} ${styled ? "" : "opacity-40"}`}>
        Styled
      </button>
    </div>
  );
}
