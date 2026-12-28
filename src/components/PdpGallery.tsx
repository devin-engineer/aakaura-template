"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { GalleryLightbox } from "./pdp/GalleryLightbox";
import { ChevronLeft, ChevronRight, SparkleIcon } from "./icons";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { ImageRef } from "@/lib/types";

const FADE = "absolute inset-0 z-[1] transition-opacity duration-[160ms] ease-[ease-out]";
const HOW_TO_STYLE =
  "absolute bottom-[12px] z-[6] inline-flex items-center justify-center rounded-[16px] border border-card bg-card/80 p-[6px_16px_6px_12px] font-[450] text-muted shadow-[0_4px_16px_rgba(0,0,0,0.12)] backdrop-blur-[2px] transition-opacity duration-200 ease-[ease] hover:opacity-[.92] active:opacity-[.85]";
const STRIP_NAV =
  "pointer-events-auto absolute top-1/2 z-10 inline-flex size-[32px] flex-none -translate-y-1/2 items-center justify-center rounded-[50%] bg-card/80 text-ink transition-[background] duration-200 ease-[ease]";

const toStyle = () => document.getElementById("style")?.scrollIntoView({ behavior: "smooth", block: "start" });

/**
 * KSHM `ProductGallery` ("side_row_double" / "peek_arrows").
 * Desktop: rows of [large image | two stacked thumbs] for images 1–3 and 4–6, every other row mirrored.
 * Mobile: swipe strip of 86%-wide slides with arrows. Any image opens the fullscreen viewer.
 * The "How To Style" pill on the first image scrolls to the styling section (`#style`); `note` is the
 * caption tag on the third image.
 */
