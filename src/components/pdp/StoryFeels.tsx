import Image from "next/image";
import { brand } from "@/theme/tokens";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import story from "@/data/pdp/story.json";

const f = story.feelsDifferent;
const scale = (px: number) => `calc((${px}px * (-60px + 100vw)) / 1220px)`;

type Feature = (typeof f.left.features)[number];

/** Original Aakaura wordmark drawn inline so no third-party logo asset is used. */
function BrandWordmark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 68 32" className={className} role="img" aria-label={brand.name} fill="currentColor">
      <text x="34" y="22" textAnchor="middle" fontSize="18" fontWeight="500" className="font-display">
        {brand.name}
      </text>
    </svg>
  );
}

function DesktopFeature({ feat, align }: { feat: Feature; align: "left" | "right" }) {
  const p = "PdpFeelsDifferentSection-desktop";
  const text = (
    <div {...k(`${p}.PdpFdDesktopFeatureTextEl`)} className={`flex flex-col items-center gap-[4px] ${align === "left" ? "justify-end" : "justify-start"}`}>
      <span
        {...k(`${p}.PdpFdDesktopFeatureLabelEl`)}
        className={`whitespace-nowrap text-[16px] font-[450] leading-[19.2px] text-ink ${align === "left" ? "self-end text-right" : "self-start text-left"}`}
      >
        {feat.label}
      </span>
      <span
        {...k(`${p}.PdpFdDesktopFeatureSubEl`)}
        className={`whitespace-nowrap text-[14px] leading-[18.9px] text-muted ${align === "left" ? "self-end text-right" : "self-start text-left"}`}
      >
        {feat.sub}
      </span>
    </div>
  );
  const icon = (
    <div {...k(`${p}.PdpFdDesktopIconCircleEl`)} className="flex size-[44px] flex-shrink-0 items-center justify-center gap-[10px] rounded-[28px] border border-dashed border-ink/20 p-[12px]">
      <Image src={feat.icon} alt="" width={24} height={24} unoptimized className="size-[24px]" />
    </div>
  );
  return (
    <div {...k(`${p}.PdpFdDesktopFeatureRowEl`)} className="flex items-center" style={{ gap: scale(16) }}>
      {align === "left" ? (
        <>
          {text}
          {icon}
        </>
      ) : (
        <>
          {icon}
          {text}
        </>
      )}
    </div>
  );
}

function MobileFeature({ feat, align }: { feat: Feature; align: "left" | "right" }) {
  const p = "PdpFeelsDifferentSection-mobile";
  const text = (
    <div {...k(`${p}.PdpFdMobileFeatureTextEl`)} className={`flex flex-col items-center gap-[4px] ${align === "left" ? "justify-end" : "justify-start"}`}>
      <span
        {...k(`${p}.PdpFdMobileFeatureLabelEl`)}
        className={`whitespace-nowrap text-[14px] font-[450] leading-[16.8px] text-ink ${align === "left" ? "self-end text-right" : "self-start text-left"}`}
      >
        {feat.label}
      </span>
      <span
        {...k(`${p}.PdpFdMobileFeatureSubEl`)}
        className={`whitespace-nowrap text-[12px] leading-[16.2px] text-muted ${align === "left" ? "self-end text-right" : "self-start text-left"}`}
      >
        {feat.sub}
      </span>
    </div>
  );
  const icon = (
    <div {...k(`${p}.PdpFdMobileIconCircleEl`)} className="flex size-[44px] flex-shrink-0 items-center justify-center gap-[10px] rounded-[28px] border border-dashed border-ink/20 p-[12px]">
      <Image src={feat.icon} alt="" width={24} height={24} unoptimized className="size-[24px]" />
    </div>
  );
  return (
    <div {...k(`${p}.PdpFdMobileFeatureRowEl`)} className="flex items-center gap-[16px]">
      {align === "left" ? (
        <>
          {text}
          {icon}
        </>
      ) : (
        <>
          {icon}
          {text}
        </>
      )}
    </div>
  );
}

