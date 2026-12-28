"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { HeroScrollButton } from "./HeroScrollButton";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { ImageRef } from "@/lib/types";

const kk = (name: string) => k(`HeroSectionSlider-desktop.${name}|HeroSectionSlider-mobile.${name}`);
const subscribeScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

/**
 * KSHM `PdpProductHero`: full-viewport lifestyle image under the ticker and header, built as a
 * single-slide `HeroSectionSlider` (same nesting as the reference's one-slide swiper), with the
 * "Scroll to product" control. Once the page scrolls, the hero's bottom corners round (as KSHM's do).
 * KSHM's mobile hero also plays a Lottie illustration in `PdpHeroBackdropEl`; the layer is kept empty here.
 */
export function Hero({ image, target }: { image: ImageRef; target: string }) {
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 0,
    () => false,
  );
  return (
    <div {...k("PdpProductHero-desktop.PdpHeroFrameEl|PdpProductHero-mobile.PdpHeroFrameEl")} className="relative">
      <section {...k("HeroSectionSlider-root.HeroSectionSliderRootEl")} className={`relative z-[2] max-w-full overflow-hidden bg-cream/30 ${scrolled ? "rounded-[0_0_20px_20px]" : ""}`}>
        <section {...kk("SliderSectionEl")} className="relative z-[2] w-full max-w-full">
          <div className="relative z-[1] min-h-[100svh]">
            <div className="relative z-[1] flex min-h-[100svh] translate-x-0 transition-transform duration-0 ease-[ease]">
              <div className="relative min-h-[100svh] w-full flex-none transition-transform duration-0 ease-[ease]">
                <div {...kk("SlideEl")} className="relative min-h-[100svh] w-full max-w-full overflow-hidden">
                  <div {...k("HomeSliderSlideImage.HeroImageStackEl")} className="absolute inset-0 z-[2]">
                    <span {...k("HomeSliderSlideImage.HeroSlideImageMarkEl")} className="absolute inset-0 block">
                      <Image src={imageUrl(image, 1920, 1200)} alt="" fill preload sizes="100vw" className="max-w-none object-cover object-center" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>
      <div {...k("PdpProductHero-mobile.PdpHeroBackdropEl")} className="pointer-events-none absolute left-1/2 top-1/2 z-[2] size-full -translate-x-1/2 -translate-y-1/2 lg:hidden" aria-hidden="true">
        <div className="pointer-events-none size-full" />
      </div>
      <HeroScrollButton target={target} />
    </div>
  );
}