export function PdpGallery({ images, title, note }: { images: ImageRef[]; title: string; note?: string }) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const rows: ImageRef[][] = [];
  for (let i = 0; i < images.length; i += 3) rows.push(images.slice(i, i + 3));
  const active = Math.min(slide, images.length - 1);

  const scrollTo = (i: number) => {
    const el = track.current;
    const target = el?.children[i] as HTMLElement | undefined;
    if (el && target) el.scrollTo({ left: target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2, behavior: "smooth" });
  };
  const alt = (i: number) => (i === 0 ? title : `${title} image ${i + 1}`);
  const caption = (cls: string, text: string) => (
    <span {...k("ProductGallery.GalleryCaptionTagEl")} className={`absolute bottom-[12px] right-0 inline-flex items-center rounded-[4px_0_0_4px] bg-card/50 p-[4px_12px] backdrop-blur-[2px] ${cls}`}>
      <span className="text-muted">{text}</span>
    </span>
  );

  return (
    <>
      {/* mobile strip */}
      <div {...k("ProductGallery.GalleryMobileWrapperEl")} className="relative w-full overflow-hidden lg:hidden">
        <div {...k("ProductGallery.GalleryMobileImageEl")} className="pointer-events-none absolute inset-0 z-[6]">
          {active > 0 && (
            <button {...k("ProductGallery.GalleryFullscreenNavEl")} type="button" aria-label="Previous image" onClick={() => scrollTo(active - 1)} className={`${STRIP_NAV} left-[8px]`}>
              <ChevronLeft size={14} strokeWidth={2} className="shrink-0 object-contain" />
            </button>
          )}
          {active < images.length - 1 && (
            <button {...k("ProductGallery.GalleryFullscreenNavEl")} type="button" aria-label="Next image" onClick={() => scrollTo(active + 1)} className={`${STRIP_NAV} right-[8px]`}>
              <ChevronRight size={14} strokeWidth={2} className="shrink-0 object-contain" />
            </button>
          )}
        </div>
        <div
          {...k("ProductGallery.GalleryMobileTrackEl")}
          ref={track}
          role="region"
          aria-label={`${title} images`}
          onScroll={(e) => {
            const el = e.currentTarget;
            const step = (el.children[0] as HTMLElement).offsetWidth + 4;
            setSlide(Math.round(el.scrollLeft / step));
          }}
          className="no-scrollbar relative flex snap-x snap-mandatory items-start gap-[4px] overflow-x-auto overflow-y-hidden overscroll-x-contain before:flex-[0_0_16px] before:self-stretch before:content-[''] after:flex-[0_0_16px] after:self-stretch after:content-['']"
        >
          {images.map((img, i) => (
            <div
              key={i}
              {...k("ProductGallery.GalleryMobileSlideEl")}
              className="relative w-[86%] min-w-[86%] max-w-[86%] flex-[0_0_86%] snap-center snap-always overflow-hidden bg-ink/10 first:rounded-l-[12px] last:rounded-r-[12px]"
            >
              <button {...k("ProductGallery.GalleryMobileImageEl")} type="button" aria-label={`View image ${i + 1}`} onClick={() => setLightbox(i)} className="relative z-[1] mx-auto block aspect-[350/494] w-full">
                <div {...k("ProductGallery.GalleryFadeLayerEl")} className={FADE}>
                  <Image src={imageUrl(img, 800, 1130)} alt={alt(i)} fill loading={i < 2 ? "eager" : "lazy"} sizes="(min-width:1024px) 1px, 86vw" className="max-w-none object-cover" />
                </div>
              </button>
              {i === 0 && (
                <button {...k("ProductGallery.GalleryHowToStyleBtnEl")} type="button" aria-label="How To Style" onClick={toStyle} className={`${HOW_TO_STYLE} right-[10px] h-[28px] gap-[4px] text-[12px] leading-[15px]`}>
                  <span {...k("ProductGallery.GalleryHowToStyleBtnIconEl")} className="inline-flex size-[14px] flex-none">
                    <SparkleIcon className="size-full object-contain" />
                  </span>
                  <span>How To Style</span>
                </button>
              )}
              {note && i === 2 && caption("pointer-events-none z-[7] text-[11px] leading-[14.85px]", note)}
            </div>
          ))}
        </div>
      </div>

      {/* desktop rows */}
      <div {...k("ProductGallery.GalleryGridStackEl")} className="hidden w-fit max-w-full flex-col gap-[1.25vw] lg:flex">
        {rows.map((row, r) => (
          <div key={r} {...k("ProductGallery.GalleryGridEl")} className={`flex w-fit max-w-full items-start gap-[1.25vw] ${r % 2 ? "flex-row-reverse" : "flex-row"}`}>
            <div {...k("ProductGallery.GalleryMainSlotEl")} className="relative aspect-[398/563] w-[31.09375vw] max-w-full flex-none overflow-hidden rounded-[12px] bg-ink/10 before:hidden before:pb-[141%] before:content-['']">
              <button {...k("ProductGallery.GalleryMainImageEl")} type="button" aria-label={`View image ${r * 3 + 1}`} onClick={() => setLightbox(r * 3)} className="absolute inset-0 size-full">
                <div {...k("ProductGallery.GalleryFadeLayerEl")} className={FADE}>
                  <Image src={imageUrl(row[0], 900, 1273)} alt={alt(r * 3)} fill loading={r === 0 ? "eager" : "lazy"} sizes="(min-width:1024px) 32vw, 1px" className="max-w-none object-cover" />
                </div>
              </button>
              {r === 0 && (
                <button
                  {...k("ProductGallery.GalleryHowToStyleBtnEl")}
                  type="button"
                  aria-label="How To Style"
                  onClick={toStyle}
                  className={`${HOW_TO_STYLE} left-1/2 h-[32px] min-w-[133px] -translate-x-1/2 gap-[8px] text-[14px] leading-[18px]`}
                >
                  <span {...k("ProductGallery.GalleryHowToStyleBtnIconEl")} className="inline-flex size-[16px] flex-none">
                    <SparkleIcon className="size-full object-contain" />
                  </span>
                  <span>How To Style</span>
                </button>
              )}
            </div>
            {row.length > 1 && (
              <div {...k("ProductGallery.GalleryThumbRowEl")} className="flex w-[17.65625vw] max-w-full flex-none flex-col gap-[1.25vw]">
                {row.slice(1).map((img, t) => {
                  const idx = r * 3 + t + 1;
                  return (
                    <button
                      key={idx}
                      {...k("ProductGallery.GalleryThumbSlotEl")}
                      type="button"
                      aria-label={`View image ${idx + 1}`}
                      onClick={() => setLightbox(idx)}
                      className="relative aspect-[226/275] w-full overflow-hidden rounded-[12px] border-2 border-transparent bg-ink/10 transition-[border-color] duration-200 ease-[ease] before:hidden before:pb-[141%] before:content-[''] hover:border-accent/40"
                    >
                      <div {...k("ProductGallery.GalleryThumbImageEl")} className="absolute inset-0">
                        <div {...k("ProductGallery.GalleryFadeLayerEl")} className={FADE}>
                          <Image src={imageUrl(img, 520, 633)} alt={alt(idx)} fill sizes="(min-width:1024px) 18vw, 1px" className="max-w-none object-cover" />
                        </div>
                      </div>
                      {note && idx === 2 && caption("z-[4] text-[12px] leading-[16.2px]", note)}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {lightbox !== null && <GalleryLightbox images={images} title={title} start={lightbox} onClose={() => setLightbox(null)} />}
    </>
  );
}
