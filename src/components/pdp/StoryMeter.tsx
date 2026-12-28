import Image from "next/image";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import story from "@/data/pdp/story.json";

const m = story.performance;

type Activity = (typeof m.activities)[number];

function Dots({ rating, dotK, wrapK, wrapClass }: { rating: number; dotK: string; wrapK: string; wrapClass: string }) {
  return (
    <div {...k(wrapK)} aria-label={`Rating: ${rating} out of 5`} className={wrapClass}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} {...k(dotK)} className={`size-[12px] flex-shrink-0 rotate-45 rounded-[2px] ${i < rating ? "bg-accent" : "bg-ink/20"}`} />
      ))}
    </div>
  );
}

function DesktopCard({ a }: { a: Activity }) {
  return (
    <div {...k("ProductPerformanceMeter-desktop.PmDesktopCardEl")} className="flex flex-1 items-center justify-center overflow-hidden rounded-[12px] bg-ink/[.06] px-[40px] py-[24px]">
      <div {...k("ProductPerformanceMeter-desktop.PmDesktopCardInnerEl")} className="flex max-w-[213px] flex-col items-center gap-[30px]">
        <div {...k("ProductPerformanceMeter-desktop.PmDesktopIconCircleEl")} className="flex size-[94px] flex-shrink-0 items-center justify-center rounded-[40px] border border-ink/20">
          <div {...k("ProductPerformanceMeter-desktop.PmDesktopIconSlotEl")} className="flex size-[56px] items-center justify-center">
            <Image src={a.icon} alt="" width={56} height={56} unoptimized className="size-[56px] object-contain" />
          </div>
        </div>
        <div {...k("ProductPerformanceMeter-desktop.PmDesktopActivityTextEl")} className="flex flex-col items-center gap-[12px]">
          <p {...k("ProductPerformanceMeter-desktop.PmDesktopActivityTitleEl")} className="w-full text-center text-[20px] font-medium leading-[24px] text-muted">
            {a.title}
          </p>
          <p {...k("ProductPerformanceMeter-desktop.PmDesktopActivityDescEl")} className="w-full text-center text-[14px] leading-[18.9px] text-muted">
            {a.desc}
          </p>
        </div>
        <div {...k("ProductPerformanceMeter-desktop.PmDesktopRatingGroupEl")} className="flex flex-col items-center gap-[12px]">
          <p {...k("ProductPerformanceMeter-desktop.PmDesktopRatingLabelEl")} className="text-center text-[12px] leading-[16.2px] text-muted">
            How will it perform?
          </p>
          <Dots
            rating={a.rating}
            wrapK="ProductPerformanceMeter-desktop.PmDesktopRatingDotsEl"
            dotK="ProductPerformanceMeter-desktop.PmDesktopDotEl"
            wrapClass="flex h-[16px] w-[128px] items-center justify-center gap-[16px]"
          />
        </div>
      </div>
    </div>
  );
}

function MobileCard({ a }: { a: Activity }) {
  return (
    <div
      {...k("ProductPerformanceMeter-mobile.PmMobileCardEl")}
      className="flex w-[312px] flex-shrink-0 flex-col gap-[20px] rounded-[12px] bg-ink/[.06] px-[20px] py-[24px]"
    >
      <div {...k("ProductPerformanceMeter-mobile.PmMobileCardTopRowEl")} className="flex items-center gap-[24px]">
        <div {...k("ProductPerformanceMeter-mobile.PmMobileIconCircleEl")} className="flex size-[72px] flex-shrink-0 items-center justify-center rounded-[28px] border border-ink/20">
          <div {...k("ProductPerformanceMeter-mobile.PmMobileIconSlotEl")} className="flex size-[40px] items-center justify-center">
            <Image src={a.icon} alt="" width={40} height={40} unoptimized className="size-[40px] object-contain" />
          </div>
        </div>
        <div {...k("ProductPerformanceMeter-mobile.PmMobileActivityTextEl")} className="flex flex-1 flex-col gap-[12px]">
          <p {...k("ProductPerformanceMeter-mobile.PmMobileActivityTitleEl")} className="text-[18px] font-medium leading-[21.6px] text-muted">
            {a.title}
          </p>
          <p {...k("ProductPerformanceMeter-mobile.PmMobileActivityDescEl")} className="text-[14px] leading-[18.9px] text-muted">
            {a.desc}
          </p>
        </div>
      </div>
      <div {...k("ProductPerformanceMeter-mobile.PmMobileRatingGroupEl")} className="flex flex-col items-start gap-[12px]">
        <p {...k("ProductPerformanceMeter-mobile.PmMobileRatingLabelEl")} className="text-[12px] leading-[16.2px] text-muted">
          How will it perform?
        </p>
        <Dots
          rating={a.rating}
          wrapK="ProductPerformanceMeter-mobile.PmMobileRatingDotsEl"
          dotK="ProductPerformanceMeter-mobile.PmMobileDotEl"
          wrapClass="flex h-[16px] items-center gap-[16px]"
        />
      </div>
    </div>
  );
}

