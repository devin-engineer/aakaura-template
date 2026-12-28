import Image from "next/image";
import type { CSSProperties } from "react";
import { GLOW_BEFORE, GRAIN_BEFORE, GRAIN_SVG } from "@/components/about/grain";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import aboutPage from "@/data/pages/about.json";
import content from "@/data/content.json";

/** KSHM AboutUsHero: image hero shell + overlapping intro card. */
export function AboutHero() {
  const { hero } = aboutPage;
  return (
    <section {...k("AboutUsHero.AboutUsHeroSectionEl")} aria-label={hero.label} className="w-full">
      <div {...k("AboutUsHeroDesktop.AboutUsTopStackDesktopEl")} className="relative mx-auto hidden w-full flex-col items-center lg:flex">
        <div
          {...k("AboutUsHeroDesktop.AboutUsHeroShellDesktopEl")}
          style={{ backgroundImage: `url("${imageUrl(hero.desktop, 1800, 900)}")`, "--grain": GRAIN_SVG } as CSSProperties}
          className={`relative z-[1] min-h-[620px] w-full flex-none overflow-hidden isolate rounded-b-[20px] bg-ink bg-cover bg-center bg-no-repeat pt-[100px] [margin-top:-70px] ${GRAIN_BEFORE}`}
        >
          <div {...k("AboutUsHeroDesktop.AboutUsHeroContentDesktopEl")} className="relative flex min-h-[520px] w-full items-end justify-center" />
        </div>
      </div>
      <div {...k("AboutUsHeroMobile.AboutUsTopStackMobileEl")} className="relative mx-auto flex w-full flex-col items-stretch lg:hidden">
        <div {...k("AboutUsHeroMobile.AboutUsHeroShellMobileEl")} className={`relative min-h-[620px] w-full flex-none overflow-hidden isolate rounded-b-[12px] bg-ink pt-[100px] [margin-top:-70px] ${GLOW_BEFORE}`}>
          <div {...k("PageHeroShellMobile.HeroContentMobileEl")} className="absolute inset-0 z-[1] w-full">
            <div {...k("PageHeroShellMobile.HeroRackImageMobileEl")} className="pointer-events-none absolute inset-0 z-0 size-full">
              <Image src={imageUrl(hero.mobile, 800, 1300)} alt="" fill sizes="(min-width:1024px) 1px, 100vw" className="max-w-none object-cover" />
            </div>
          </div>
        </div>
      </div>
      <div {...k("AboutUsHero.HeroIntroWrapEl")} className="relative z-[2] mx-auto mt-[-80px] w-full max-w-[1106px] px-[16px] lg:px-[30px]">
        <div {...k("AboutUsHero.HeroIntroCardEl")} className="rounded-[24px] border border-card/70 p-[12px]">
          <div {...k("AboutUsHero.HeroIntroInnerEl")} className="flex flex-col items-center gap-[24px] rounded-[20px] bg-card px-[33px] py-[48px] text-center lg:px-[120px] lg:pb-[52px] lg:pt-[48px]">
            <p {...k("AboutUsHero.HeroIntroTextEl")} className="m-0 max-w-[783px] text-[16px] leading-[1.45] text-ink lg:text-[18px]">
              {content.about.manifesto}
              <br />
              <br />
              {hero.intro[0]} <i>{hero.intro[1]}</i>
              {hero.intro[2]}
            </p>
            <p {...k("AboutUsHero.HeroIntroTextEl")} className="m-0 max-w-[783px] text-[16px] leading-[1.45] text-ink lg:text-[18px]">
              <span className="font-[500]">{hero.tagline}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
