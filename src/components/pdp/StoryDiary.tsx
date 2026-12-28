"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import story from "@/data/pdp/story.json";

const rings = Array.from({ length: story.diary.rings }, (_, i) => i);

const ringClass =
  "relative z-[99] flex h-[10px] w-[34px] flex-shrink-0 items-center before:absolute before:left-[-4px] before:z-[-1] before:box-content before:size-[10px] before:rounded-full before:bg-[rgb(95,95,95)] after:absolute after:right-[-4px] after:z-[-1] after:box-content after:size-[10px] after:rounded-full after:bg-[rgb(95,95,95)]";
const ringBarClass = "h-[4px] flex-1 rounded-[2px] bg-gradient-to-b from-[#c5c5c5] to-[#888]";

/** KSHM PdpDesignDiarySection: "The Making Diary" notebook spread (desktop) / swipeable notebook (mobile). */
export function StoryDiary() {
  const mobileViewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mobileViewportRef.current;
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, []);

  const d = story.diary;
  return (
    <>
      <div className="hidden lg:block">
        <section
          {...k("PdpDesignDiarySection-desktop.PdpDdDesktopOuterEl")}
          aria-label={`${d.titleLead}${d.titleAccent}`}
          className="flex w-full flex-col items-start px-[30px] py-[40px]" style={{ minHeight: "calc((738px * (-60px + 100vw)) / 1220px)" }}
        >
          <div {...k("PdpDesignDiarySection-desktop.PdpDdDesktopHeaderEl")} className="flex w-[540px] flex-col items-center gap-[8px]">
            <p {...k("PdpDesignDiarySection-desktop.PdpDdDesktopKickerEl")} className="self-stretch text-[14px] leading-[18.9px] text-muted">
              {d.kicker}
            </p>
            <h2 {...k("PdpDesignDiarySection-desktop.PdpDdDesktopTitleEl")} className="flex gap-[10px] text-[24px] font-bold leading-normal text-ink">
              <span {...k("PdpDesignDiarySection-desktop.PdpDdDesktopTitleLeadEl")} className="text-[40px] font-[450] leading-[48px] text-ink">
                {d.titleLead}
              </span>
              <span {...k("PdpDesignDiarySection-desktop.PdpDdDesktopTitleAccentEl")} className="text-[40px] font-[450] leading-[48px] text-accent">
                {d.titleAccent}
              </span>
            </h2>
          </div>
          <div {...k("PdpDesignDiarySection-desktop.PdpDdDesktopNotebookWrapEl")} className="flex w-full flex-1 items-center justify-center">
            <div
              {...k("PdpDesignDiarySection-desktop.PdpDdDesktopNotebookEl")}
              className="grid max-w-full flex-shrink-0 rotate-[-1.48deg] rounded-[20px] bg-sand p-[8px] shadow-[0_0_24px]" style={{ width: "min(100%, calc(100vw - 60px))" }}
            >
              <div
                {...k("PdpDesignDiarySection-desktop.PdpDdDesktopInnerEl")}
                className="col-start-1 row-start-1 aspect-[1204/520] overflow-hidden rounded-[14px] shadow-[0_0_8px]"
              >
                <Image
                  {...k("PdpDesignDiarySection-desktop.PdpDdDesktopImageEl")}
                  src={imageUrl(d.image, 1377, 623)}
                  alt="Design diary spread for this piece"
                  width={1377}
                  height={623}
                  sizes="(min-width: 1024px) 1380px, 100vw"
                  className="block size-full object-cover object-center"
                />
              </div>
              <div
                {...k("PdpDesignDiarySection-desktop.PdpDdDesktopSpineLineEl")}
                className="col-start-1 row-start-1 z-[2] w-px place-self-stretch justify-self-center border-l border-dashed border-ink/40"
              />
              <div
                {...k("PdpDesignDiarySection-desktop.PdpDdDesktopSpineRingsEl")}
                className="col-start-1 row-start-1 z-[3] flex w-[34px] flex-col justify-between place-self-stretch justify-self-center py-[55px]"
              >
                {rings.map((i) => (
                  <div key={i} {...k("PdpDesignDiarySection-desktop.PdpDdDesktopRingEl")} className={ringClass}>
                    <div {...k("PdpDesignDiarySection-desktop.PdpDdDesktopRingBarEl")} className={ringBarClass} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="lg:hidden">
        <section
          {...k("PdpDesignDiarySection-mobile.PdpDdMobileOuterEl")}
          aria-label={`${d.titleLead}${d.titleAccent}`}
          className="flex w-full flex-col items-start gap-[24px] pb-[30px] pl-0 pr-0 pt-[36px]"
        >
          <div {...k("PdpDesignDiarySection-mobile.PdpDdMobileHeaderEl")} className="flex flex-col items-start gap-[8px] px-[20px]">
            <p {...k("PdpDesignDiarySection-mobile.PdpDdMobileKickerEl")} className="text-[14px] leading-[18.9px] text-muted">
              {d.kicker}
            </p>
            <h2 {...k("PdpDesignDiarySection-mobile.PdpDdMobileTitleEl")} className="flex gap-[10px] text-[24px] font-bold leading-normal text-ink">
              <span {...k("PdpDesignDiarySection-mobile.PdpDdMobileTitleLeadEl")} className="text-[32px] font-[450] leading-[38.4px] text-ink">
                {d.titleLead}
              </span>
              <span {...k("PdpDesignDiarySection-mobile.PdpDdMobileTitleAccentEl")} className="text-[32px] font-[450] leading-[38.4px] text-accent">
                {d.titleAccent}
              </span>
            </h2>
          </div>
          <div
            ref={mobileViewportRef}
            {...k("PdpDesignDiarySection-mobile.PdpDdMobileScrollViewportEl")}
            className="h-[508px] w-full overflow-x-auto overflow-y-hidden px-[20px] [scroll-padding-inline:20px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div {...k("PdpDesignDiarySection-mobile.PdpDdMobileScrollInnerEl")} className="flex h-[508px] w-[1093px] items-center justify-start">
              <div
                {...k("PdpDesignDiarySection-mobile.PdpDdMobileNotebookEl")}
                className="grid w-[1092px] flex-shrink-0 rotate-[-1.48deg] rounded-[20px] bg-sand p-[8px]"
              >
                <div {...k("PdpDesignDiarySection-mobile.PdpDdMobileInnerEl")} className="col-start-1 row-start-1 h-[434px] overflow-hidden rounded-[14px] shadow-[0_0_8px]">
                  <Image
                    {...k("PdpDesignDiarySection-mobile.PdpDdMobileImageEl")}
                    src={imageUrl(d.image, 1087, 462)}
                    alt="Design diary spread for this piece"
                    width={1087}
                    height={462}
                    sizes="(max-width: 1023px) 1092px, 0px"
                    className="block size-full object-cover object-center"
                  />
                </div>
                <div
                  {...k("PdpDesignDiarySection-mobile.PdpDdMobileSpineLineEl")}
                  className="col-start-1 row-start-1 z-[2] w-px place-self-stretch justify-self-center border-l border-dashed border-ink/40"
                />
                <div
                  {...k("PdpDesignDiarySection-mobile.PdpDdMobileSpineRingsEl")}
                  className="col-start-1 row-start-1 z-[3] flex w-[34px] flex-col justify-between place-self-stretch justify-self-center py-[50px]"
                >
                  {rings.map((i) => (
                    <div key={i} {...k("PdpDesignDiarySection-mobile.PdpDdMobileRingEl")} className={ringClass}>
                      <div {...k("PdpDesignDiarySection-mobile.PdpDdMobileRingBarEl")} className={ringBarClass} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