/** KSHM PdpFeelsDifferentSection: side-by-side comparison cards with model cut-outs, ellipse backdrops and feature lists. */
export function StoryFeels() {
  return (
    <>
      <div className="hidden lg:block">
        <section
          {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopSectionEl")}
          aria-label={`${f.titleLead} ${f.titleAccent}`}
          className="relative flex w-full flex-col items-start gap-[10px] p-[30px]"
        >
          <div {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopInnerRowEl")} className="relative isolate flex w-full items-start gap-[16px]">
            <div
              {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopTitleRowEl")}
              className="pointer-events-none absolute inset-x-0 top-[30px] z-[2] flex items-start gap-[30px]"
            >
              <span
                {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopTitleLeadEl")}
                className="flex-1 text-right text-[40px] font-[500] leading-[48px] text-card"
              >
                {f.titleLead}
              </span>
              <span
                {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopTitleAccentEl")}
                className="flex-1 text-left text-[40px] font-[500] leading-[48px] text-card"
              >
                {f.titleAccent}
              </span>
            </div>

            <div
              {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopCardEl")}
              className="relative aspect-[601/480] flex-shrink-0 overflow-hidden rounded-[12px] bg-ink/10"
              style={{ width: "min(50% - 8px, calc((601px * (-60px + 100vw)) / 1220px))" }}
            >
              <div
                {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopEllipseEl")}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rounded-full bg-card [clip-path:inset(0_50%_0_0)]"
                style={{ width: scale(339), height: scale(339) }}
              />
              <Image
                {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopModelImgEl")}
                src={imageUrl(f.left.model, 452, 1086)}
                alt=""
                width={226}
                height={543}
                sizes="(min-width: 1024px) 226px, 0px"
                className="pointer-events-none absolute right-0 top-0 w-auto select-none object-contain"
                style={{ height: scale(480) }}
              />
              <div
                {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopContentEl")}
                className="absolute right-[34.1098%] top-[24.5833%] z-[1] flex flex-col items-end"
                style={{ width: scale(222), gap: scale(28) }}
              >
                <p {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopCardTitleEl")} className="text-right text-[20px] font-medium leading-[24px] text-ink">
                  {f.left.title}
                </p>
                <div
                  {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopFeaturesEl")}
                  className="flex flex-col items-end"
                  style={{ width: scale(222), gap: scale(28) }}
                >
                  {f.left.features.map((feat) => (
                    <DesktopFeature key={feat.label} feat={feat} align="left" />
                  ))}
                </div>
              </div>
            </div>

            <div
              {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopCardEl")}
              className="relative aspect-[601/480] flex-shrink-0 overflow-hidden rounded-[12px] bg-accent/20"
              style={{ width: "min(50% - 8px, calc((601px * (-60px + 100vw)) / 1220px))" }}
            >
              <div
                {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopEllipseEl")}
                className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-card [clip-path:inset(0_0_0_50%)]"
                style={{ width: scale(339), height: scale(339) }}
              />
              <Image
                {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopModelImgEl")}
                src={imageUrl(f.right.model, 452, 1086)}
                alt=""
                width={226}
                height={543}
                sizes="(min-width: 1024px) 226px, 0px"
                className="pointer-events-none absolute left-0 top-0 w-auto select-none object-contain"
                style={{ height: scale(480) }}
              />
              <div
                {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopContentEl")}
                className="absolute left-[34.1098%] top-[22.9167%] z-[1] flex flex-col items-start"
                style={{ width: scale(222), gap: scale(28) }}
              >
                <span {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopLogoEl")} className="block h-[32px] w-[68px] text-ink">
                  <BrandWordmark className="block h-full w-full" />
                </span>
                <div
                  {...k("PdpFeelsDifferentSection-desktop.PdpFdDesktopFeaturesEl")}
                  className="flex flex-col items-start"
                  style={{ width: scale(222), gap: scale(28) }}
                >
                  {f.right.features.map((feat) => (
                    <DesktopFeature key={feat.label} feat={feat} align="right" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="lg:hidden">
        <section
          {...k("PdpFeelsDifferentSection-mobile.PdpFdMobileSectionEl")}
          aria-label={`${f.titleLead} ${f.titleAccent}`}
          className="flex w-full flex-shrink-0 flex-col items-stretch pb-[30px] pl-0 pr-0 pt-[36px]"
        >
          <div {...k("PdpFeelsDifferentSection-mobile.PdpFdMobileInnerColEl")} className="flex flex-shrink-0 flex-col items-stretch gap-[24px]">
            <h2 {...k("PdpFeelsDifferentSection-mobile.PdpFdMobileTitleEl")} className="flex-shrink-0 self-stretch px-[20px] text-[24px] font-bold leading-normal text-ink">
              <span {...k("PdpFeelsDifferentSection-mobile.PdpFdMobileTitleLeadEl")} className="inline text-[32px] font-[450] leading-[38.4px] text-muted">
                {f.titleLead}
              </span>{" "}
              <span {...k("PdpFeelsDifferentSection-mobile.PdpFdMobileTitleAccentEl")} className="inline text-[32px] font-[450] leading-[38.4px] text-ink">
                {f.titleAccent}
              </span>
            </h2>
            <div
              {...k("PdpFeelsDifferentSection-mobile.PdpFdMobileScrollWrapEl")}
              className="h-[377px] min-h-[377px] w-full flex-shrink-0 self-stretch overflow-x-auto overflow-y-hidden px-[20px] [scroll-padding-inline:20px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <div {...k("PdpFeelsDifferentSection-mobile.PdpFdMobileScrollInnerEl")} className="inline-flex h-[377px] min-h-[377px] w-max min-w-max items-stretch gap-[16px]">
                {[f.left, f.right].map((card, idx) => {
                  const isLeft = idx === 0;
                  const p = "PdpFeelsDifferentSection-mobile";
                  return (
                    <div
                      key={card.label}
                      {...k(`${p}.PdpFdMobileCardWrapEl`)}
                      className="flex h-[377px] min-h-[377px] w-[312px] min-w-[312px] flex-[0_0_312px] flex-col items-stretch gap-[10px]"
                    >
                      <div {...k(`${p}.PdpFdMobileHeaderRowEl`)} className="flex min-h-[17px] w-full min-w-[312px] flex-shrink-0 items-center justify-between self-stretch">
                        <span {...k(`${p}.PdpFdMobileHeaderLabelEl`)} className="text-[14px] leading-[16.8px] text-muted">
                          {card.label}
                        </span>
                        {isLeft ? (
                          <div {...k(`${p}.PdpFdMobileChevronGroupEl`)} className="flex h-[12px] w-[49.2px] flex-shrink-0 items-center justify-end">
                            <Image
                              {...k(`${p}.PdpFdMobileChevronImgEl`)}
                              src={f.chevron}
                              alt=""
                              width={49}
                              height={12}
                              unoptimized
                              className="pointer-events-none block h-[12px] w-[49.2px] select-none object-contain"
                            />
                          </div>
                        ) : (
                          <span {...k(`${p}.PdpFdMobileHeaderSpacerEl`)} className="block h-[12px] w-[41px] flex-shrink-0 opacity-0" />
                        )}
                      </div>
                      <div
                        {...k(`${p}.PdpFdMobileCardEl`)}
                        className={`relative block h-[350px] min-h-[350px] w-full flex-shrink-0 overflow-hidden rounded-[12px] ${isLeft ? "bg-ink/10" : "bg-accent/20"}`}
                      >
                        <div
                          {...k(`${p}.PdpFdMobileEllipseEl`)}
                          className={`absolute size-[240px] rounded-full bg-card ${
                            isLeft
                              ? "right-0 top-0 translate-x-1/2 -translate-y-1/2 [clip-path:inset(50%_50%_0_0)]"
                              : "bottom-0 left-0 -translate-x-1/2 translate-y-1/2 [clip-path:inset(0_0_50%_50%)]"
                          }`}
                        />
                        <Image
                          {...k(`${p}.PdpFdMobileModelImgEl`)}
                          src={imageUrl(card.model, 300, 720)}
                          alt=""
                          width={150}
                          height={360}
                          sizes="(max-width: 1023px) 150px, 0px"
                          className={`pointer-events-none absolute top-0 h-[360px] w-[150px] max-w-none flex-shrink-0 select-none object-contain ${
                            isLeft ? "right-0 left-auto object-[right_top]" : "left-0 right-auto object-[left_top]"
                          }`}
                        />
                        <div
                          {...k(`${p}.PdpFdMobileContentEl`)}
                          className={`absolute z-[1] flex w-[222px] flex-col gap-[40px] ${isLeft ? "right-[100px] items-end" : "left-[100px] items-start"} ${
                            isLeft ? "top-[33px]" : "top-[30px]"
                          }`}
                        >
                          {isLeft ? (
                            <p {...k(`${p}.PdpFdMobileCardTitleEl`)} className="text-right text-[18px] font-medium leading-[21.6px] text-ink">
                              {card.title}
                            </p>
                          ) : (
                            <span {...k(`${p}.PdpFdMobileLogoEl`)} className="block h-[28px] w-[59px] text-ink">
                              <BrandWordmark className="block h-full w-full" />
                            </span>
                          )}
                          <div
                            {...k(`${p}.PdpFdMobileFeaturesEl`)}
                            className={`flex h-[200px] w-[222px] flex-col justify-between ${isLeft ? "items-end" : "items-start"}`}
                          >
                            {card.features.map((feat) => (
                              <MobileFeature key={feat.label} feat={feat} align={isLeft ? "left" : "right"} />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
