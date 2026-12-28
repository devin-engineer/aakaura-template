import Image from "next/image";
import Link from "next/link";
import { CategoryCardsSlider, type CategoryCardItem } from "./CategoryCardsSlider";
import { k } from "@/lib/parity";
import { imageUrl } from "@/lib/format";
import type { Collection, ImageRef } from "@/lib/types";
import category from "@/data/category.json";

type Props = { collection: Collection; cards: CategoryCardItem[]; motif?: ImageRef };

const NOISE = { backgroundImage: `url("${category.noise}")`, backgroundSize: "160px 160px" };
/** KSHM paints sage → green under the artwork; the same top-to-bottom geometry in Aakaura roles keeps the cream tagline legible. */
const TINT = "pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-sand/10 to-ink/50";

function Crumbs({ name, vp }: { name: string; vp: "Desktop" | "Mobile" }) {
  const d = vp === "Desktop";
  return (
    <nav
      {...k(`CategoryHero-${d ? "desktop" : "mobile"}.CategoryHeroBreadcrumbNav${vp}El`)}
      aria-label="Breadcrumb"
      className={d ? "flex items-center gap-[8px]" : "m-0 flex flex-wrap items-center justify-center gap-[8px] text-center"}
    >
      <Link
        {...k(`CategoryHero-${d ? "desktop" : "mobile"}.CategoryHeroBreadcrumbLink${vp}El`)}
        href="/collections"
        className={d ? "py-[4px] text-[12px] leading-[16.2px] text-ink" : "text-[14px] leading-[18.9px] text-ink"}
      >
        {category.copy.shopAll}
      </Link>
      <span {...k(`CategoryHero-${d ? "desktop" : "mobile"}.CategoryHeroBreadcrumbSep${vp}El`)} aria-hidden="true" className={`text-[12px] leading-[16.2px] text-ink ${d ? "py-[4px]" : ""}`}>
        /
      </span>
      <span
        {...k(`CategoryHero-${d ? "desktop" : "mobile"}.CategoryHeroBreadcrumbCurrent${vp}El`)}
        aria-current="page"
        className={d ? "py-[4px] text-[12px] font-[450] leading-[14.4px] text-ink" : "text-[14px] font-[450] leading-[16.8px] text-ink"}
      >
        {name}
      </span>
    </nav>
  );
}

/**
 * KSHM `CategoryHero`: breadcrumb bar, the hero shell (artwork under a gradient, noise, motifs, pattern strip and
 * the two-part tagline) and the product cards strip overlapping its bottom edge. KSHM renders separate desktop and
 * mobile trees (the desktop one wrapped in a section, the mobile cards strip outside the top stack); so do we.
 */
