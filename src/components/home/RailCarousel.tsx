"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ArrowRight, ChevronRight } from "@/components/icons";
import { k } from "@/lib/parity";
import type { ListingItem } from "@/lib/types";

export type RailContent = {
  label: string;
  carouselLabel: string;
  lead: string | null;
  accent: string;
  rest: string;
  subtitle: string;
  cta: { label: string; ariaLabel: string; href: string };
  thread: { id: string } | null;
};

/** KSHM `Buttons.CtaButtonEl`: outlined pill, "See All" label + arrow. */
function CtaButton({ cta }: { cta: RailContent["cta"] }) {
  return (
    <a
      {...k("Buttons.CtaButtonEl")}
      href={cta.href}
      aria-label={cta.ariaLabel}
      className="flex w-fit items-center justify-center gap-[8px] rounded-[24px] border border-ink p-[10px_20px_10px_24px] text-ink [transition:background-color_0.2s,border-color_0.2s,color_0.2s] hover:border-ink hover:bg-ink hover:text-surface"
    >
      <span className="flex items-center text-[16px] font-normal leading-[19.2px] tracking-[0.32px] lg:text-[18px] lg:font-[450] lg:leading-[21.6px] lg:tracking-normal">{cta.label}</span>
      <ArrowRight size={16} className="h-[14px] w-[16px]" />
    </a>
  );
}

/** The accent heading word: KSHM's serif display word. */
function HeadingWord({ word, label }: { word: string; label: string }) {
  return (
    <h2 {...k("section-desktop.Heading2El")} aria-label={label} className="m-0 max-w-full font-display text-[40px] font-normal leading-[48px] text-accent">
      {word}
    </h2>
  );
}

