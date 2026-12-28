import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Price } from "@/components/Price";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { Drop, ListingItem } from "@/lib/types";
import { GLOW_BEFORE, GRAIN_AFTER, GRAIN_BEFORE, GRAIN_SVG } from "@/components/about/grain";
import pages from "@/data/pages/drops.json";

type DropWithItem = Drop & { item: ListingItem | null };

const LINE = "bg-[repeating-linear-gradient(90deg,rgba(0,0,0,.2)_0,rgba(0,0,0,.2)_4px,transparent_4px,transparent_8px)]";
const SCRIM = "bg-[linear-gradient(rgba(0,0,0,0)_0%,rgba(12,12,12,.9)_100%)]";
const NUM = "bg-[linear-gradient(rgba(255,255,255,.6)_20.78%,rgba(255,255,255,.1)_79.22%)] bg-clip-text text-transparent";
const FRAME =
  "after:pointer-events-none after:absolute after:inset-0 after:z-[4] after:rounded-[inherit] after:p-[6px] after:content-[''] after:[background:linear-gradient(rgba(var(--tint),0.68)_0%,rgba(0,0,0,0.05)_100%)] after:[mask:linear-gradient(#fff_0_0)_content-box_exclude,linear-gradient(#fff_0_0)]";

function CardDesktop({ d }: { d: DropWithItem }) {
  const item = d.item;
  const tint = d.tint ?? "184, 116, 0";
  return (
    <article {...k("CuratedDropsPage-desktop.CuratedDropsCardBlockEl")} className="flex w-full min-w-0 flex-col items-start gap-[20px] [container-type:inline-size]">
      <div {...k("CuratedDropsPage-desktop.CuratedDropsTagsRowEl")} className="flex h-[32px] w-full shrink-0 items-center gap-0">
        <span {...k("CuratedDropsPage-desktop.CuratedDropsCategoryTagEl")} style={{ background: `rgb(${tint})` }} className="inline-flex h-[32px] flex-none items-center gap-[8px] rounded-[16px] px-[min(12px,2.8cqi)] py-[6px] text-[11px] font-[450] leading-[135%] text-white backdrop-blur-[2px]">
          {d.edit}
        </span>
        <div {...k("CuratedDropsPage-desktop.CuratedDropsTagsLineEl")} className={`relative h-px min-w-[8px] flex-1 ${LINE}`} />
        <span {...k("CuratedDropsPage-desktop.CuratedDropsStatusTagEl")} className={`inline-flex h-[32px] flex-none items-center gap-[8px] rounded-[16px] border border-line bg-card px-[min(12px,2.8cqi)] py-[6px] text-center text-[11px] font-[450] leading-[18px] backdrop-blur-[2px] ${d.status === "sold-out" ? "text-muted" : "text-ink"}`}>
          {pages.status[d.status]}
        </span>
      </div>
      {item && (
        <Link {...k("CuratedDropsPage-desktop.CuratedDropsCardLinkEl")} href={item.href} className="block w-full text-inherit no-underline">
          <div {...k("CuratedDropsPage-desktop.CuratedDropsCardImageWrapEl")} style={{ "--tint": tint } as CSSProperties} className={`relative flex aspect-[602/929] w-full shrink-0 flex-col overflow-hidden rounded-[20px] bg-ink/10 ${FRAME}`}>
            <span {...k("CuratedDropsPage-desktop.CuratedDropsCardNumberEl")} className={`pointer-events-none absolute left-[-8px] top-[-16px] z-[2] flex items-center font-display text-[119.88px] font-bold leading-[143.856px] ${NUM}`}>
              {d.number}
            </span>
            <Image {...k("CuratedDropsPage-desktop.CuratedDropsCardImageEl")} src={imageUrl(d.image ?? d.item?.styledImage ?? pages.hero.image, 700, 1080)} alt="" width={602} height={929} sizes="(min-width:1024px) 25vw, 100vw" className="relative z-0 min-h-0 w-full max-w-none flex-auto object-cover" />
            <div {...k("CuratedDropsPage-desktop.CuratedDropsCardOverlayEl")} className={`absolute inset-x-0 bottom-0 z-[2] flex min-h-[189.81px] flex-col items-start justify-end gap-[10px] p-[26.64px_14.985px] ${SCRIM}`}>
              <div {...k("CuratedDropsPage-desktop.CuratedDropsCardMetaEl")} className="flex w-full items-center gap-[4px]">
                <span {...k("CuratedDropsPage-desktop.CuratedDropsCardDateEl")} className="text-[11px] leading-[135%] text-white">{d.month}</span>
                <span {...k("CuratedDropsPage-desktop.CuratedDropsCardDotEl")} className="size-[3px] rounded-[50%] bg-white/50" />
                <span {...k("CuratedDropsPage-desktop.CuratedDropsCardPiecesEl")} className="text-[11px] font-[500] leading-[135%] text-white">{d.pieces} {pages.piecesLabel}</span>
              </div>
              <div {...k("CuratedDropsPage-desktop.CuratedDropsCardBodyEl")} className="flex w-full flex-col items-start justify-end gap-[16px]">
                <div {...k("CuratedDropsPage-desktop.CuratedDropsCardTextBlockEl")} className="flex w-full flex-col items-start gap-[10px]">
                  <h2 {...k("CuratedDropsPage-desktop.CuratedDropsCardTitleEl")} className="m-0 w-full overflow-hidden text-ellipsis whitespace-nowrap text-[31.635px] font-[450] leading-[120%] text-white">{item.title}</h2>
                  <p {...k("CuratedDropsPage-desktop.CuratedDropsCardDescriptionEl")} className="m-0 w-full text-[13.986px] leading-[135%] text-white/75">{d.description}</p>
                </div>
                <p {...k("CuratedDropsPage-desktop.CuratedDropsCardPriceEl")} className="m-0 w-full text-[18.648px] leading-[135%] text-white">
                  <Price value={item.price} todo={item.priceTodo} className="text-[inherit] font-[inherit] leading-[inherit]" />
                </p>
              </div>
            </div>
          </div>
        </Link>
      )}
    </article>
  );
}

