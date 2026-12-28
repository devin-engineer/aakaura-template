import Image from "next/image";
import { k } from "@/lib/parity";
import { brand } from "@/theme/tokens";
import rooted from "@/data/home/rooted.json";

const TONE_WIDE =
  "linear-gradient(90deg, rgba(0,0,0,.34) 0%, rgba(0,0,0,.22) 22%, rgba(0,0,0,.52) 40%, rgba(0,0,0,.62) 50%, rgba(0,0,0,.52) 60%, rgba(0,0,0,.22) 78%, rgba(0,0,0,.34) 100%)";

/**
 * KSHM "Rooted in" section: a full-bleed image card (desktop) / natural-height image card
 * (mobile) with a tone overlay and an About button pinned to the bottom centre.
 */
export function AboutTeaser() {
  const cta = (
    <a
      {...k("Buttons.RootedInButtonEl")}
      href={rooted.ctaHref}
      className="inline-flex w-max items-center justify-center rounded-[26px_0px] bg-card p-[17px_25px] text-[18px] font-normal leading-[23px] tracking-[0.36px] text-ink transition-[background-color,border-color,color] duration-200 ease-[ease] hover:bg-card/20 hover:text-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-card max-lg:p-[14px_20px]"
    >
      {rooted.ctaLabel}
    </a>
  );

  return (
    <section {...k("RootedInSection.RootEl")} aria-label="Rooted in tradition" className="w-full">
      <div {...k("RootedInDesktop.DesktopRootEl")} aria-label="Rooted in section (desktop)" className="hidden w-full justify-center lg:flex">
        <section {...k("RootedInDesktop.SectionEl")} aria-label={`About ${brand.name}`} className="flex w-full justify-center p-[40px_30px]">
          <div {...k("RootedInDesktop.CardEl")} className="relative grid min-h-[580px] w-full grid-cols-[1fr] grid-rows-[1fr] overflow-hidden rounded-[20px]">
            <div {...k("RootedInDesktop.BackdropEl")} className="relative col-start-1 row-start-1 h-[580px] min-h-[580px] max-h-[580px] overflow-hidden">
              <Image {...k("RootedInDesktop.DesktopBackdropImageEl")} src={rooted.desktopImageUrl} alt="" fill sizes="100vw" className="object-cover" />
            </div>
            <div {...k("RootedInDesktop.ToneOverlayWideEl")} className="pointer-events-none col-start-1 row-start-1" style={{ backgroundImage: TONE_WIDE }} />
            <div {...k("RootedInSection.RootedInDesktopImagePreviewMarkEl")} className="pointer-events-none col-start-1 row-start-1 z-[4] min-h-[580px] w-full" />
            <div {...k("RootedInDesktop.ContentEl")} className="z-[99] col-start-1 row-start-1 flex min-h-[580px] w-full items-center justify-center p-[28px_24px]">
              <div {...k("RootedInDesktop.CopyEl")} className="flex min-h-[478px] w-[286px] max-w-full flex-col items-center gap-[40px]" />
            </div>
            <div className="absolute bottom-[5%] left-1/2 z-[100] -translate-x-1/2">{cta}</div>
          </div>
        </section>
      </div>

      <div {...k("RootedInMobile.MobileRootEl")} aria-label="Rooted in section (mobile)" className="flex w-full justify-center lg:hidden">
        <section {...k("RootedInMobile.SectionEl")} aria-label={`About ${brand.name}`} className="flex w-full justify-center p-[30px_20px_60px]">
          <div {...k("RootedInMobile.CardEl")} className="relative w-full overflow-hidden rounded-[12px]">
            <div {...k("RootedInMobile.MobileBackdropEl")} className="w-full overflow-hidden leading-[0]">
              <Image
                {...k("RootedInMobile.MobileBackdropImageEl")}
                src={rooted.mobileImageUrl}
                alt=""
                width={700}
                height={978}
                sizes="100vw"
                className="block h-auto w-full"
              />
            </div>
            <div {...k("RootedInMobile.ToneOverlayMobileEl")} className="pointer-events-none absolute inset-0 bg-ink/[.02]" />
            <div {...k("RootedInSection.RootedInMobileImagePreviewMarkEl")} className="pointer-events-none absolute inset-0 z-[4]" />
            <div {...k("RootedInMobile.ContentEl")} className="absolute inset-0 z-[99] flex items-center justify-center p-[28px_24px]">
              <div {...k("RootedInMobile.CopyEl")} className="flex w-[286px] max-w-full flex-col items-center justify-center gap-[40px]" />
            </div>
            <div className="absolute bottom-[5%] left-1/2 z-[100] -translate-x-1/2">{cta}</div>
          </div>
        </section>
      </div>
    </section>
  );
}
