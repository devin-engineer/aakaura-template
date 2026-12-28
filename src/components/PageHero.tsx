import type { ReactNode } from "react";
import { k } from "@/lib/parity";
import { imageUrl } from "@/lib/format";
import type { ImageRef } from "@/lib/types";
import listing from "@/data/listing.json";

type Props = {
  /** Accepted for the collection pages (their cover image); the listing hero is a gradient band like KSHM's. */
  image?: ImageRef;
  /** Kicker line above the headline (KSHM: "Bestsellers"). */
  eyebrow?: string;
  lines: [string, string];
  /** Accepted for the collection pages: optional small line under the headline. */
  sub?: string;
  /** Accepted for the collection pages. */
  height?: "md" | "lg";
  /** Visible page title in the breadcrumb bar (desktop h1 / mobile breadcrumb). */
  title?: string;
  /** Hero gradient skin: "warm" (Shop All) or "deep" (Bestsellers). */
  tone?: "warm" | "deep";
  /** Decorative motif artwork tiled behind the headline. */
  motif?: ImageRef;
  /** KSHM dims the first headline line to 60% on Shop All. */
  dimLead?: boolean;
  /** Category cards row overlapping the hero's bottom edge. */
  cards?: ReactNode;
};

const NOISE = `url("${listing.noise}")`;

/**
 * KSHM listing hero: full-bleed gradient band that slides 70px under the header (rounded bottom
 * corners, noise + highlight layers, motif row at 87% and a centred two-line headline at 55%).
 * Desktop and mobile render separate component trees; the category cards row sits inside the stack.
 */
