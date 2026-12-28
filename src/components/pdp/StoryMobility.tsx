import Image from "next/image";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import story from "@/data/pdp/story.json";

const m = story.mobility;

type MobilityCard = (typeof m.cards)[number];

function DesktopCard({ c }: { c: MobilityCard }) {
  return (
    <div
      {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopCardEl")}
      className={`relative flex flex-1 items-end overflow-hidden rounded-[12px] ${c.dark ? "bg-ink" : "bg-ink/10"}`}
    >
      <div
        {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopCardImgWrapEl")}
        className="relative z-0 aspect-[210/275] flex-shrink-0" style={{ width: "calc((210px * (-60px + 100vw)) / 1220px)" }}
      >
        <Image
          {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopCardImgEl")}
          src={imageUrl(c.image, 476, 622)}
          alt=""
          width={238}
          height={311}
          sizes="(min-width: 1024px) 238px, 0px"
          className="block size-full object-contain"
        />
      </div>
      {c.dark && <span {...k("PdpMobilityBuiltSection-shared.PdpMbCardNoiseEl")} className="pointer-events-none absolute inset-0 z-[1]" />}
      <div
        {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopCardTextEl")}
        className="relative z-[2] flex flex-1 flex-col items-start gap-[12px] self-end px-[24px] pb-[24px]"
      >
        <h3
          {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopCardHeadingEl")}
          className={`max-w-full text-[28px] font-[450] leading-[33.6px] ${c.dark ? "text-cream" : "text-ink"}`}
        >
          {c.title}
        </h3>
        <div
          {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopCardBodyEl")}
          className={`max-w-full text-[16px] leading-[21.6px] ${c.dark ? "text-cream/60" : "text-muted"}`}
        >
          {c.body}
        </div>
      </div>
    </div>
  );
}

function MobileCard({ c }: { c: MobilityCard }) {
  return (
    <div
      {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileCardEl")}
      className={`relative flex w-full flex-shrink-0 items-end overflow-hidden rounded-[12px] ${c.dark ? "bg-ink" : "bg-ink/10"}`}
    >
      <div
        {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileCardImgWrapEl")}
        className="relative z-0 h-[184px] w-[141px] min-h-[184px] flex-shrink-0"
      >
        <Image
          {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileCardImgEl")}
          src={imageUrl(c.image, 282, 368)}
          alt=""
          width={141}
          height={184}
          sizes="(max-width: 1023px) 141px, 0px"
          className="block size-full object-contain"
        />
      </div>
      {c.dark && <span {...k("PdpMobilityBuiltSection-shared.PdpMbCardNoiseEl")} className="pointer-events-none absolute inset-0 z-[1]" />}
      <div
        {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileCardTextEl")}
        className="relative z-[2] flex flex-1 flex-col items-start gap-[12px] self-end px-[16px] pb-[20px]"
      >
        <h3
          {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileCardHeadingEl")}
          className={`max-w-full text-[24px] font-[450] leading-[28.8px] ${c.dark ? "text-cream" : "text-ink"}`}
        >
          {c.title}
        </h3>
        <div
          {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileCardBodyEl")}
          className={`max-w-full text-[14px] leading-[18.9px] ${c.dark ? "text-cream/60" : "text-muted"}`}
        >
          {c.body}
        </div>
      </div>
    </div>
  );
}

/** KSHM PdpMobilityBuiltSection: large hero panel, three feature cards and an autoplaying film. */
export function StoryMobility() {
  return (
    <>
      <div className="hidden lg:block">
        <section {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopSectionEl")} aria-label="Mobility" className="flex w-full flex-shrink-0 items-center justify-center self-stretch">
          <div {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopInnerEl")} className="flex w-full flex-col items-stretch overflow-hidden rounded-[20px] bg-cream/20 p-[30px]">
            <div {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopContentColEl")} className="flex flex-col gap-[30px]">
              <div {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopRowEl")} className="flex items-stretch gap-[16px]">
                <div
                  {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopHeroPanelEl")}
                  className="relative aspect-[705/550] w-[57.7869%] flex-shrink-0 overflow-hidden rounded-[12px] bg-ink/10"
                >
                  <Image
                    {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopHeroImgEl")}
                    src={imageUrl(m.heroImage, 798, 966)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className="pointer-events-none select-none object-cover"
                  />
                  <div
                    {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopHeroOverlayEl")}
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/45 from-0% to-transparent to-[42%]"
                  />
                </div>
                <div {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopCardsColEl")} className="flex flex-1 flex-col items-start gap-[16px] self-stretch">
                  {m.cards.map((c) => (
                    <DesktopCard key={c.title} c={c} />
                  ))}
                </div>
              </div>
              <div
                {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopVideoCardEl")}
                className="relative aspect-[1218/480] flex-shrink-0 overflow-hidden rounded-[12px] bg-[#0d0d0d]" style={{ width: "min(100%, calc((1218px * (-60px + 100vw)) / 1220px))" }}
              >
                <video
                  {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopVideoEl")}
                  className="absolute inset-0 block size-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="none"
                  aria-hidden="true"
                >
                  <source src={m.videoDesktop} type="video/mp4" />
                </video>
                <Image
                  {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopVideoPosterEl")}
                  src={imageUrl(m.poster, 1218, 480)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 1218px, 0px"
                  className="pointer-events-none object-cover opacity-0 transition-opacity duration-[400ms]"
                />
                <div {...k("PdpMobilityBuiltSection-desktop.PdpMbDesktopVideoOverlayEl")} className="pointer-events-none absolute inset-0" />
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="lg:hidden">
        <section {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileSectionEl")} aria-label="Mobility" className="flex w-full flex-shrink-0 flex-col items-stretch self-stretch">
          <div {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileInnerEl")} className="flex flex-col items-stretch rounded-[20px] bg-cream/20 p-[30px_20px]">
            <div {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileColEl")} className="flex flex-shrink-0 flex-col items-stretch gap-[30px]">
              <div {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileTopGroupEl")} className="flex flex-shrink-0 flex-col items-stretch gap-[16px]">
                <div
                  {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileHeroCardEl")}
                  className="relative block aspect-[350/425] w-full min-w-full flex-shrink-0 self-stretch overflow-hidden rounded-[12px] bg-ink/10"
                >
                  <Image
                    {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileHeroImgEl")}
                    src={imageUrl(m.heroImage, 700, 850)}
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 350px, 0px"
                    className="pointer-events-none block select-none object-cover"
                  />
                  <div
                    {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileHeroOverlayEl")}
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/45 from-0% to-transparent to-[42%]"
                  />
                </div>
                {m.cards.map((c) => (
                  <MobileCard key={c.title} c={c} />
                ))}
              </div>
              <div
                {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileVideoCardEl")}
                className="relative w-full flex-shrink-0 self-stretch overflow-hidden rounded-[12px] bg-[#0d0d0d]"
              >
                <video
                  {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileVideoEl")}
                  className="block h-auto w-full align-top"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="none"
                  aria-hidden="true"
                >
                  <source src={m.videoMobile} type="video/mp4" />
                </video>
                <Image
                  {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileVideoPosterEl")}
                  src={imageUrl(m.poster, 350, 480)}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 350px, 0px"
                  className="pointer-events-none object-cover opacity-0 transition-opacity duration-[400ms]"
                />
                <div {...k("PdpMobilityBuiltSection-mobile.PdpMbMobileVideoOverlayEl")} className="pointer-events-none absolute inset-0" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
