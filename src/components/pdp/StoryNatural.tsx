import Image from "next/image";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import story from "@/data/pdp/story.json";

const n = story.natural;
const words = story.marquee.words;
const icons = story.marquee.icons;

type Variant = "desktop" | "mobile";

const sizes: Record<Variant, { text: string; icon: string; track: string; iconBox: number; pairs: number }> = {
  desktop: {
    text: "relative isolate flex-shrink-0 whitespace-nowrap text-center text-[64px] font-medium uppercase leading-[83px]",
    icon: "flex size-[48px] flex-shrink-0 items-center justify-center",
    track: "flex h-[83px] w-max animate-[story-marquee_100s_linear_infinite] items-center gap-[24px] pr-[24px] will-change-transform",
    iconBox: 48,
    pairs: 8,
  },
  mobile: {
    text: "relative isolate flex-shrink-0 whitespace-nowrap text-center text-[52px] font-medium uppercase leading-[67px]",
    icon: "flex size-[40px] flex-shrink-0 items-center justify-center",
    track: "mt-[8px] flex h-[67px] w-max animate-[story-marquee_100s_linear_infinite] items-center gap-[20px] pr-[20px] will-change-transform",
    iconBox: 40,
    pairs: 12,
  },
};

/** Flat run of text / icon / outline text / icon items; the second half repeats the first so the -50% loop is seamless. */
function MarqueeItems({ v }: { v: Variant }) {
  const p = `PdpNaturalBreathableSection-${v}`;
  const prefix = v === "desktop" ? "PdpNbDesktop" : "PdpNbMobile";
  const s = sizes[v];
  return Array.from({ length: s.pairs * 2 }, (_, i) => {
    const outline = i % 2 === 1;
    return (
      <span key={i} className="contents" aria-hidden={i >= s.pairs ? true : undefined}>
        <span
          {...k(`${p}.${prefix}${outline ? "MarqueeTextOutlineEl" : "MarqueeTextEl"}`)}
          className={`${s.text} text-accent ${outline ? "[-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_currentColor]" : ""}`}
        >
          {words[i % words.length]}
        </span>
        <span {...k(`${p}.${prefix}MarqueeIconEl`)} className={s.icon}>
          <Image src={icons[i % icons.length]} alt="" width={s.iconBox} height={s.iconBox} unoptimized className={v === "desktop" ? "size-[48px]" : "size-[40px]"} />
        </span>
      </span>
    );
  });
}

/** KSHM PdpNaturalBreathableSection: tilted outline frame, lifestyle cut-out image and a slow texture marquee. */
export function StoryNatural() {
  return (
    <>
      <div className="hidden lg:block">
        <section
          {...k("PdpNaturalBreathableSection-desktop.PdpNbDesktopSectionEl")}
          aria-label="Natural and breathable fabric feature"
          className="relative h-[750px] w-full flex-shrink-0 self-stretch overflow-hidden"
        >
          <div
            {...k("PdpNaturalBreathableSection-desktop.PdpNbDesktopDecorRectEl")}
            className="pointer-events-none absolute left-[calc(50%-236px)] top-[calc(50%-259.92px)] h-[420px] w-[474.14px] -rotate-[83.32deg] rounded-[51px] border-2 border-accent opacity-[0.29]"
          />
          <div {...k("PdpNaturalBreathableSection-desktop.PdpNbDesktopMarqueeWrapEl")} className="absolute left-0 top-[333px] h-[83px] w-full overflow-hidden">
            <div {...k("PdpNaturalBreathableSection-desktop.PdpNbDesktopMarqueeTrackEl")} className={sizes.desktop.track}>
              <MarqueeItems v="desktop" />
            </div>
          </div>
          <Image
            {...k("PdpNaturalBreathableSection-desktop.PdpNbDesktopImageEl")}
            src={imageUrl(n.image, 526, 640)}
            alt=""
            width={526}
            height={640}
            sizes="(min-width: 1024px) 526px, 0px"
            className="pointer-events-none absolute left-[calc(50%-263px)] top-[calc(50%-320px)] h-[640px] w-[526px] select-none object-contain"
          />
        </section>
      </div>

      <div className="lg:hidden">
        <section
          {...k("PdpNaturalBreathableSection-mobile.PdpNbMobileSectionEl")}
          aria-label="Natural and breathable fabric feature"
          className="relative h-[520px] w-full flex-shrink-0 self-stretch overflow-hidden"
        >
          <div
            {...k("PdpNaturalBreathableSection-mobile.PdpNbMobileDecorRectEl")}
            className="pointer-events-none absolute left-[calc(50%-157.125px)] top-[calc(50%-173px)] h-[279.62px] w-[315.67px] -rotate-[83.32deg] rounded-[51px] border-2 border-accent opacity-[0.29]"
          />
          <div {...k("PdpNaturalBreathableSection-mobile.PdpNbMobileMarqueeWrapEl")} className="absolute left-0 top-[218.5px] h-[83px] w-full overflow-hidden">
            <div {...k("PdpNaturalBreathableSection-mobile.PdpNbMobileMarqueeTrackEl")} className={sizes.mobile.track}>
              <MarqueeItems v="mobile" />
            </div>
          </div>
          <Image
            {...k("PdpNaturalBreathableSection-mobile.PdpNbMobileImageEl")}
            src={imageUrl(n.image, 350, 426)}
            alt=""
            width={350}
            height={426}
            sizes="(max-width: 1023px) 350px, 0px"
            className="pointer-events-none absolute left-[calc(50%-175px)] top-[calc(50%-213.045px)] h-[426.09px] w-[350px] select-none object-contain"
          />
        </section>
      </div>
    </>
  );
}