export function CategoryHero({ collection, cards, motif }: Props) {
  const art = imageUrl(collection.hero, 1440, 520);
  const [lead, accent] = collection.tagline;
  const motifBg = motif ? { backgroundImage: `url(${imageUrl(motif, 280, 280)})` } : undefined;
  const motifTile = "pointer-events-none flex-none bg-contain bg-center bg-no-repeat";

  return (
    <>
      <section {...k("CategoryHero-desktop.CategoryHeroDarkSectionEl")} className="hidden w-full lg:block">
        <div {...k("PageHeroShellDesktop.TopStackDesktopEl")} className="relative flex flex-col items-center">
          <div {...k("PageHeroShellDesktop.BreadcrumbBarDesktopEl")} className="absolute inset-x-0 top-0 z-[5] px-[30px] py-[6px]">
            <Crumbs name={collection.name} vp="Desktop" />
          </div>
          <div
            {...k("PageHeroShellDesktop.HeroShellDesktopEl")}
            className="relative z-[1] -mt-[70px] min-h-[520px] w-full flex-none overflow-hidden rounded-b-[20px] bg-sand pt-[100px]"
          >
            <Image src={art} alt="" fill preload sizes="100vw" className="z-0 object-cover" />
            <span aria-hidden="true" className={TINT} />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 rounded-b-[20px] mix-blend-soft-light" style={NOISE} />
            <div {...k("PageHeroShellDesktop.HeroContentDesktopEl")} className="relative z-[1] min-h-[380px]">
              {motifBg && (
                <div
                  {...k("ShopAllHeroMotifs.HeroMotifDesktopRowEl")}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[85%] z-[1] flex max-h-[420px] w-[1100px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-[13px]"
                >
                  {[200, 280, 200].map((s, i) => (
                    <div key={i} {...k("ShopAllHeroMotifs.HeroMotifTileEl")} className={motifTile} style={{ ...motifBg, width: s, height: s }} />
                  ))}
                </div>
              )}
              <div
                {...k("CategoryHero-desktop.CategoryHeroHeroPatternDesktopEl")}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[min(52%,12.5rem)] opacity-[0.08]"
              />
              <div
                {...k("ShopAllTopDesktop.HeadlineRowEl")}
                className="pointer-events-none absolute left-1/2 top-[45%] z-[2] flex max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[9px]"
              >
                <div {...k("CategoryHero-desktop.CategoryHeroTaglineGroupDesktopEl")} className="flex w-max max-w-full flex-row items-baseline justify-center gap-[12px]">
                  <div {...k("CategoryHero-desktop.CategoryHeroHeadlineTextEl")} className="contents text-center">
                    <div {...k("CategoryHero-desktop.CategoryHeroTaglineLeadDesktopEl")} className="flex-none whitespace-nowrap text-center text-[52px] font-[425] leading-[62.4px] text-cream opacity-80">
                      {lead}
                    </div>
                    <div {...k("CategoryHero-desktop.CategoryHeroTaglineAccentLineDesktopEl")} className="flex-none whitespace-nowrap text-center font-display text-[52px] font-[450] leading-[62.4px] text-cream">
                      {accent}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div {...k("CategoryHero-desktop.CategoryHeroCardsScrollDesktopEl")} className="relative z-[6] -mt-[80px] mb-[40px] w-full">
            <CategoryCardsSlider label={collection.name} cards={cards} />
          </div>
        </div>
      </section>

      <div {...k("PageHeroShellMobile.TopStackMobileEl")} className="relative flex flex-col items-stretch lg:hidden">
        <div {...k("PageHeroShellMobile.BreadcrumbBarMobileEl")} className="absolute inset-x-0 top-0 z-[3] px-[16px] py-[10px]">
          <Crumbs name={collection.name} vp="Mobile" />
        </div>
        <div
          {...k("PageHeroShellMobile.HeroShellMobileEl")}
          className="relative -mt-[70px] min-h-[520px] flex-none overflow-hidden rounded-b-[12px] bg-sand pt-[100px]"
        >
          <Image src={art} alt="" fill preload sizes="100vw" className="z-0 object-cover" />
          <span aria-hidden="true" className={TINT} />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(82%_54%_at_50%_8%,rgba(255,255,255,0.24)_0%,rgba(255,255,255,0)_68%)]"
          />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 rounded-b-[12px] mix-blend-soft-light" style={NOISE} />
          <div {...k("PageHeroShellMobile.HeroContentMobileEl")} className="absolute inset-0 z-[1]">
            {motifBg && (
              <div
                {...k("ShopAllHeroMotifs.HeroMotifMobileRowEl")}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[85%] z-[1] flex w-[320px] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-[8px]"
              >
                <div {...k("ShopAllHeroMotifs.HeroMotifTileEl")} className={motifTile} style={{ ...motifBg, width: 280, height: 280 }} />
              </div>
            )}
            <div
              {...k("CategoryHero-mobile.CategoryHeroHeroPatternMobileEl")}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-1/2 z-[1] m-0 h-[11.25rem] w-[67.5rem] max-w-none -translate-x-1/2 opacity-20 brightness-0 invert"
            />
            <div
              {...k("ShopAllTopMobile.HeadlineStackMobileEl")}
              className="pointer-events-none absolute left-1/2 top-[45%] z-[2] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[16px]"
            >
              <div {...k("CategoryHero-mobile.CategoryHeroTaglineGroupMobileEl")} className="flex w-max max-w-full flex-col items-center gap-[16px]">
                <div {...k("CategoryHero-mobile.CategoryHeroHeadlineTextEl")} className="contents text-center">
                  <div {...k("CategoryHero-mobile.CategoryHeroTaglineLeadMobileEl")} className="flex-none text-center text-[32px] font-[425] leading-[38.4px] text-cream opacity-80">
                    {lead}
                  </div>
                  <div {...k("CategoryHero-mobile.CategoryHeroTaglineAccentLineMobileEl")} className="flex-none text-center font-display text-[34px] font-[450] leading-[40.8px] text-cream">
                    {accent}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div {...k("CategoryHero-mobile.CategoryHeroCardsScrollMobileEl")} className="relative z-[6] -mt-[80px] mb-[30px] w-full">
          <CategoryCardsSlider label={collection.name} cards={cards} />
        </div>
      </div>
    </>
  );
}