/** One home rail section: desktop tree (text column + carousel + nav button) and mobile tree (stacked + swipe rail). */
export function RailSection({ content, items }: { content: RailContent; items: ListingItem[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = viewport.current;
    if (!el) return;
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const next = () => {
    const el = viewport.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: el.clientWidth * 0.85, behavior: reduce ? "auto" : "smooth" });
  };

  const sectionLabel = content.lead ? `${content.lead} ${content.accent} ${content.rest}` : `${content.accent} ${content.rest}`;

  return (
    <section {...k("section-root.RootEl")} aria-label={sectionLabel} className="relative">
      {/* desktop */}
      <div {...k("section-desktop.DesktopRootEl")} aria-label={`${sectionLabel} (desktop)`} className="hidden w-full lg:block">
        <div {...k("section-desktop.SectionInnerEl")} className="relative flex w-full items-start gap-[60px] pb-[40px] pl-[30px] pr-0 pt-[40px]">
          {content.thread && (
            <Image {...k("section-desktop.ThreadSvgEl")} src={content.thread.id} alt="" aria-hidden="true" width={1440} height={319} unoptimized className="pointer-events-none absolute bottom-[50px] left-0 h-auto w-full" />
          )}
          <div {...k("section-desktop.TextBlockEl")} className="z-[2] flex w-[17.97%] shrink-0 flex-col items-start gap-[16px]">
            <div {...k(content.lead ? "section-desktop.MostLovedHeadingsWrapEl" : "section-desktop.FreshDropsHeadingsWrapEl")} className="flex w-full flex-col items-start gap-0">
              {content.lead ? (
                <>
                  <span {...k("section-desktop.Heading1El")} className="block w-full text-[40px] font-[425] leading-[48px] text-ink">
                    {content.lead}
                  </span>
                  <div {...k("section-desktop.HeadingFirstRowEl")} className="flex w-full flex-wrap items-baseline gap-[1.92px_5.6px]">
                    <HeadingWord word={content.accent} label={sectionLabel} />
                  </div>
                </>
              ) : (
                <HeadingWord word={content.accent} label={sectionLabel} />
              )}
              <p {...k("section-desktop.Heading3El")} className="m-0 w-full whitespace-pre-line text-[40px] font-[425] leading-[48px] text-ink">
                {content.rest}
              </p>
            </div>
            <p {...k(content.lead ? "section-desktop.SubtitleEl" : "section-desktop.FreshDropsSubtitleEl")} className="m-0 w-full text-[20px] font-normal leading-[27px] text-ink/60">
              {content.subtitle}
            </p>
            <CtaButton cta={content.cta} />
          </div>
          <div {...k("section-desktop.DesktopCardsAreaEl")} className="relative z-[1] flex min-w-0 flex-1 flex-row items-stretch">
            <div
              {...k("carousel-desktop.CarouselViewportEl")}
              ref={viewport}
              role="region"
              aria-label={content.carouselLabel}
              onScroll={update}
              className="no-scrollbar relative min-h-full min-w-0 flex-[1_1_0%] overflow-x-auto overflow-y-hidden scroll-smooth opacity-100 [container:most-loved-carousel-desktop_/_inline-size] [scrollbar-width:none] [transition:opacity_0.2s]"
            >
              <div {...k("carousel-desktop.CarouselTrackEl")} className="flex min-h-full flex-row items-start gap-[12px] after:min-h-px after:w-[20px] after:flex-[0_0_20px] after:self-stretch after:content-['']">
                {items.map((item, i) => (
                  <div
                    key={item.key}
                    {...k("carousel-desktop.CarouselSlideEl")}
                    className="flex min-w-0 flex-[0_0_calc(32.0513cqi-11.5385px)] items-stretch self-stretch [scroll-snap-align:start]"
                  >
                    <SpotlightCard item={item} preload={i < 3} />
                  </div>
                ))}
              </div>
            </div>
            <button
              {...k("CarouselNavButtons.NavButtonEl")}
              type="button"
              aria-label="Next"
              onClick={next}
              disabled={atEnd}
              className="absolute right-[52px] top-[37%] z-[4] flex size-[44px] items-center justify-center gap-[10px] rounded-[22px] bg-ink/[.06] p-[16px] text-ink disabled:hidden"
            >
              <ChevronRight size={20} className="size-[20px] shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* mobile */}
      <div {...k("section-mobile.MobileRootEl")} aria-label={`${sectionLabel} (mobile)`} className="block w-full md:hidden">
        <div {...k("section-mobile.SectionInnerEl")} className="relative flex w-full flex-col items-start gap-[30px] pb-[30px] pl-[20px] pr-[25px] pt-[40px]">
          {content.thread && (
            <Image {...k("section-mobile.ThreadSvgEl")} src={content.thread.id} alt="" aria-hidden="true" width={1440} height={319} unoptimized className="pointer-events-none absolute left-0 top-[140px] h-[100px] w-full origin-center scale-[-1]" />
          )}
          <div {...k("section-mobile.TextBlockEl")} className="z-[2] flex max-w-full shrink-0 flex-col items-start gap-[12px]">
            {content.lead ? (
              <div {...k("section-mobile.MostLovedMobileHeadingsColumnEl")} className="flex w-full flex-col items-start gap-0">
                <div {...k("section-mobile.MostLovedMobileHeading12RowEl")} className="flex w-full flex-wrap items-baseline gap-[8px]">
                  <span {...k("section-mobile.MostLovedMobileHeading1InRowEl")} className="block w-auto max-w-full shrink-0 text-[36px] font-[425] leading-[43.2px] text-ink">
                    {content.lead}
                  </span>
                  <h2 {...k("section-mobile.Heading2El")} aria-label={sectionLabel} className="m-0 max-w-full font-display text-[36px] font-normal leading-[43.2px] tracking-[0.02em] text-accent">
                    {content.accent}
                  </h2>
                </div>
                <p {...k("section-mobile.Heading3El")} className="m-0 w-full whitespace-pre-line text-[36px] font-[425] leading-[43.2px] text-ink">
                  {content.rest}
                </p>
              </div>
            ) : (
              <>
                <div {...k("section-mobile.FreshDropsHeadingFirstRowEl")} className="flex w-full flex-row flex-wrap items-baseline gap-[8px]">
                  <h2 {...k("section-mobile.Heading2El")} aria-label={sectionLabel} className="m-0 max-w-full font-display text-[36px] font-normal leading-[43.2px] tracking-[0.02em] text-accent">
                    {content.accent}
                  </h2>
                  <p {...k("section-mobile.FreshDropsHeading3InlineEl")} className="m-0 w-auto max-w-full text-[36px] font-[425] leading-[43.2px] text-ink">
                    {content.rest}
                  </p>
                </div>
              </>
            )}
            <p {...k(content.lead ? "section-mobile.SubtitleEl" : "section-mobile.FreshDropsSubtitleEl")} className="m-0 w-full text-[18px] font-normal leading-[24.3px] text-ink/60">
              {content.subtitle}
            </p>
          </div>
          <div {...k("carousel-mobile.MobileCardsAreaEl")} className="relative -mx-[20px] w-[calc(100%+40px)]">
            <div {...k("carousel-mobile.MobileViewportEl")} role="region" aria-label={content.carouselLabel} className="no-scrollbar w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth opacity-100 [transition:opacity_0.2s] motion-reduce:scroll-auto">
              <div {...k("carousel-mobile.MobileTrackEl")} className="relative flex min-h-full flex-row items-start gap-[14px] pb-[4px] pl-[20px] pr-0 after:min-h-px after:w-px after:flex-[0_0_1px] after:self-stretch after:content-['']">
                {items.map((item, i) => (
                  <div
                    key={item.key}
                    {...k("carousel-mobile.MobileSlideEl")}
                    className="w-[min(85vw,calc(100vw/1.2-14px))] max-w-[min(85vw,calc(100vw/1.2-14px))] shrink-0 self-stretch [scroll-snap-align:center] [scroll-snap-stop:always]"
                  >
                    <SpotlightCard item={item} preload={i === 0} sizes="85vw" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div {...k("Buttons.MobileCtaWrapEl")} className="flex w-full justify-center px-[clamp(16px,5vw,20px)] sm:hidden">
            <CtaButton cta={content.cta} />
          </div>
        </div>
      </div>
    </section>
  );
}
