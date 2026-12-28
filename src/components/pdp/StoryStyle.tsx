"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import story from "@/data/pdp/story.json";

const s = story.style;
const pairing = s.pairing;

type Slot = { left: number; top: number; w: number; h: number; rot: number; r: number; z: number };

const DESKTOP_SLOTS: Slot[] = [
  { left: 16.2, top: 36.27, w: 160, h: 195, rot: -10.34, r: 12, z: 1 },
  { left: 116.2, top: 20.35, w: 200, h: 243, rot: -3.05, r: 16, z: 2 },
  { left: 216.2, top: 0, w: 240, h: 292, rot: 0, r: 20, z: 5 },
  { left: 343.2, top: 19.36, w: 200, h: 243, rot: 3.05, r: 16, z: 2 },
  { left: 463.2, top: 36, w: 160, h: 195, rot: 10.34, r: 12, z: 1 },
];

const MOBILE_SLOTS: Slot[] = [
  { left: 12.88, top: 29.56, w: 127.64, h: 155.09, rot: -10.34, r: 12, z: 1 },
  { left: 52.71, top: 16.92, w: 159.31, h: 193.56, rot: -3.05, r: 16, z: 2 },
  { left: 92.88, top: 1, w: 191, h: 232, rot: 0, r: 20, z: 5 },
  { left: 153.87, top: 16.12, w: 159.31, h: 193.56, rot: 3.05, r: 16, z: 2 },
  { left: 209.48, top: 29.38, w: 127.64, h: 155.09, rot: 10.34, r: 12, z: 1 },
];

const NAV_ARROW = s.navArrow;

function LookCard({
  look,
  slotIndex,
  variant,
  onSelect,
}: {
  look: (typeof s.looks)[number];
  slotIndex: number;
  variant: "desktop" | "mobile";
  onSelect: () => void;
}) {
  const slot = (variant === "desktop" ? DESKTOP_SLOTS : MOBILE_SLOTS)[slotIndex];
  const featured = slotIndex === 2;
  const p = `PdpStyleEffortlesslySection-${variant}`;
  const prefix = variant === "desktop" ? "PdpSeDesktop" : "PdpSeMobile";
  const cardK = variant === "desktop" ? `${p}.${prefix}CarouselCardEl` : `${p}.${prefix}CarouselCardEl`;
  return (
    <button
      type="button"
      {...k(cardK)}
      aria-label={featured ? "Featured styling look" : "View styling look"}
      onClick={() => {
        if (!featured) onSelect();
      }}
      className="absolute box-border overflow-hidden border-4 border-card bg-ink/[.04] p-0 shadow-[0_0_24px_rgba(0,0,0,0.12)]"
      style={{
        left: slot.left,
        top: slot.top,
        width: slot.w,
        height: slot.h,
        borderRadius: slot.r,
        transform: `rotate(${slot.rot}deg)`,
        zIndex: slot.z,
        cursor: featured ? "default" : "pointer",
      }}
    >
      <div {...k(`${p}.${prefix}CarouselImgWrapEl`)} className="absolute inset-0 overflow-hidden">
        <Image
          {...k(`${p}.${prefix}CarouselImgEl`)}
          src={imageUrl(look.image, 480, 584)}
          alt=""
          fill
          sizes={variant === "desktop" ? "(min-width: 1024px) 270px, 0px" : "(max-width: 1023px) 191px, 0px"}
          className={`block size-full object-cover ${featured ? "scale-100" : "scale-[1.06]"}`}
        />
      </div>
    </button>
  );
}