function CardMobile({ d }: { d: DropWithItem }) {
  const item = d.item;
  const tint = d.tint ?? "184, 116, 0";
  return (
    <article {...k("CuratedDropsPage-mobile.CuratedDropsCardBlockEl")} className="flex w-full min-w-0 flex-col items-stretch gap-[24px]">
      <div {...k("CuratedDropsPage-mobile.CuratedDropsTagsRowEl")} className="relative flex h-[24px] w-full items-center gap-0 px-[20px]">
        <div {...k("CuratedDropsPage-mobile.CuratedDropsTagsLineEl")} className={`pointer-events-none absolute inset-x-0 top-1/2 z-0 h-px -translate-y-1/2 ${LINE}`} />
        <div {...k("CuratedDropsPage-mobile.CuratedDropsTagsTrailEl")} className="relative z-[1] flex h-full min-w-0 flex-1 items-center justify-between">
          <span {...k("CuratedDropsPage-mobile.CuratedDropsCategoryTagEl")} style={{ background: `rgb(${tint})` }} className="relative z-[1] inline-flex flex-none items-center rounded-[12px] px-[12px] py-[6px] text-[12px] font-[450] leading-[135%] text-white backdrop-blur-[2px]">
            {d.edit}
          </span>
          <span {...k("CuratedDropsPage-mobile.CuratedDropsStatusTagEl")} className={`relative z-[1] inline-flex flex-none items-center rounded-[12px] border border-line bg-card px-[12px] py-[6px] text-center text-[12px] font-[450] leading-[15px] backdrop-blur-[2px] ${d.status === "sold-out" ? "text-muted" : "text-ink"}`}>
            {pages.status[d.status]}
          </span>
        </div>
      </div>
      {item && (
        <Link {...k("CuratedDropsPage-mobile.CuratedDropsCardLinkEl")} href={item.href} className="block w-full px-[20px] text-inherit no-underline">
          <div {...k("CuratedDropsPage-mobile.CuratedDropsCardImageWrapEl")} style={{ "--tint": tint } as CSSProperties} className={`relative flex h-[540px] w-full flex-col overflow-hidden rounded-[12px] bg-ink/10 ${FRAME}`}>
            <span {...k("CuratedDropsPage-mobile.CuratedDropsCardNumberEl")} className={`pointer-events-none absolute left-[-8px] top-[-8px] z-[2] flex items-center font-display text-[120px] font-bold leading-[144px] ${NUM}`}>
              {d.number}
            </span>
            <Image {...k("CuratedDropsPage-mobile.CuratedDropsCardImageEl")} src={imageUrl(d.image ?? d.item?.styledImage ?? pages.hero.image, 700, 1080)} alt="" width={700} height={1080} sizes="(min-width:1024px) 25vw, 90vw" className="relative z-0 min-h-0 w-full max-w-none flex-auto object-cover" />
            <div {...k("CuratedDropsPage-mobile.CuratedDropsCardOverlayEl")} className={`absolute inset-x-0 bottom-0 z-[2] flex flex-col gap-[10px] p-[30px_14px] ${SCRIM}`}>
              <div {...k("CuratedDropsPage-mobile.CuratedDropsCardMetaEl")} className="flex items-center gap-[4px]">
                <span {...k("CuratedDropsPage-mobile.CuratedDropsCardDateEl")} className="text-[12px] leading-[135%] text-white">{d.month}</span>
                <span {...k("CuratedDropsPage-mobile.CuratedDropsCardDotEl")} className="size-[3px] rounded-[50%] bg-white/50" />
                <span {...k("CuratedDropsPage-mobile.CuratedDropsCardPiecesEl")} className="text-[12px] font-[500] leading-[135%] text-white">{d.pieces} {pages.piecesLabel}</span>
              </div>
              <div {...k("CuratedDropsPage-mobile.CuratedDropsCardBodyEl")} className="flex flex-col gap-[16px]">
                <div {...k("CuratedDropsPage-mobile.CuratedDropsCardTextBlockEl")} className="flex flex-col gap-[10px]">
                  <h2 {...k("CuratedDropsPage-mobile.CuratedDropsCardTitleEl")} className="m-0 text-[28px] font-[450] leading-[120%] text-white">{item.title}</h2>
                  <p {...k("CuratedDropsPage-mobile.CuratedDropsCardDescriptionEl")} className="m-0 text-[14px] leading-[135%] text-white/75">{d.description}</p>
                </div>
                <p {...k("CuratedDropsPage-mobile.CuratedDropsCardPriceEl")} className="m-0 text-[20px] leading-[135%] text-white">
                  <Price value={item.price} todo={item.priceTodo} className="text-[inherit] font-[inherit] leading-[inherit]" />
                </p>
              </div>
            </div>
          </div>
        </Link>
      )}
    </article>
  );
}

