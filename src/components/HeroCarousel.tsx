"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "./icons";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { ImageRef } from "@/lib/types";

export type HeroSlide = {
  title: string;
  desktop: ImageRef;
  mobile: ImageRef;
  href: string;
  cta: string;
  /** CTA colour on the banner artwork: "dark" ink text on a light banner, "light" white text on a dark one. */
  tone: "dark" | "light";
  /** whole-slide link for pointer users (the CTA stays the keyboard-reachable link) */
  fullLink: boolean;
  /** desktop CTA position in slide percentages (the mobile tree centres it at 9% from the bottom) */
  ctaLeft: string;
  ctaBottom: string;
};

const SLIDE_MS = 600;

const subscribeWide = (cb: () => void) => {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const subscribeHydrated = () => () => {};

/**
 * KSHM home hero (HeroSectionSlider): full-viewport looping slider under the floating header.
 * Slides move horizontally; the desktop tree shows pagination dots bottom-left and prev/next
 * bottom-right, the mobile tree centres prev/next at the bottom. Auto-advance pauses on
 * hover/focus and does not run under reduced motion; a horizontal swipe steps on touch.
 */
export function HeroCarousel({ slides, label = "Featured", interval = 5000, start = 0 }: { slides: HeroSlide[]; label?: string; interval?: number; start?: number }) {
  const n = slides.length;
  const [active, setActive] = useState(start);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [animating, setAnimating] = useState(false);
  const mounted = useSyncExternalStore(subscribeHydrated, () => true, () => false);
  const wide = useSyncExternalStore(subscribeWide, () => window.matchMedia("(min-width: 1024px)").matches, () => true);
  const touchX = useRef<number | null>(null);
  const root = useRef<HTMLDivElement>(null);

  // auto-advance only while the hero is on screen
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (animating || n < 2) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setActive((x) => (x + dir + n) % n);
        return;
      }
      setAnimating(true);
      setActive((x) => (x + dir + n) % n);
    },
    [animating, n],
  );

  // unlock after the slide transition has finished
  useEffect(() => {
    if (!animating) return;
    const t = setTimeout(() => setAnimating(false), SLIDE_MS + 20);
    return () => clearTimeout(t);
  }, [animating]);

  useEffect(() => {
    if (paused || !visible || animating || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => step(1), interval);
    return () => clearTimeout(t);
  }, [paused, visible, animating, active, interval, n, step]);

  return (
    <div {...k("HeroSection.HeroSectionRegionEl")} ref={root} className="relative mx-auto w-full max-w-full overflow-hidden bg-cream/30">
      <section {...k("HeroSectionSlider-root.HeroSectionSliderRootEl")} className="relative z-[2] w-full max-w-full overflow-hidden bg-cream/30">
        <section {...k("HeroSectionSlider-desktop.SliderSectionEl|HeroSectionSlider-mobile.SliderSectionEl")} className="relative z-[2] w-full max-w-full bg-cream/30">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label={label}
            className="relative z-[1] min-h-[100svh]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            onTouchStart={(e) => {
              touchX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const start = touchX.current;
              touchX.current = null;
              const end = e.changedTouches[0]?.clientX;
              if (start === null || end === undefined) return;
              const dx = end - start;
              if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            }}
          >
            <div
              className="relative z-[1] flex min-h-[100svh] w-full [transition-property:transform]"
              style={{ transform: `translateX(${-active * 100}%)`, transitionDuration: animating ? `${SLIDE_MS}ms` : "0s" }}
            >
              {slides.map((s, i) => {
                const current = i === active;
                // load the opening slide's banner immediately and the rest once the matching banner is known
                const eager = i === start || mounted;
                return (
                  <div key={i} className="relative min-h-[100svh] w-full flex-[0_0_auto] [transition-property:transform] lg:translate-x-0">
                    <div
                      {...k("HeroSectionSlider-desktop.SlideEl|HeroSectionSlider-mobile.SlideEl")}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${i + 1} of ${n}`}
                      aria-hidden={!current}
                      inert={!current}
                      className="relative min-h-[100svh] w-full max-w-full overflow-hidden bg-cream/30"
                    >
                      <div {...k("HomeSliderSlideImage.HeroImageStackEl")} className="absolute inset-0 z-[2] bg-cream/30">
                        {(!mounted || wide) && (
                          <span {...k("HomeSliderSlideImage.HeroSlideImageMarkEl")} className="absolute inset-0 hidden lg:block">
                            <Image src={imageUrl(s.desktop, 1440, 900)} alt={s.title} fill preload={i === start} loading={eager ? "eager" : "lazy"} sizes="100vw" className="object-cover" />
                          </span>
                        )}
                        {(!mounted || !wide) && (
                          <span {...k("HomeSliderSlideImage.HeroSlideImageMarkEl")} className="absolute inset-0 block lg:hidden">
                            <Image src={imageUrl(s.mobile, 390, 844)} alt={s.title} fill preload={i === start} loading={eager ? "eager" : "lazy"} sizes="100vw" className="object-cover" />
                          </span>
                        )}
                      </div>
                      {s.fullLink && (
                        <Link
                          {...k("HeroSectionSlider-desktop.SlideFullLinkEl")}
                          href={s.href}
                          aria-label={s.cta}
                          tabIndex={-1}
                          className="absolute inset-0 z-[4] text-white"
                        >
                          {" "}
                        </Link>
                      )}
                      <Link
                        {...k("HeroSectionSlider-desktop.SlideStackCtaEl")}
                        href={s.href}
                        className={`absolute bottom-[9%] left-1/2 z-[5] mt-[2px] inline-flex h-[56px] w-[149px] -translate-x-1/2 items-center justify-center gap-[10px] rounded-[26px_0px] border p-[10px_30px] text-[17px] font-medium leading-[21.76px] [transition:background_0.2s,opacity_0.2s,border_0.2s,color_0.2s] lg:bottom-[var(--cta-b)] lg:left-[var(--cta-l)] lg:w-[151px] lg:text-[18px] lg:leading-[23.04px] ${
                          s.tone === "dark"
                            ? "border-ink text-ink hover:border-ink hover:bg-ink hover:text-surface hover:opacity-[0.92]"
                            : "border-white text-white hover:border-white hover:bg-white hover:text-ink hover:opacity-[0.92]"
                        }`}
                        style={{ "--cta-l": s.ctaLeft, "--cta-b": s.ctaBottom } as CSSProperties}
                      >
                        {s.cta}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="absolute bottom-[18px] left-[28.8px] z-[14] hidden items-center gap-[8px] [transition:opacity_0.3s] lg:flex" aria-hidden="true">
              {slides.map((_, i) => (
                <span
                  key={i}
                  role="presentation"
                  className={`h-[6px] rounded-[999px] [transition:width_0.25s,background_0.2s] ${i === active ? "w-[20px] bg-ink" : "w-[6px] bg-ink/15"}`}
                />
              ))}
            </div>
          </div>
          <div
            {...k("HeroSectionSlider-desktop.SliderNavWrapEl|HeroSectionSlider-mobile.SliderNavWrapEl")}
            className="pointer-events-none absolute bottom-[calc(2%+env(safe-area-inset-bottom,0px))] left-1/2 z-[15] flex items-center justify-center gap-[10px] max-lg:-translate-x-1/2 lg:bottom-[9px] lg:left-auto lg:right-[28.8px] lg:justify-end"
          >
            <button
              {...k("HeroSectionSlider-desktop.SliderNavButtonEl|HeroSectionSlider-mobile.SliderNavButtonEl")}
              type="button"
              aria-label="Previous slide"
              onClick={() => step(-1)}
              className="pointer-events-auto flex size-[40px] shrink-0 items-center justify-center rounded-[999px] border border-ink/[.08] bg-card/70 text-ink shadow-[0_1px_2px_rgba(39,25,11,0.06)] [transition:background_0.2s,opacity_0.2s] hover:bg-card/90 disabled:cursor-not-allowed disabled:opacity-40 lg:size-[44px] lg:border-0 lg:bg-ink/[.06] lg:shadow-none lg:hover:bg-ink/10"
            >
              <ChevronLeft size={14} className="shrink-0 object-contain" />
            </button>
            <button
              {...k("HeroSectionSlider-desktop.SliderNavButtonEl|HeroSectionSlider-mobile.SliderNavButtonEl")}
              type="button"
              aria-label="Next slide"
              onClick={() => step(1)}
              className="pointer-events-auto flex size-[40px] shrink-0 items-center justify-center rounded-[999px] border border-ink/[.08] bg-card/70 text-ink shadow-[0_1px_2px_rgba(39,25,11,0.06)] [transition:background_0.2s,opacity_0.2s] hover:bg-card/90 disabled:cursor-not-allowed disabled:opacity-40 lg:size-[44px] lg:border-0 lg:bg-ink/[.06] lg:shadow-none lg:hover:bg-ink/10"
            >
              <ChevronRight size={14} className="shrink-0 object-contain" />
            </button>
          </div>
        </section>
      </section>
    </div>
  );
}
