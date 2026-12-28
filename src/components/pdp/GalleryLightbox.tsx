"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Overlay } from "../Overlay";
import { ChevronLeft, ChevronRight, CloseIcon } from "../icons";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { ImageRef } from "@/lib/types";

const DESKTOP = "(min-width: 1024px)";
const subscribeDesktop = (onChange: () => void) => {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

const NAV =
  "pointer-events-auto absolute top-1/2 z-10 inline-flex size-[40px] flex-none -translate-y-1/2 items-center justify-center rounded-[50%] bg-card/80 text-ink transition-[background] duration-200 ease-[ease]";

/**
 * KSHM `ProductGallery` fullscreen viewer, mounted only while open (as KSHM does): near-black backdrop
 * fading in, a container scaling in, close, counter, previous / next and a sliding track that loops
 * through a cloned slide at each end. Desktop shows each image contained in the viewport; mobile shows
 * a full-width 350:494 frame with the arrows centred on it. `start` is the image it opens on.
 */
export function GalleryLightbox({ images, title, start, onClose }: { images: ImageRef[]; title: string; start: number; onClose: () => void }) {
  const n = images.length;
  const desktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );
  // Track position: 0 is the clone of the last image, 1…n the images, n + 1 the clone of the first.
  const [{ pos, animate }, setView] = useState({ pos: start + 1, animate: true });
  const current = (((pos - 1) % n) + n) % n;
  const swipe = useRef<number | null>(null);

  const go = (dir: 1 | -1) => setView((v) => ({ pos: ((((v.pos - 1) % n) + n) % n) + 1 + dir, animate: true }));
  // After sliding onto a clone, jump to the real slide without a transition.
  const settle = () => setView((v) => (v.pos < 1 || v.pos > n ? { pos: v.pos < 1 ? n : 1, animate: false } : v));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `go` only reads state through the updater
  }, [n]);

  const slides = [images[n - 1], ...images, images[0]];
  const prev = (
    <button {...k("ProductGallery.GalleryFullscreenNavEl")} type="button" aria-label="Previous image" onClick={() => go(-1)} className={`${NAV} left-[10px]`}>
      <ChevronLeft size={18} strokeWidth={2} className="shrink-0 object-contain" />
    </button>
  );
  const next = (
    <button {...k("ProductGallery.GalleryFullscreenNavEl")} type="button" aria-label="Next image" onClick={() => go(1)} className={`${NAV} right-[10px]`}>
      <ChevronRight size={18} strokeWidth={2} className="shrink-0 object-contain" />
    </button>
  );

  return (
    <Overlay
      open
      onClose={onClose}
      label={`${title} image viewer`}
      placement="full"
      backdropClassName="!z-[9999] flex items-stretch justify-stretch !bg-ink/[.93] !transition-none animate-[pdp-gallery-fade_320ms_cubic-bezier(0,0,0.2,1)_forwards]"
      className="!z-[9999] !flex-row touch-none items-center justify-center overflow-hidden !bg-transparent !shadow-none !transition-none animate-[pdp-gallery-zoom_320ms_cubic-bezier(0,0,0.2,1)_forwards]"
      kPanel="ProductGallery.GalleryFullscreenContainerEl"
    >
      <button
        {...k("ProductGallery.GalleryFullscreenCloseEl")}
        type="button"
        aria-label="Close gallery"
        onClick={onClose}
        className="absolute right-[20px] top-[16px] z-10 inline-flex items-center justify-center rounded-[50%] bg-card/[.14] p-[8px] text-cream transition-[background] duration-200 ease-[ease] hover:bg-card/[.28]"
      >
        <CloseIcon strokeWidth={2} className="size-[12px] lg:size-[14px]" />
      </button>
      <div
        {...k("ProductGallery.GalleryFullscreenCounterEl")}
        aria-live="polite"
        className="pointer-events-none absolute left-1/2 top-[20px] z-10 -translate-x-1/2 rounded-[20px] bg-ink/35 p-[4px_14px] text-[13px] leading-[17px] tracking-[0.6px] text-cream/85"
      >
        {current + 1} / {n}
      </div>
      {n > 1 &&
        (desktop ? (
          <>
            {prev}
            {next}
          </>
        ) : (
          <div {...k("ProductGallery.GalleryMobileImageEl")} className="pointer-events-none absolute inset-x-0 top-1/2 z-10 aspect-[350/494] -translate-y-1/2">
            {prev}
            {next}
          </div>
        ))}
      <div
        {...k("ProductGallery.GalleryFullscreenTrackEl")}
        className={`absolute left-0 top-0 flex h-full will-change-transform ${animate ? "transition-transform duration-[350ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" : ""}`}
        style={{ transform: `translateX(${-pos * 100}vw)` }}
        onTransitionEnd={(e) => e.target === e.currentTarget && settle()}
        onPointerDown={(e) => (swipe.current = e.clientX)}
        onPointerUp={(e) => {
          const dx = swipe.current === null ? 0 : e.clientX - swipe.current;
          swipe.current = null;
          if (Math.abs(dx) > 40 && n > 1) go(dx < 0 ? 1 : -1);
        }}
        onPointerCancel={() => (swipe.current = null)}
      >
        {slides.map((img, i) => {
          const clone = i === 0 || i === n + 1;
          const image = (
            <Image
              src={imageUrl(img, 1600, 2000)}
              alt={clone ? "" : `${title} image ${i}`}
              fill
              sizes="100vw"
              loading={i === pos ? "eager" : "lazy"}
              draggable={false}
              className={desktop ? "max-w-none object-contain" : "max-w-none object-cover"}
            />
          );
          const frame = desktop ? (
            image
          ) : (
            <div {...k("ProductGallery.GalleryMobileImageEl")} className="relative z-[1] mx-auto aspect-[350/494] w-full">
              {image}
            </div>
          );
          return (
            <div key={i} {...k("ProductGallery.GalleryFullscreenSlideEl")} aria-hidden={i !== pos} className="relative flex h-full w-screen flex-[0_0_100vw] items-center justify-center">
              {!desktop && i === pos ? (
                <div {...k("ProductGallery.GalleryFullscreenZoomLayerEl")} className="absolute inset-0 flex origin-center translate-x-0 translate-y-0 scale-100 items-center justify-center transition-none will-change-transform">
                  {frame}
                </div>
              ) : (
                frame
              )}
            </div>
          );
        })}
      </div>
    </Overlay>
  );
}
