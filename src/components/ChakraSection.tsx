"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SpotlightCard } from "./SpotlightCard";
import { Price } from "./Price";
import { imageUrl } from "@/lib/format";
import { ArrowRight, HeartIcon } from "./icons";
import { useStore } from "./StoreProvider";
import { k } from "@/lib/parity";
import { colors } from "@/theme/tokens";
import type { Chakra, ListingItem } from "@/lib/types";
import content from "@/data/home/chakra-section.json";

const glyphs = content.glyphs as Record<string, string>;

function ChakraMark({ color }: { color: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ color }}>
      <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="2.2" fill="currentColor" />
    </svg>
  );
}

function GlyphMask({ slug }: { slug: string }) {
  const url = glyphs[slug];
  return (
    <div {...k("ChakraGlyph.ChakraGlyphMarkEl")} className="block size-full min-h-[120px] min-w-[120px]">
      <div
        {...k("ChakraGlyph.ChakraGlyphMaskEl")}
        className="block size-full min-h-[120px] min-w-[120px] bg-contain bg-center bg-no-repeat opacity-[.06] [filter:brightness(0)]"
        style={url ? { backgroundImage: `url("${url}")` } : undefined}
      />
    </div>
  );
}

function Swatches({ chakras, active, onPick }: { chakras: Chakra[]; active: string; onPick: (slug: string) => void }) {
  return (
    <div {...k("RootChakraSwatches.SwatchesRootEl")} role="group" aria-label="Chakra colour" className="flex w-fit max-w-full items-center justify-start gap-[12px]">
      {chakras.map((x, n) => {
        const on = x.slug === active;
        return (
          <button
            key={x.slug}
            {...k("RootChakraSwatches.SwatchItemEl")}
            type="button"
            aria-label={`${x.name} (${n + 1} of ${chakras.length})`}
            aria-pressed={on}
            onClick={() => onPick(x.slug)}
            className="shrink-0 cursor-pointer rounded-[50%] border-0 bg-transparent p-0 leading-[0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span
              {...k("RootChakraSwatches.SwatchDotEl")}
              className="block size-[32px] rounded-[50%] border border-ink/20"
              style={{ background: x.color, boxShadow: on ? `0 0 0 2px ${colors.card}, 0 0 0 3px ${colors.ink}` : undefined }}
            />
          </button>
        );
      })}
    </div>
  );
}

function Cta({ slug, mobile, label }: { slug: string; mobile: boolean; label: string }) {
  return (
    <Link
      {...k("Buttons.CtaButtonEl")}
      href={`/collections?chakra=${slug}`}
      className="flex items-center justify-center gap-[8px] rounded-[24px] border-[0.7px] border-ink p-[10px_20px_10px_24px] text-ink transition-[background-color,border-color,color] duration-200 ease-[ease]"
    >
      <span className={`inline-flex items-center leading-[120%] ${mobile ? "text-[16px] font-normal tracking-[0.32px]" : "text-[18px] font-[450]"}`}>{label}</span>
      <ArrowRight size={16} className="h-[14px] w-[16px]" />
    </Link>
  );
}

function DesktopPill({ color }: { color: string }) {
  return (
    <div
      {...k("ProductRatingPill.RcRatingPillEl")}
      className="absolute bottom-[12px] left-[12px] inline-flex h-[28px] items-center rounded-[4px] bg-card/80 p-[6px_10px_6px_8px]"
    >
      <div {...k("ProductRatingPill.RcRatingRowEl")} className="inline-flex items-center gap-[6px]">
        <span {...k("ProductRatingPill.RcChakraBadgeMarkEl")} className="inline-flex size-4 items-center justify-center">
          <ChakraMark color={color} />
        </span>
      </div>
    </div>
  );
}

