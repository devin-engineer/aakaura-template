import Image from "next/image";
import { k } from "@/lib/parity";
import { imageUrl } from "@/lib/format";
import { brand } from "@/theme/tokens";
import listing from "@/data/listing.json";

const { thread, rows: ROWS } = listing.why;

/** Desktop and mobile render different trees in KSHM: desktop pairs the pill visual with a 120px icon disc
 *  and copy column; mobile stacks the pill above a 90px disc and the copy. */
export function FeatureTrio({ items, title }: { items: { h: string; p: string }[]; title?: [string, string] }) {
  const [a, b] = title ?? [`Why ${brand.name}`, "feels different?"];
  const [lead, ...rest] = a.split(" ");
  const brandRest = rest.join(" ");
  const rows = items.slice(0, 3).map((f, i) => ({ ...f, image: ROWS[i]?.image, icon: ROWS[i]?.icon }));
  const pillBg = (i: number) => ({ backgroundImage: `url(${imageUrl(rows[i].image ?? ROWS[0].image, 1000, 880)})` });

  return (
    <>
      {/* Desktop */}
      <section {...k("ShopAllWhyKshmSection-desktop.WhyOuterEl")} aria-labelledby="why-title" className="hidden overflow-hidden bg-surface px-[24px] pb-[64px] pt-[82px] lg:block">
        <div {...k("ShopAllWhyKshmSection-desktop.WhyInnerEl")} className="relative">
          <div {...k("ShopAllWhyKshmSection-desktop.WhyCardEl")} className="relative rounded-[20px] border border-line px-0 pb-[48px] pt-[6px]">
            <div {...k("ShopAllWhyKshmSection-desktop.ThreadLayerEl")} className="pointer-events-none absolute left-0 top-[4%] z-0 h-[96%] min-h-[200px] w-[90%]">
              <Image src={imageUrl(thread, 1251, 1680)} alt="" fill unoptimized sizes="90vw" className="block size-full object-contain object-center" />
            </div>
            <div {...k("ShopAllWhyKshmSection-desktop.WhyHeadlineRowEl")} className="relative z-[2] mx-auto mb-[-20px] flex -translate-y-1/2 justify-center px-[8px]">
              <div {...k("ShopAllWhyKshmSection-desktop.WhyHeadlinePillEl")} className="flex min-h-[62px] w-fit max-w-full items-center justify-center bg-card px-[20px]">
                <h2
                  {...k("ShopAllWhyKshmSection-desktop.WhyHeadlineH2El")}
                  id="why-title"
                  className="m-0 flex flex-wrap items-center justify-center gap-[12px] whitespace-nowrap text-center text-[52px] font-[425] leading-[62.4px] text-muted"
                >
                  <span {...k("ShopAllWhyKshmSection-desktop.KshmBrandEl")} className="whitespace-nowrap text-accent">
                    <span className="text-muted">{lead}</span> {brandRest}
                  </span>
                  <span>{b}</span>
                </h2>
              </div>
            </div>
            <div {...k("ShopAllWhyKshmSection-desktop.BlocksColumnEl")} className="relative z-[1] mt-[109px] flex w-full flex-col gap-[30px]">
              {rows.map((f, i) => {
                const visual = (
                  <div key={`v-${f.h}`} {...k("ShopAllWhyKshmSection-desktop.VisualRowWrapperEl")} className="relative flex-none">
                    <div {...k("ShopAllWhyKshmSection-desktop.VisualStageEl")} className="relative z-[1] aspect-[500/440] w-[39.0625vw] flex-none">
                      <div
                        {...k("ShopAllWhyKshmSection-desktop.PillLayerEl")}
                        className={`pointer-events-none size-full rounded-r-[50%] border border-accent bg-card bg-cover bg-center transition-colors duration-[450ms] ${i === 1 ? "scale-x-[-1]" : ""}`}
                        style={pillBg(i)}
                      />
                    </div>
                  </div>
                );
                const disc = (
                  <div {...k("ShopAllWhyKshmSection-desktop.IconDiscEl")} className="relative z-[3] flex size-[120px] flex-none items-center justify-center rounded-[50%] border-2 border-dashed border-accent/60 bg-card">
                    <Image src={imageUrl(f.icon ?? ROWS[0].icon, 64, 64)} alt="" width={64} height={64} unoptimized className="size-[64px] object-contain" />
                  </div>
                );
                const copy = (
                  <div
                    key={`c-${f.h}`}
                    {...k("ShopAllWhyKshmSection-desktop.CopyColEl")}
                    className={`relative flex min-w-0 max-w-[602px] flex-[1_1_0px] items-center gap-[40px] ${i === 1 ? "mx-[-60px] justify-end" : "ml-[-60px]"}`}
                  >
                    {i !== 1 && disc}
                    <div {...k("ShopAllWhyKshmSection-desktop.FeatureCopyWrapEl")} className={`flex min-w-0 flex-[1_1_0px] flex-col items-center justify-center gap-[12px] ${i === 1 ? "text-right" : "text-left"}`}>
                      <h3 {...k("ShopAllWhyKshmSection-desktop.FeatureTitleEl")} className="m-0 w-full text-[32px] font-[450] leading-[1.2] text-ink">
                        {f.h}
                      </h3>
                      <p {...k("ShopAllWhyKshmSection-desktop.FeatureBodyEl")} className="m-0 w-full text-[18px] leading-[1.35] text-muted">
                        {f.p}
                      </p>
                    </div>
                    {i === 1 && disc}
                  </div>
                );
                return (
                  <div
                    key={f.h}
                    {...k("ShopAllWhyKshmSection-desktop.FeatureRowEl")}
                    className={`flex w-full items-center ${i === 1 ? "ml-auto mr-[-30px] justify-end" : "ml-[-30px]"}`}
                  >
                    {i === 1 ? [copy, visual] : [visual, copy]}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile */}
      <section {...k("ShopAllWhyKshmSection-mobile.WhyOuterEl")} aria-label={a + " " + b} className="overflow-hidden bg-surface px-[16px] py-[70px] lg:hidden">
        <div {...k("ShopAllWhyKshmSection-mobile.WhyInnerEl")} className="relative">
          <div {...k("ShopAllWhyKshmSection-mobile.WhyCardEl")} className="relative rounded-[20px] border border-line px-0 pb-[40px] pt-[8px]">
            <div {...k("ShopAllWhyKshmSection-mobile.WhyHeadlineRowEl")} className="relative z-[2] mx-auto mb-[8px] flex -translate-y-[45%] justify-center px-[8px]">
              <div {...k("ShopAllWhyKshmSection-mobile.WhyHeadlinePillEl")} className="flex w-fit max-w-full items-center justify-center bg-card px-[16px]">
                <h2
                  {...k("ShopAllWhyKshmSection-mobile.WhyHeadlineH2El")}
                  className="m-0 grid grid-cols-1 items-center justify-center gap-[10px] text-center text-[32px] font-[425] leading-[38.4px] text-muted"
                >
                  <span {...k("ShopAllWhyKshmSection-mobile.KshmBrandEl")} className="text-accent">
                    <span className="text-muted">{lead}</span> {brandRest}
                  </span>
                  <span>{b}</span>
                </h2>
              </div>
            </div>
            <div {...k("ShopAllWhyKshmSection-mobile.BlocksColumnEl")} className="relative z-[1] flex w-full flex-col gap-[50px]">
              {rows.map((f, i) => {
                const rev = i === 1;
                const visual = (
                  <div key={`v-${f.h}`} {...k("ShopAllWhyKshmSection-mobile.VisualRowWrapperEl")} className="relative flex flex-1 justify-center">
                    <div
                      {...k("ShopAllWhyKshmSection-mobile.VisualStageEl")}
                      className={`relative z-[1] w-full flex-none ${rev ? "flex flex-col items-end justify-end" : ""}`}
                    >
                      <div
                        {...k("ShopAllWhyKshmSection-mobile.PillLayerEl")}
                        className={`pointer-events-none relative z-0 h-[300px] w-[319px] rounded-r-[200px] border-y border-r border-accent bg-card bg-cover bg-center transition-colors duration-[450ms] ${rev ? "mr-[-2px] scale-x-[-1]" : "ml-[-2px]"}`}
                        style={pillBg(i)}
                      />
                    </div>
                  </div>
                );
                const copy = (
                  <div
                    key={`c-${f.h}`}
                    {...k("ShopAllWhyKshmSection-mobile.CopyColWrapEl")}
                    className={`relative z-[2] mt-[-45px] flex flex-col gap-[29px] px-[16px] ${rev ? "mr-[16px] items-end" : "ml-[16px] items-start"}`}
                  >
                    <div {...k("ShopAllWhyKshmSection-mobile.IconDiscEl")} className="relative z-[3] flex size-[90px] flex-none items-center justify-center rounded-[50%] border-2 border-dashed border-accent/60 bg-card">
                      <Image src={imageUrl(f.icon ?? ROWS[0].icon, 48, 48)} alt="" width={48} height={48} unoptimized className="size-[48px] object-contain" />
                    </div>
                    <div {...k("ShopAllWhyKshmSection-mobile.CopyColEl")} className={`flex w-full min-w-0 flex-auto flex-col gap-[12px] ${rev ? "items-end text-right" : "items-start text-left"}`}>
                      <div {...k("ShopAllWhyKshmSection-mobile.FeatureCopyWrapEl")} className="contents">
                        <h3 {...k("ShopAllWhyKshmSection-mobile.FeatureTitleEl")} className="m-0 w-full text-[24px] font-[450] leading-[1.2] text-ink">
                          {f.h}
                        </h3>
                        <p {...k("ShopAllWhyKshmSection-mobile.FeatureBodyEl")} className="m-0 w-full text-[16px] leading-[1.35] text-muted">
                          {f.p}
                        </p>
                      </div>
                    </div>
                  </div>
                );
                return (
                  <div
                    key={f.h}
                    {...k("ShopAllWhyKshmSection-mobile.FeatureRowEl")}
                    className={`flex w-[calc(100%+16px)] flex-col items-stretch ${rev ? "mr-[-16px]" : "ml-[-16px]"}`}
                  >
                    {visual}
                    {copy}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