/** KSHM ProductPerformanceMeter: activity cards around a lifestyle image (desktop) / stacked image + card rail (mobile). */
export function StoryMeter() {
  const left = m.activities.slice(0, 2);
  const right = m.activities.slice(2);
  return (
    <>
      <div className="hidden lg:block">
        <section {...k("ProductPerformanceMeter-desktop.PmDesktopWrapEl")} className="flex flex-col items-center px-[30px] pb-[40px] pt-[30px]">
          <div {...k("ProductPerformanceMeter-desktop.PmDesktopInnerEl")} className="flex w-full flex-col items-center gap-[40px]">
            <div {...k("ProductPerformanceMeter-desktop.PmDesktopHeaderEl")} className="flex flex-col items-center gap-[8px]">
              <p {...k("ProductPerformanceMeter-desktop.PmDesktopEyebrowEl")} className="text-center text-[14px] uppercase leading-[18.9px] tracking-[0.56px] text-muted">
                {m.eyebrow}
              </p>
              <h2 {...k("ProductPerformanceMeter-desktop.PmDesktopHeadingEl")} className="text-center text-[40px] font-[450] leading-[48px] text-ink">
                {m.heading}
              </h2>
            </div>
            <div {...k("ProductPerformanceMeter-desktop.PmDesktopGridEl")} className="grid w-full grid-cols-[275.266fr_797.453fr_275.281fr] items-stretch gap-[16px]">
              <div {...k("ProductPerformanceMeter-desktop.PmDesktopCardsColEl")} className="flex flex-col gap-[16px]">
                {left.map((a) => (
                  <DesktopCard key={a.title} a={a} />
                ))}
              </div>
              <div
                {...k("ProductPerformanceMeter-desktop.PmDesktopImageColEl")}
                className="relative aspect-[705/550] max-w-full self-start overflow-hidden rounded-[12px] bg-ink/10"
              >
                <Image
                  {...k("ProductPerformanceMeter-desktop.PmDesktopImageEl")}
                  src={imageUrl(m.imageDesktop, 797, 622)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div {...k("ProductPerformanceMeter-desktop.PmDesktopCardsColEl")} className="flex flex-col gap-[16px]">
                {right.map((a) => (
                  <DesktopCard key={a.title} a={a} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="lg:hidden">
        <section {...k("ProductPerformanceMeter-mobile.PmMobileWrapEl")} className="flex flex-col items-center gap-[30px] pb-[30px] pl-0 pr-0 pt-[24px]">
          <div {...k("ProductPerformanceMeter-mobile.PmMobileHeaderEl")} className="flex w-full flex-col items-center gap-[8px] px-[20px]">
            <p {...k("ProductPerformanceMeter-mobile.PmMobileEyebrowEl")} className="text-center text-[14px] uppercase leading-[18.9px] tracking-[0.56px] text-muted">
              {m.eyebrow}
            </p>
            <h2 {...k("ProductPerformanceMeter-mobile.PmMobileHeadingEl")} className="max-w-[290px] text-center text-[32px] font-[450] leading-[38.4px] text-ink">
              {m.heading}
            </h2>
          </div>
          <div {...k("ProductPerformanceMeter-mobile.PmMobileBodyEl")} className="flex w-full flex-col items-center gap-[16px]">
            <div {...k("ProductPerformanceMeter-mobile.PmMobileImageWrapEl")} className="w-[350px] overflow-hidden rounded-[12px] bg-ink/10">
              <Image
                {...k("ProductPerformanceMeter-mobile.PmMobileImageEl")}
                src={imageUrl(m.imageMobile, 700, 859)}
                alt=""
                width={700}
                height={859}
                sizes="(max-width: 1023px) 350px, 0px"
                className="block aspect-[348/427] w-full object-cover"
              />
            </div>
            <div
              {...k("ProductPerformanceMeter-mobile.PmMobileCardsViewportEl")}
              className="w-full overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <div {...k("ProductPerformanceMeter-mobile.PmMobileCardsTrackEl")} className="flex w-max items-stretch gap-[16px] px-[20px]">
                {m.activities.map((a) => (
                  <MobileCard key={a.title} a={a} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