function MobileCard({ item, color }: { item: ListingItem; color: string }) {
  const { isWished, toggleWish } = useStore();
  const wished = isWished(item.handle);
  return (
    <Link {...k("RootChakraMobileCard.CardLink")} href={item.href} className="block w-full text-ink no-underline">
      <article {...k("RootChakraMobileCard.Card")} role="group" aria-label={item.title} className="flex h-fit w-full min-w-0 flex-col overflow-hidden bg-card">
        <div {...k("RootChakraMobileCard.ImageWrap")} className="relative aspect-[170/240] w-full overflow-hidden rounded-[6px]">
          <Image
            {...k("RootChakraMobileCard.Image")}
            src={imageUrl(item.primaryImage, 600, 848)}
            alt={item.title}
            width={600}
            height={848}
            sizes="(min-width:1024px) 25vw, 50vw"
            className="block size-full object-cover object-center"
          />
          <button
            {...k("RootChakraMobileCard.HeartBtn")}
            type="button"
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wished}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWish({ handle: item.handle, variantId: item.variantId });
            }}
            className="absolute right-[8px] top-[8px] z-[2] flex size-[24px] items-center justify-center rounded-[4px] border-0 bg-card/30 p-[4px] backdrop-blur-[4px] md:size-[32px] md:p-[6px]"
          >
            <HeartIcon size={16} filled={wished} className={wished ? "text-accent" : ""} />
          </button>
        </div>
        <div {...k("RootChakraMobileCard.Body")} className="flex flex-col gap-[8px] p-[4px]">
          <div {...k("ProductRatingPill.RcMobileRatingRowEl")} className="inline-flex items-center gap-[4px]">
            <span {...k("ProductRatingPill.RcChakraBadgeMarkEl")} className="inline-flex size-[14px] items-center justify-center">
              <ChakraMark color={color} />
            </span>
          </div>
          <div {...k("RootChakraMobileCard.TitleRow")} className="flex w-full flex-col items-start gap-[6px]">
            <h3 {...k("RootChakraMobileCard.Title")} className="m-0 w-full min-w-0 truncate text-[15px] font-medium leading-[20.25px] text-ink">
              {item.title}
            </h3>
            <p {...k("RootChakraMobileCard.Subtitle")} className="m-0 w-full min-w-0 truncate text-[14px] font-[450] leading-[18.9px] text-ink/50">
              {item.subtitle}
            </p>
            <span {...k("RootChakraMobileCard.Price")} className="shrink-0 whitespace-nowrap text-[16px] font-normal leading-[21.6px] text-ink">
              <Price value={item.price} todo={item.priceTodo} />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

/**
 * KSHM "Color of Chakras" section: a 7-swatch picker; the active chakra's colour drives the top
 * accent bar and glyph, its name/line/CTA and its two product cards.
 * Desktop: left column (swatches + glyph + copy + CTA) beside a right-aligned 2-card rail.
 * Mobile: centred header, 2-card white grid, swatches, CTA.
 */
