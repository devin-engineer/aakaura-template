import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "./icons";
import { k } from "@/lib/parity";
import discount from "@/data/home/discount.json";

/**
 * KSHM first-purchase discount band: full-width card with a grain overlay, big offer + line,
 * dotted "Use CODE" pill and bottom-anchored artwork. Separate desktop and mobile trees.
 */
export function DiscountBand({ big, line, code }: { big: string; line: string; code: string }) {
  const [first, ...rest] = big.trim().split(/\s+/);
  const titlePrimary = first ?? big;
  const titleSecondary = rest.join(" ");
  const cardStyle = { ["--grain" as string]: `url("${discount.grainUrl}")` } as CSSProperties;
  const grain =
    "before:pointer-events-none before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:bg-repeat before:bg-[length:160px_160px] before:[background-image:var(--grain)] before:mix-blend-soft-light before:content-['']";
  const ctaBase =
    "inline-flex shrink-0 items-center justify-center gap-[10px] rounded-[26px] border-[0.7px] border-dotted border-cream bg-card/10 text-cream hover:bg-card/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream";

  return (
    <>
      <section
        {...k("DiscountSection-desktop.DiscountDesktopOuterEl")}
        aria-label="First purchase discount"
        className="hidden w-full flex-col items-start gap-[10px] px-[30px] py-[40px] lg:flex"
      >
        <div {...k("DiscountSection-desktop.DiscountDesktopCardEl")} className={`relative isolate h-[240px] w-full overflow-hidden rounded-[20px] bg-ink ${grain}`} style={cardStyle}>
          <div
            {...k("DiscountSection-desktop.DiscountDesktopInnerEl")}
            className="relative z-[1] flex size-full items-center justify-center gap-[clamp(12px,3vw,32px)] pl-[clamp(20px,3vw,32px)] pr-[clamp(20px,3.5vw,40px)]"
          >
            <div {...k("DiscountSection-desktop.DiscountDesktopLeftClusterEl")} className="flex min-w-0 items-center gap-[clamp(8px,2vw,24px)]">
              <div {...k("DiscountSection-desktop.DiscountDesktopCopyEl")} className="flex min-w-0 flex-col items-start gap-[30px]">
                <div {...k("DiscountSection-desktop.DiscountDesktopHeadingBlockEl")} className="flex w-full flex-col items-start gap-[4px]">
                  <h2 {...k("DiscountSection-desktop.DiscountDesktopTitleRowEl")} className="m-0 flex flex-wrap items-baseline gap-[clamp(8px,1.2vw,18px)] text-[24px] font-bold text-ink">
                    <span {...k("DiscountSection-desktop.DiscountDesktopTitle50El")} className="text-[64px] font-medium leading-[120%] text-cream">
                      {titlePrimary}
                    </span>
                    {titleSecondary && (
                      <span {...k("DiscountSection-desktop.DiscountDesktopTitleOffEl")} className="translate-y-[clamp(2px,0.35vw,6px)] text-[40px] font-normal leading-[120%] text-cream">
                        {titleSecondary}
                      </span>
                    )}
                  </h2>
                  <p {...k("DiscountSection-desktop.DiscountDesktopSubtitleEl")} className="m-0 text-[20px] font-medium leading-[120%] text-cream">
                    {line}
                  </p>
                </div>
                <Link
                  {...k("DiscountSection-desktop.DiscountDesktopCtaEl")}
                  href={discount.href}
                  aria-label={`Use ${code}`}
                  className={`${ctaBase} p-[10px_18px]`}
                >
                  <span {...k("DiscountSection-desktop.DiscountDesktopCtaTextRowEl")} className="flex items-center gap-[5px]">
                    <span {...k("DiscountSection-desktop.DiscountDesktopCtaLabelEl")} className="text-[18px] font-medium leading-[120%]">
                      Use
                    </span>
                    <span {...k("DiscountSection-desktop.DiscountDesktopCtaCodeEl")} className="text-[18px] font-medium leading-[120%]">
                      {code}
                    </span>
                  </span>
                  <span {...k("DiscountSection-desktop.DiscountDesktopCtaIconEl")} className="inline-flex size-4 shrink-0 items-center justify-center">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              </div>
            </div>
            <div {...k("DiscountSection-desktop.DiscountDesktopArtEl")} className="pointer-events-none relative flex h-full w-[220px] min-h-0 min-w-0 flex-[0_1_auto] items-center justify-start self-stretch px-[30px] py-[18px]">
              <Image src={discount.artUrl} alt="" width={220} height={240} unoptimized className="pointer-events-none absolute bottom-0 left-[30px] right-[-30px] top-0 block size-full max-h-full max-w-full object-contain object-bottom" />
            </div>
          </div>
        </div>
      </section>

      <section
        {...k("DiscountSection-mobile.DiscountMobileOuterEl")}
        aria-label="First purchase discount"
        className="flex w-full flex-col items-start gap-[10px] px-[20px] py-[40px] lg:hidden"
      >
        <div {...k("DiscountSection-mobile.DiscountMobileCardEl")} className={`relative isolate h-[180px] w-full overflow-hidden rounded-[12px] bg-ink ${grain}`} style={cardStyle}>
          <div {...k("DiscountSection-mobile.DiscountMobileInnerEl")} className="relative z-[1] flex size-full items-center justify-center gap-[26px]">
            <div {...k("DiscountSection-mobile.DiscountMobileCopyEl")} className="flex min-w-0 flex-col items-start gap-[20px]">
              <div {...k("DiscountSection-mobile.DiscountMobileHeadingBlockEl")} className="flex w-full flex-col items-start gap-[4px]">
                <h2 {...k("DiscountSection-mobile.DiscountMobileTitleRowEl")} className="m-0 flex flex-wrap items-center justify-start gap-[8px] text-[24px] font-bold text-ink">
                  <span {...k("DiscountSection-mobile.DiscountMobileTitle50El")} className="text-[40px] font-medium leading-[120%] text-cream">
                    {titlePrimary}
                  </span>
                  {titleSecondary && (
                    <span {...k("DiscountSection-mobile.DiscountMobileTitleOffEl")} className="translate-y-[3px] text-[24px] font-normal leading-[120%] text-cream">
                      {titleSecondary}
                    </span>
                  )}
                </h2>
                <p {...k("DiscountSection-mobile.DiscountMobileSubtitleEl")} className="m-0 text-[16px] font-normal leading-[120%] text-cream">
                  {line}
                </p>
              </div>
              <Link
                {...k("DiscountSection-mobile.DiscountMobileCtaEl")}
                href={discount.href}
                aria-label={`Use ${code}`}
                className={`${ctaBase} p-[10px_18px]`}
              >
                <span {...k("DiscountSection-mobile.DiscountMobileCtaTextRowEl")} className="flex items-center gap-[5px]">
                  <span {...k("DiscountSection-mobile.DiscountMobileCtaLabelEl")} className="text-[14px] font-medium leading-[120%]">
                    Use
                  </span>
                  <span {...k("DiscountSection-mobile.DiscountMobileCtaCodeEl")} className="text-[14px] font-medium leading-[120%]">
                    {code}
                  </span>
                </span>
                <span {...k("DiscountSection-mobile.DiscountMobileCtaIconEl")} className="inline-flex size-4 shrink-0 items-center justify-center">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </div>
            <div {...k("DiscountSection-mobile.DiscountMobileArtEl")} className="pointer-events-none relative flex h-full w-[140px] min-h-0 min-w-0 flex-[0_1_auto] items-center justify-start self-stretch">
              <Image src={discount.artUrl} alt="" width={140} height={180} unoptimized className="pointer-events-none absolute inset-0 block size-full max-h-full max-w-full object-contain object-bottom" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