/** KSHM PdpStyleEffortlesslySection: community look fan carousel and the pairing board (desktop scaled grid / mobile horizontal scroll). */
export function StoryStyle() {
  const [center, setCenter] = useState(2);
  const mobilePairRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mobilePairRef.current;
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, []);

  const slotOf = (i: number) => ((i - center + 5 + 2) % 5) - 2;
  const looks = s.looks;

  const pairArrows = (prefix: string) => (
    <>
      <span
        {...k(`${prefix}PairArrowsEl`)}
        className="-scale-x-100 bg-contain bg-center bg-no-repeat"
        style={{ width: 49.2, height: 12, backgroundImage: `url("${s.arrows}")` }}
      />
      <span {...k(`${prefix}PairLabelEl`)} className="flex-shrink-0 text-center text-[20px] font-medium leading-[24px] text-accent">
        {pairing.label}
      </span>
      <span
        {...k(`${prefix}PairArrowsEl`)}
        className="bg-contain bg-center bg-no-repeat"
        style={{ width: 49.2, height: 12, backgroundImage: `url("${s.arrows}")` }}
      />
    </>
  );

  const hotspotStyle = { backgroundImage: `url("${s.hotspot}")` };

  return (
    <div id="style" className="scroll-mt-[100px]">
      <div className="hidden lg:block">
        <section
          {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopOuterEl")}
          aria-label={s.title}
          className="flex w-full flex-col items-start gap-[10px] px-[30px]"
        >
          <div
            {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopStageEl")}
            className="relative mx-auto flex w-[min(100%,calc(888px*100vw/1280px))] items-center justify-center bg-card px-0 pb-[40px] pt-0"
          >
            <div
              {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopDecorEl")}
              className="pointer-events-none absolute left-1/2 top-[-11px] z-0 h-[138px] w-[144px] -translate-x-1/2 bg-contain bg-center bg-no-repeat"
              style={{ backgroundImage: `url("${s.decor}")` }}
            />
            <div {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopInnerEl")} className="relative z-[1] flex w-full flex-col items-center gap-[30px]">
              <div {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopHeaderEl")} className="flex w-full max-w-[540px] flex-col items-start gap-[16px]">
                <h2 {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopTitleEl")} className="w-full text-center text-[40px] font-[450] leading-[48px] text-ink">
                  {s.title}
                </h2>
                <p {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopSubtitleEl")} className="w-full text-center text-[18px] leading-[24.3px] text-muted">
                  {s.subtitle}
                </p>
              </div>
              <div {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopBodyEl")} className="flex w-full flex-col items-center gap-[40px]">
                <div {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopCarouselRowEl")} className="flex w-full items-center justify-center gap-[56px]">
                  <button
                    type="button"
                    {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopNavBtnEl")}
                    aria-label="Previous styling look"
                    onClick={() => setCenter((c) => (c + 4) % 5)}
                    className="my-auto flex size-[48px] flex-shrink-0 items-center justify-center rounded-[12px] bg-accent/10 p-[12px] text-accent"
                  >
                    <span className="inline-flex leading-[0]">
                      <Image src={NAV_ARROW} alt="" width={24} height={24} unoptimized className="block size-[24px] flex-shrink-0" />
                    </span>
                  </button>
                  <div
                    {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopCarouselEl")}
                    aria-label="Community styling carousel"
                    className="relative m-0 aspect-[639.4/292] w-[min(100%,calc(639.4px*100vw/1280px))] flex-shrink-0 [container-type:inline-size]"
                  >
                    <div
                      {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopCarouselInnerEl")}
                      className="absolute left-0 top-0 h-[292px] w-[639.4px] origin-top-left"
                      style={{ transform: "scale(calc(100cqw / 639.4px))" }}
                    >
                      {looks.map((look, i) => (
                        <LookCard key={look.image.id} look={look} slotIndex={slotOf(i) + 2} variant="desktop" onSelect={() => setCenter(i)} />
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopNavBtnEl")}
                    aria-label="Next styling look"
                    onClick={() => setCenter((c) => (c + 1) % 5)}
                    className="my-auto flex size-[48px] flex-shrink-0 items-center justify-center rounded-[12px] bg-accent/10 p-[12px] text-accent"
                  >
                    <span className="inline-flex leading-[0]">
                      <Image src={NAV_ARROW} alt="" width={24} height={24} unoptimized className="block size-[24px] flex-shrink-0 rotate-180" />
                    </span>
                  </button>
                </div>

                <div {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairBlockEl")} className="flex w-full flex-col items-start gap-[20px]">
                  <div {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopDividerRowEl")} className="flex w-full items-center justify-between gap-[20px]">
                    <p {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairHintEl")} className="m-0 max-w-[230px] flex-shrink-0 text-left text-[14px] leading-[18.9px] text-muted">
                      {pairing.hintLeft}
                    </p>
                    <div {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairTitleGroupEl")} className="flex flex-shrink-0 items-center gap-[24px]">
                      {pairArrows("PdpStyleEffortlesslySection-desktop.PdpSeDesktop")}
                    </div>
                    <p {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairHintEl")} className="m-0 max-w-[230px] flex-shrink-0 text-right text-[14px] leading-[18.9px] text-muted">
                      {pairing.hintRight}
                    </p>
                  </div>
                  <div
                    {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairGridEl")}
                    className="relative flex w-full items-center justify-between"
                    style={{ height: "calc(516px * 100vw / 1280px)" }}
                  >
                    <div
                      {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairSideColEl")}
                      className="relative aspect-[230/516] flex-shrink-0 [container-type:inline-size]"
                      style={{ width: "min(100%, calc(230px * 100vw / 1280px))" }}
                    >
                      <div
                        {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairSideColInnerEl")}
                        className="absolute left-0 top-0 box-border flex h-[516px] w-[230px] origin-top-left flex-col gap-[12px] rounded-[20px] border border-dashed border-accent/50 p-[12px]"
                        style={{ transform: "scale(calc(100cqw / 230px))" }}
                      >
                        {pairing.leftTiles.map((tile) => (
                          <div key={tile.id} {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairSideTileEl")} className="relative min-h-0 w-full flex-1 overflow-hidden rounded-[12px] bg-ink/[.04]">
                            <Image
                              {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairImgEl")}
                              src={imageUrl(tile, 460, 538)}
                              alt=""
                              fill
                              sizes="(min-width: 1024px) 230px, 0px"
                              className="absolute inset-0 block size-full rounded-[12px] object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div
                      {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairCenterTileEl")}
                      className="relative aspect-[396/516] flex-shrink-0 [container-type:inline-size]"
                      style={{ width: "min(100%, calc(396px * 100vw / 1280px))" }}
                    >
                      <div
                        {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairCenterTileInnerEl")}
                        className="absolute left-0 top-0 h-[516px] w-[396px] origin-top-left overflow-visible rounded-[12px]"
                        style={{ transform: "scale(calc(100cqw / 396px))" }}
                      >
                        <div
                          {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairCenterImgWrapEl")}
                          className="absolute inset-0 overflow-hidden rounded-[12px] bg-ink/[.04]"
                        >
                          <Image
                            {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairImgEl")}
                            src={imageUrl(pairing.center, 792, 1032)}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 396px, 0px"
                            className="absolute inset-0 block size-full rounded-[12px] object-cover"
                          />
                        </div>
                      </div>
                    </div>
                    <div
                      {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairSideColEl")}
                      className="relative aspect-[230/516] flex-shrink-0 [container-type:inline-size]"
                      style={{ width: "min(100%, calc(230px * 100vw / 1280px))" }}
                    >
                      <div
                        {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairSideColInnerEl")}
                        className="absolute left-0 top-0 box-border flex h-[516px] w-[230px] origin-top-left flex-col gap-[12px] rounded-[20px] border border-dashed border-accent/50 p-[12px]"
                        style={{ transform: "scale(calc(100cqw / 230px))" }}
                      >
                        {pairing.rightTiles.map((tile) => (
                          <div key={tile.id} {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairSideTileEl")} className="relative min-h-0 w-full flex-1 overflow-hidden rounded-[12px] bg-ink/[.04]">
                            <Image
                              {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairImgEl")}
                              src={imageUrl(tile, 460, 538)}
                              alt=""
                              fill
                              sizes="(min-width: 1024px) 230px, 0px"
                              className="absolute inset-0 block size-full rounded-[12px] object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div
                      {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairTopLinkEl")}
                      className="pointer-events-none absolute z-[3] aspect-[207/36]"
                      style={{
                        left: "calc(50% + (-214px * 100vw / 1280px))",
                        top: "calc(139px * 100vw / 1280px)",
                        width: "calc(207px * 100vw / 1280px)",
                      }}
                    >
                      <span
                        {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairConnectorEl")}
                        className="pointer-events-none absolute left-0 top-1/2 z-[2] h-0 border-t border-dashed border-accent/50"
                        style={{ width: "calc(182px * 100vw / 1280px)" }}
                      />
                      <span
                        {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairHotspotEl")}
                        className="pointer-events-none absolute left-[82.6087%] top-0 z-[3] h-full w-[17.3913%] bg-contain bg-center bg-no-repeat"
                        style={hotspotStyle}
                      />
                    </div>
                    <div
                      {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairBottomLinkEl")}
                      className="pointer-events-none absolute z-[3] aspect-[207/36]"
                      style={{
                        right: "calc(50% + (-214px * 100vw / 1280px))",
                        bottom: "calc(20px * 100vw / 1280px)",
                        width: "calc(207px * 100vw / 1280px)",
                      }}
                    >
                      <span
                        {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairConnectorEl")}
                        className="pointer-events-none absolute right-0 top-1/2 z-[2] h-0 border-t border-dashed border-accent/50"
                        style={{ width: "calc(182px * 100vw / 1280px)" }}
                      />
                      <span
                        {...k("PdpStyleEffortlesslySection-desktop.PdpSeDesktopPairHotspotEl")}
                        className="pointer-events-none absolute left-0 top-0 z-[3] h-full w-[17.3913%] bg-contain bg-center bg-no-repeat"
                        style={hotspotStyle}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="lg:hidden">
        <section
          {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobileOuterEl")}
          aria-label={s.title}
          className="relative isolate flex w-full flex-col items-stretch gap-[10px] overflow-hidden bg-card px-[20px] pb-[30px] pt-[36px]"
        >
          <div
            {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobileDecorEl")}
            className="pointer-events-none absolute left-1/2 top-[-15px] z-0 h-[120px] w-[125px] -translate-x-1/2 bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: `url("${s.decor}")` }}
          />
          <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobileStageEl")} className="relative z-[1] flex w-full flex-col items-center gap-[40px]">
            <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobileTopBlockEl")} className="flex w-full flex-col items-center gap-[24px]">
              <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobileHeaderEl")} className="flex w-full flex-col items-start gap-[16px]">
                <h2 {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobileTitleEl")} className="w-full text-center text-[32px] font-[450] leading-[38.4px] text-ink">
                  {s.title}
                </h2>
                <p {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobileSubtitleEl")} className="w-full text-center text-[16px] leading-[21.6px] text-muted">
                  {s.subtitle}
                </p>
              </div>
              <div
                {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobileCarouselEl")}
                aria-label="Community styling carousel"
                className="relative m-0 h-[233px] w-full max-w-[350px] self-center overflow-visible [touch-action:pan-y]"
              >
                {looks.map((look, i) => (
                  <LookCard key={look.image.id} look={look} slotIndex={slotOf(i) + 2} variant="mobile" onSelect={() => setCenter(i)} />
                ))}
              </div>
            </div>

            <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairBlockEl")} className="m-0 w-[calc(100%+40px)] self-stretch">
              <div
                ref={mobilePairRef}
                {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairScrollViewportEl")}
                className="w-full overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairScrollRowEl")} className="flex w-max flex-row items-start">
                  <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairScrollInsetEl")} className="w-[20px] flex-shrink-0" />
                  <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairScrollContentEl")} className="relative flex w-[724px] flex-shrink-0 flex-col gap-[20px]">
                    <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobileDividerRowEl")} className="grid w-[724px] flex-shrink-0 grid-cols-[186px_1fr_186px] items-center gap-x-[16px]">
                      <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairHintEl")} className="m-0 w-full min-w-0 text-left text-[12px] leading-[16.2px] text-muted">
                        {pairing.hintLeft}
                      </div>
                      <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairTitleGroupEl")} className="col-start-2 flex flex-row items-center justify-self-center gap-[24px]">
                        {pairArrows("PdpStyleEffortlesslySection-mobile.PdpSeMobile")}
                      </div>
                      <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairHintEl")} className="m-0 w-full min-w-0 text-right text-[12px] leading-[16.2px] text-muted">
                        {pairing.hintRight}
                      </div>
                    </div>
                    <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairGridEl")} className="relative flex h-[417px] w-[724px] flex-shrink-0 flex-row items-center gap-[16px]">
                      <div
                        {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairSideColEl")}
                        className="box-border flex h-full w-[186px] flex-shrink-0 flex-col gap-[12px] rounded-[20px] border border-dashed border-accent/50 p-[12px]"
                      >
                        {pairing.leftTiles.map((tile) => (
                          <div key={tile.id} {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairSideTileEl")} className="relative min-h-0 w-full flex-1 overflow-hidden rounded-[12px] bg-ink/[.04]">
                            <Image
                              {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairImgEl")}
                              src={imageUrl(tile, 320, 379)}
                              alt=""
                              fill
                              sizes="(max-width: 1023px) 160px, 0px"
                              className="absolute inset-0 block size-full rounded-[12px] object-cover"
                            />
                          </div>
                        ))}
                      </div>
                      <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairCenterTileEl")} className="relative h-full w-[320px] flex-shrink-0 overflow-visible rounded-[12px]">
                        <div
                          {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairCenterImgWrapEl")}
                          className="absolute inset-0 overflow-hidden rounded-[12px] bg-ink/[.04]"
                        >
                          <Image
                            {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairImgEl")}
                            src={imageUrl(pairing.center, 640, 834)}
                            alt=""
                            fill
                            sizes="(max-width: 1023px) 320px, 0px"
                            className="absolute inset-0 block size-full rounded-[12px] object-cover"
                          />
                        </div>
                      </div>
                      <div
                        {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairSideColEl")}
                        className="box-border flex h-full w-[186px] flex-shrink-0 flex-col gap-[12px] rounded-[20px] border border-dashed border-accent/50 p-[12px]"
                      >
                        {pairing.rightTiles.map((tile) => (
                          <div key={tile.id} {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairSideTileEl")} className="relative min-h-0 w-full flex-1 overflow-hidden rounded-[12px] bg-ink/[.04]">
                            <Image
                              {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairImgEl")}
                              src={imageUrl(tile, 320, 379)}
                              alt=""
                              fill
                              sizes="(max-width: 1023px) 160px, 0px"
                              className="absolute inset-0 block size-full rounded-[12px] object-cover"
                            />
                          </div>
                        ))}
                      </div>
                      <div
                        {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairTopLinkEl")}
                        className="pointer-events-none absolute left-[calc(50%-174px)] top-[112px] z-[3] aspect-[207/36] w-[169px]"
                      >
                        <span
                          {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairConnectorEl")}
                          className="pointer-events-none absolute left-0 top-1/2 z-[2] h-0 w-[148px] border-t border-dashed border-accent/50"
                        />
                        <span
                          {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairHotspotEl")}
                          className="pointer-events-none absolute left-[82.6087%] top-0 z-[3] h-full w-[17.3913%] bg-contain bg-center bg-no-repeat"
                          style={hotspotStyle}
                        />
                      </div>
                      <div
                        {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairBottomLinkEl")}
                        className="pointer-events-none absolute bottom-[16px] right-[calc(60%-248.82px)] z-[3] aspect-[207/36] w-[169px]"
                      >
                        <span
                          {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairConnectorEl")}
                          className="pointer-events-none absolute right-0 top-1/2 z-[2] h-0 w-[148px] border-t border-dashed border-accent/50"
                        />
                        <span
                          {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairHotspotEl")}
                          className="pointer-events-none absolute left-0 top-0 z-[3] h-full w-[17.3913%] bg-contain bg-center bg-no-repeat"
                          style={hotspotStyle}
                        />
                      </div>
                    </div>
                  </div>
                  <div {...k("PdpStyleEffortlesslySection-mobile.PdpSeMobilePairScrollInsetEl")} className="w-[20px] flex-shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