export function ChakraSection({ chakras, itemsByChakra }: { chakras: Chakra[]; itemsByChakra: Record<string, ListingItem[]> }) {
  const [active, setActive] = useState(chakras[0]?.slug ?? "");
  const c = chakras.find((x) => x.slug === active) ?? chakras[0];
  if (!c) return null;
  const items = (itemsByChakra[c.slug] ?? []).slice(0, 2);
  const pill = <DesktopPill color={c.color} />;

  return (
    <section {...k("RootChakraSection.RootEl")} aria-label="Chakra section" className="w-full">
      <div {...k("RootChakra-desktop.DesktopRootEl")} aria-label="Chakra section (desktop)" className="hidden w-full justify-center bg-ink/[.03] lg:flex">
        <div {...k("RootChakra-desktop.DesktopInnerEl")} className="relative w-full px-[30px] py-[40px]">
          <div {...k("RootChakra-desktop.DesktopTopAccentEl")} className="absolute left-[32px] top-0 h-[6px] w-[296px] rounded-[3px]" style={{ background: c.color }} />
          <p
            {...k("RootChakra-desktop.DesktopWatermarkEl")}
            aria-hidden="true"
            className="pointer-events-none absolute left-[30px] top-[-5px] m-0 select-none text-[48px] font-semibold leading-[120%] text-ink/5"
          >
            {content.watermark}
          </p>
          <div {...k("RootChakra-wide.WideMainRowEl")} className="flex w-full min-w-0 items-end justify-between gap-[20px]">
            <div {...k("RootChakra-desktop.WideLeftColEl")} className="flex w-[296px] max-w-full shrink-0 flex-col-reverse items-start gap-0">
              <div {...k("RootChakra-wide.WideSwatchesWrapEl")} className="no-scrollbar mt-[40px] w-fit max-w-full shrink-0">
                <Swatches chakras={chakras} active={c.slug} onPick={setActive} />
              </div>
              <div {...k("RootChakra-wide.WideCopyColumnEl")} className="flex w-full min-w-0 flex-col items-start gap-[29px] break-words">
                <div {...k("RootChakra-wide.WideGlyphWrapEl")} className="size-[120px] shrink-0">
                  <GlyphMask slug={c.slug} />
                </div>
                <div {...k("RootChakra-wide.WideMiddleStackEl")} className="flex w-full min-w-0 flex-col items-start gap-[30px]">
                  <div {...k("RootChakra-wide.WideTitleStackEl")} className="flex w-full min-w-0 flex-col items-start gap-[12px]">
                    <h2 {...k("RootChakra-desktop.DesktopHeadingEl")} className="m-0 text-[32px] font-[425] leading-[120%] text-ink">
                      {c.name}
                    </h2>
                    <p {...k("RootChakra-desktop.DesktopDescriptionEl")} className="m-0 text-[18px] font-normal leading-[135%] text-muted">
                      {c.line}
                    </p>
                  </div>
                  <Cta slug={c.slug} mobile={false} label={content.ctaLabel} />
                </div>
              </div>
            </div>

            <div {...k("section-desktop.DesktopCardsAreaEl")} className="relative z-[1] flex min-w-0 flex-1 items-stretch">
              <div {...k("carousel-desktop.CardSizingViewportEl")} className="relative flex min-h-full min-w-0 flex-[1_1_0%] items-end justify-end">
                <div {...k("carousel-desktop.CarouselTrackEl")} className="flex min-h-full items-start justify-end gap-[12px] rounded-[12px] bg-card">
                  {items.map((it) => (
                    <div
                      key={it.key}
                      {...k("carousel-desktop.CarouselSlideEl")}
                      className="flex shrink-0 basis-[329.487px] snap-start items-stretch self-stretch"
                    >
                      <SpotlightCard item={it} sizes="(min-width:1024px) 25vw, 50vw" pill={pill} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div {...k("RootChakra-mobile.MobileRootEl")} aria-label="Chakra section (mobile)" className="w-full bg-ink/[.03] lg:hidden">
        <div {...k("RootChakra-mobile.MobileInnerEl")} className="relative p-[50px_20px_40px]">
          <div {...k("RootChakra-mobile.MobileTopAccentEl")} className="absolute left-[calc(50%-82px)] top-0 h-[6px] w-[163px] rounded-[3px]" style={{ background: c.color }} />
          <p
            {...k("RootChakra-mobile.MobileWatermarkEl")}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[-7px] m-0 select-none self-center text-center text-[40px] font-medium leading-[110%] text-ink/[.04]"
          >
            {content.watermark}
          </p>
          <div {...k("RootChakra-mobile.MobileGlyphBackdropEl")} className="pointer-events-none absolute left-1/2 top-[77px] z-0 size-[120px] -translate-x-1/2">
            <GlyphMask slug={c.slug} />
          </div>
          <div {...k("RootChakra-mobile.MobileStackEl")} className="relative z-[1] flex w-full flex-col items-center gap-[30px]">
            <div {...k("RootChakra-mobile.MobileHeaderEl")} className="flex w-full max-w-[320px] flex-col items-center gap-[12px]">
              <h2 {...k("RootChakra-mobile.MobileHeadingEl")} className="m-0 w-full text-center text-[28px] font-[425] leading-[110%] text-ink">
                {c.name}
              </h2>
              <p {...k("RootChakra-mobile.MobileDescriptionEl")} className="m-0 min-h-[44px] w-full text-center text-[16px] font-normal leading-[135%] text-muted">
                {c.line}
              </p>
            </div>
            <div {...k("RootChakra-mobile.MobileProductsSwatchesWrapperEl")} className="flex w-full flex-col items-center gap-[24px]">
              <div {...k("RootChakra-mobile.MobileProductsGridEl")} className="grid w-full max-w-[400px] grid-cols-2 gap-[10px] rounded-[12px] bg-card p-[8px_8px_12px]">
                {items.map((it) => (
                  <MobileCard key={it.key} item={it} color={c.color} />
                ))}
              </div>
              <div {...k("RootChakra-mobile.MobileSwatchesWrapEl")} className="no-scrollbar flex w-full min-w-0 justify-center">
                <Swatches chakras={chakras} active={c.slug} onPick={setActive} />
              </div>
            </div>
            <Cta slug={c.slug} mobile label={content.ctaLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}