export function DropsView({ drops: list }: { drops: DropWithItem[] }) {
  const { hero } = pages;
  return (
    <div {...k("CuratedDropsPage-mobile.CuratedDropsMainEl")} className="relative w-full">
      <section {...k("CuratedDropsHeroSection.CuratedDropsHeroSectionEl")} className="w-full">
        <div className="relative">
          <div>
            <div {...k("PageHeroShellDesktop.TopStackDesktopEl")} className="relative mx-auto hidden w-full flex-col items-center lg:flex">
              <div
                {...k("PageHeroShellDesktop.HeroShellDesktopEl")}
                style={{ backgroundImage: `url("${imageUrl(hero.image, 1800, 900)}")`, "--grain": GRAIN_SVG } as CSSProperties}
                className={`relative z-[1] min-h-[520px] w-full flex-none overflow-hidden isolate rounded-b-[20px] bg-ink bg-cover bg-center bg-no-repeat pt-[100px] [margin-top:-70px] ${GRAIN_BEFORE}`}
              >
                <div {...k("CuratedDropsHeroSection.CuratedDropsHeroContentDesktopEl")} className="absolute inset-0 z-[1]">
                  <div {...k("CuratedDropsTopDesktop.CuratedDropsHeroHeadlineRowDesktopEl")} className="pointer-events-none absolute bottom-0 left-1/2 z-[2] flex h-max w-full max-w-full -translate-x-1/2 flex-col items-center gap-[104px] px-[16px] pb-[20px] text-center">
                    <div {...k("CuratedDropsTopDesktop.CuratedDropsHeroHeadlineLeadWrapDesktopEl")} className="flex w-full max-w-full min-w-0 flex-col items-center gap-[16px]">
                      <span {...k("CuratedDropsTopDesktop.CuratedDropsHeroHeadlineKickerDesktopEl")} className="block w-full max-w-full min-w-0 text-[18px] leading-[135%] text-white/65 uppercase">{hero.kicker}</span>
                      <h1 {...k("CuratedDropsTopDesktop.CuratedDropsHeroHeadlineLeadDesktopEl")} className="m-0 block w-full max-w-full min-w-0 text-[48px] font-[425] leading-[120%] break-words text-white">{hero.lead}</h1>
                    </div>
                    <span {...k("CuratedDropsTopDesktop.CuratedDropsHeroHeadlineAccentDesktopEl")} className="block w-full max-w-full min-w-0 text-[14px] leading-[135%] break-words text-white">{hero.accent}</span>
                  </div>
                </div>
              </div>
            </div>
            <div {...k("PageHeroShellMobile.TopStackMobileEl")} className="relative mx-auto flex w-full flex-col items-stretch lg:hidden">
              <div {...k("PageHeroShellMobile.HeroShellMobileEl")} style={{ "--grain": GRAIN_SVG } as CSSProperties} className={`relative min-h-[520px] w-full flex-none overflow-hidden isolate rounded-b-[12px] bg-ink pt-[100px] [margin-top:-70px] ${GLOW_BEFORE} ${GRAIN_AFTER}`}>
                <div {...k("PageHeroShellMobile.HeroContentMobileEl")} className="absolute inset-0 z-[1] w-full">
                  <div {...k("PageHeroShellMobile.HeroRackImageMobileEl")} className="pointer-events-none absolute inset-0 z-0 size-full">
                    <Image src={imageUrl(hero.image, 800, 1100)} alt="" fill sizes="(min-width:1024px) 1px, 100vw" className="max-w-none object-cover" />
                  </div>
                  <div {...k("CuratedDropsTopMobile.CuratedDropsHeroHeadlineRowMobileEl")} className="pointer-events-none absolute bottom-0 left-1/2 z-[2] flex h-max w-full max-w-full -translate-x-1/2 flex-col items-center gap-[104px] px-[16px] pb-[20px] text-center">
                    <div {...k("CuratedDropsTopMobile.CuratedDropsHeroHeadlineLeadWrapMobileEl")} className="flex w-full max-w-full min-w-0 flex-col items-center gap-[16px]">
                      <span {...k("CuratedDropsTopMobile.CuratedDropsHeroHeadlineKickerMobileEl")} className="block w-full max-w-full min-w-0 text-[16px] leading-[135%] text-white/65 uppercase">{hero.kicker}</span>
                      <span {...k("CuratedDropsTopMobile.CuratedDropsHeroHeadlineLeadMobileEl")} className="block w-full max-w-full min-w-0 text-[40px] font-[450] leading-[120%] break-words text-white">{hero.lead}</span>
                    </div>
                    <span {...k("CuratedDropsTopMobile.CuratedDropsHeroHeadlineAccentMobileEl")} className="block w-full max-w-full min-w-0 text-[14px] leading-[135%] break-words text-white">{hero.accent}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section {...k("CuratedDropsPage-desktop.CuratedDropsCardsSectionEl")} className="hidden w-full grid-cols-[repeat(auto-fill,minmax(max(300px,25%_-_12px),1fr))] gap-[40px_16px] p-[40px_30px_64px] lg:grid">
        {list.map((d) => (
          <CardDesktop key={d.number} d={d} />
        ))}
      </section>
      <section {...k("CuratedDropsPage-mobile.CuratedDropsCardsSectionEl")} className="flex w-full flex-col gap-[36px] p-[36px_0_48px] lg:hidden">
        {list.map((d) => (
          <CardMobile key={d.number} d={d} />
        ))}
      </section>
    </div>
  );
}
