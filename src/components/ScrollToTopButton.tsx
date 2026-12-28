"use client";

import { useSyncExternalStore } from "react";
import { k } from "@/lib/parity";
import { ArrowUp } from "./icons";

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
};

/**
 * KSHM "Back to top": fixed round button on long pages (listing, PDP).
 * It appears after two viewports of scroll: KSHM's own threshold is not visible in the reference
 * captures, which only show it hidden up to 1.85 viewports.
 * A sticky bottom bar lifts it by setting `--sticky-bottom` on <html> (the PDP mobile buy bar does).
 */
export function ScrollToTopButton() {
  const shown = useSyncExternalStore(
    subscribe,
    () => window.scrollY > window.innerHeight * 2,
    () => false,
  );
  return (
    <button
      {...k("PdpScrollToTopButton-desktop.PdpScrollToTopBtnEl|PdpScrollToTopButton-mobile.PdpScrollToTopBtnEl")}
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0 })}
      className={`fixed bottom-[calc(20px+var(--sticky-bottom,env(safe-area-inset-bottom,0px)))] right-[20px] z-[60] flex size-[48px] items-center justify-center rounded-[24px] border border-cream bg-ink/75 text-cream shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-[opacity,visibility,bottom] duration-200 lg:bottom-[40px] lg:transition-[opacity,visibility] ${shown ? "" : "pointer-events-none invisible opacity-0"}`}
    >
      <ArrowUp size={20} />
    </button>
  );
}
