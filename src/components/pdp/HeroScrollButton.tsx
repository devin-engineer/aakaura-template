"use client";

import { ChevronDown } from "../icons";
import { k } from "@/lib/parity";

/** KSHM `PdpHeroScrollButtonEl`: bobbing chevron at the foot of the PDP hero; scrolls to the buy section. */
export function HeroScrollButton({ target }: { target: string }) {
  return (
    <button
      {...k("PdpProductHero-desktop.PdpHeroScrollButtonEl|PdpProductHero-mobile.PdpHeroScrollButtonEl")}
      type="button"
      aria-label="Scroll to product"
      onClick={() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" })}
      className="absolute inset-x-0 bottom-[84px] z-[16] mx-auto my-[-48px] inline-flex w-max max-w-[calc(100%-32px)] animate-[pdp-gallery-bob_1.8s_cubic-bezier(0.22,1,0.36,1)_infinite] select-none flex-col items-center gap-[8px] p-[48px_40px] text-cream focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cream motion-reduce:animate-none lg:bottom-[48px]"
    >
      <ChevronDown
        {...k("PdpProductHero-desktop.PdpHeroArrowImgEl|PdpProductHero-mobile.PdpHeroArrowImgEl")}
        size={28}
        strokeWidth={2}
        className="pointer-events-none shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(31,36,23,0.45)]"
      />
    </button>
  );
}