export function PageHero({ eyebrow, lines, sub, title, tone = "warm", motif, dimLead, cards }: Props) {
  const deep = tone === "deep";
  const gradient = deep ? "bg-gradient-to-b from-sand to-ink" : "bg-gradient-to-b from-cream to-accent";
  const motifBg = motif ? `url(${imageUrl(motif, 400, 400)})` : undefined;
  // KSHM centres the motif row at 87% and the headline at 55% (mobile 45%); Bestsellers uses 95% / 50%.
  const motifTop = deep ? "top-[95%]" : "top-[87%]";

  return (
    <div
      {...k("PageHeroShellDesktop.TopStackDesktopEl|PageHeroShellMobile.TopStackMobileEl")}
      className="relative mx-auto flex w-full flex-col items-center max-lg:items-stretch"
    >
      {title && (
        <h1
          {...k("PageHeroShellDesktop.BreadcrumbBarDesktopEl")}
          className="pointer-events-none absolute left-0 right-0 top-0 z-[5] w-full px-[30px] py-[10px] text-[14px] font-[450] leading-[16.8px] text-ink max-lg:hidden"
        >
          {title}
        </h1>
      )}
      {title && (
        <div {...k("PageHeroShellMobile.BreadcrumbBarMobileEl")} className="absolute left-0 right-0 top-0 z-[3] p-[10px_16px] lg:hidden">
          <nav {...k("PageHeroShellMobile.BreadcrumbNavMobileEl")} aria-label="Breadcrumb" className="text-center leading-[18.9px]">
            <span {...k("PageHeroShellMobile.BreadcrumbCurrentMobileEl")} className="inline text-[14px] font-medium leading-[18.9px] text-ink">
              {title}
            </span>
          </nav>
        </div>
      )}

      <div
        {...k("PageHeroShellDesktop.HeroShellDesktopEl|PageHeroShellMobile.HeroShellMobileEl")}
        className={`relative isolate z-[1] -mt-[70px] min-h-[520px] w-full flex-none overflow-hidden rounded-b-[12px] pt-[100px] lg:rounded-b-[20px] ${gradient}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 rounded-b-[12px] mix-blend-soft-light max-lg:hidden lg:rounded-b-[20px]"
          style={{ backgroundImage: NOISE, backgroundRepeat: "repeat", backgroundSize: "160px 160px" }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 rounded-b-[12px] lg:hidden"
          style={{
            backgroundImage:
              "radial-gradient(82% 54% at 50% 8%, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0) 68%), linear-gradient(rgba(255,255,255,0.06) 0%, rgba(34,48,16,0.04) 100%)",
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 rounded-b-[12px] lg:hidden"
          style={{ backgroundImage: NOISE, backgroundRepeat: "repeat", backgroundSize: "160px 160px" }}
        />

        <div
          {...k("PageHeroShellDesktop.HeroContentDesktopEl|PageHeroShellMobile.HeroContentMobileEl")}
          className="relative z-[1] min-h-[380px] w-full max-lg:absolute max-lg:inset-0 max-lg:min-h-0"
        >
          {/* Motifs */}
          <div
            {...k("ShopAllHeroMotifs.HeroMotifDesktopRowEl")}
            className={`pointer-events-none absolute left-1/2 ${motifTop} z-[1] hidden max-h-[420px] w-[min(92vw,1100px)] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 select-none flex-row items-center justify-center gap-[13px] lg:flex`}
          >
            {[200, 280, 200].map((s, i) => (
              <div
                key={i}
                {...k("ShopAllHeroMotifs.HeroMotifTileEl")}
                className="shrink-0 bg-contain bg-center bg-no-repeat opacity-15"
                style={{ width: s, height: s, backgroundImage: motifBg }}
              />
            ))}
          </div>
          <div
            {...k("ShopAllHeroMotifs.HeroMotifMobileRowEl")}
            className={`pointer-events-none absolute left-1/2 ${motifTop} z-[1] flex w-[min(calc(100%-24px),320px)] -translate-x-1/2 -translate-y-1/2 select-none flex-row items-center justify-center gap-[8px] lg:hidden`}
          >
            <div
              {...k("ShopAllHeroMotifs.HeroMotifTileEl")}
              className="shrink-0 bg-contain bg-center bg-no-repeat opacity-15"
              style={{ width: 280, height: 280, backgroundImage: motifBg }}
            />
          </div>

          {/* Headline — desktop */}
          <div
            {...k("ShopAllTopDesktop.HeadlineRowEl")}
            className={`pointer-events-none absolute left-1/2 ${deep ? "top-1/2" : "top-[55%]"} z-[2] flex max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[9px] text-center max-lg:hidden`}
          >
            {eyebrow && (
              <p {...k("ShopAllHeroKicker.ShopAllHeroKickerEl")} className="m-0 text-[18px] font-normal leading-[24.3px] uppercase text-cream/70">
                {eyebrow}
              </p>
            )}
            <div {...k("ShopAllTopDesktop.HeadlineLineRowEl")} className="flex flex-wrap items-baseline justify-center gap-[16px] text-center">
              <div {...k("ShopAllTopDesktop.HeadlineTextEl")} className={`text-[52px] font-[425] leading-[62.4px] text-cream ${dimLead ? "opacity-60" : ""}`}>
                {lines[0]}
              </div>
              <div {...k("ShopAllTopDesktop.HeadlineHindiEl")} className="font-display text-[52px] font-[450] leading-[62.4px] text-cream">
                {lines[1]}
              </div>
            </div>
            {sub && <p className="m-0 max-w-[520px] text-[16px] leading-[1.4] text-cream/80">{sub}</p>}
          </div>

          {/* Headline — mobile */}
          <div
            {...k("ShopAllTopMobile.HeadlineStackMobileEl")}
            className={`pointer-events-none absolute left-1/2 ${deep ? "top-1/2" : "top-[45%]"} z-[2] flex w-max -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[16px] text-center lg:hidden`}
          >
            {eyebrow && (
              <p {...k("ShopAllHeroKicker.ShopAllHeroKickerEl")} className="m-0 text-[14px] font-normal leading-[18.9px] uppercase text-cream/70">
                {eyebrow}
              </p>
            )}
            <div {...k("ShopAllTopMobile.HeadlineLineMobileEl")} className="flex w-max flex-col items-center gap-[16px] text-center">
              <div {...k("ShopAllTopMobile.HeadlineTextMobileEl")} className={`whitespace-nowrap text-[32px] font-[425] leading-[38.4px] text-cream ${dimLead ? "opacity-60" : ""}`}>
                {lines[0]}
              </div>
              <div {...k("ShopAllTopMobile.HeadlineHindiMobileEl")} className="whitespace-nowrap font-display text-[34px] font-[450] leading-[40.8px] text-cream">
                {lines[1]}
              </div>
            </div>
            {sub && <p className="m-0 max-w-[300px] text-[14px] leading-[1.4] text-cream/80">{sub}</p>}
          </div>
        </div>
      </div>

      {cards}
    </div>
  );
}
