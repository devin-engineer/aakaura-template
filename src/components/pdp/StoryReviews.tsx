"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircleIcon, ChevronDown, SortIcon, StarIcon } from "../icons";
import { k } from "@/lib/parity";
import story from "@/data/pdp/story.json";
import type { Rating, Review } from "@/lib/types";

const r = story.reviews;
const PAGE = 7;
const SORTS = ["Most Recent", "Highest Rated", "Lowest Rated"] as const;

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

const pillBtn =
  "flex items-center justify-center gap-[10px] rounded-[20px] border border-line bg-accent px-[20px] py-[10px] text-center text-[14px] font-medium leading-[16.8px] text-accent-ink whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const seeMoreBtn =
  "flex items-center justify-center gap-[10px] rounded-[24px] border-[0.7px] border-ink bg-card py-[10px] pl-[24px] pr-[20px] text-center text-[14px] font-medium leading-[16.8px] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** KSHM PdpReviewsSection: titled panel with rating summary, bars, toolbar, review cards and "See more". */
export function StoryReviews({ rating, reviews }: { rating: Rating; reviews: Review[] }) {
  const [sort, setSort] = useState(0);
  const [shown, setShown] = useState(PAGE);

  const total = rating?.count ?? reviews.length;
  const average = rating?.average ?? (reviews.length ? reviews.reduce((s, x) => s + x.rating, 0) / reviews.length : 0);
  const bars = [5, 4, 3, 2, 1].map((star) => ({ star, count: reviews.filter((x) => Math.round(x.rating) === star).length }));
  const maxBar = Math.max(1, reviews.length);
  const sorted = [...reviews].sort((a, b) => (sort === 0 ? b.date.localeCompare(a.date) : sort === 1 ? b.rating - a.rating : a.rating - b.rating));
  const visible = sorted.slice(0, shown);
  const hasMore = shown < sorted.length;
  const rows = Array.from({ length: Math.ceil(visible.length / 2) }, (_, i) => visible.slice(i * 2, i * 2 + 2));
  const empty = reviews.length === 0;
  const avgText = average.toFixed(1);

  const stars = (n: number, size: number, gap: string, rowK: string) => (
    <div {...k(rowK)} role="img" aria-label={`${n} out of 5 stars`} className={`flex items-center ${gap}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} size={size} className={i < n ? "text-accent" : "text-ink/20"} />
      ))}
    </div>
  );

  const sortButton = (vp: "Desktop" | "Mobile") => (
    <div {...k(`PdpReviewsSection-${vp.toLowerCase()}.PdpRev${vp}SortWrapEl`)} className="relative flex flex-none items-center">
      <button
        type="button"
        {...k(`PdpReviewsSection-${vp.toLowerCase()}.PdpRev${vp}SortBtnEl`)}
        aria-label="Sort reviews"
        onClick={() => setSort((s) => (s + 1) % SORTS.length)}
        className="flex items-center gap-[8px] rounded-[20px] border border-line px-[12px] py-[10px] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span {...k(`PdpReviewsSection-${vp.toLowerCase()}.PdpRev${vp}SortLabelRowEl`)} className="inline-flex items-center gap-[8px]">
          <SortIcon size={15} strokeWidth={2} />
          <span {...k(`PdpReviewsSection-${vp.toLowerCase()}.PdpRev${vp}SortTextEl`)} className="text-center text-[14px] leading-[18.9px] text-ink">
            {SORTS[sort]}
          </span>
          <ChevronDown size={16} strokeWidth={2} />
        </span>
      </button>
    </div>
  );

  const showing = `Showing 1-${visible.length} of ${total}`;
  const write = (vp: "Desktop" | "Mobile", extra = "") => (
    <Link href="/contact-us" {...k(`PdpReviewsSection-${vp.toLowerCase()}.PdpRev${vp}WriteReviewBtnEl`)} className={`${pillBtn} ${extra}`}>
      {r.writeLabel}
    </Link>
  );

  const emptyState = (
    <div className="flex w-full flex-col items-center gap-[16px] py-[24px] text-center">
      <p className="text-[24px] font-[450] leading-[28.8px] text-ink">{r.emptyTitle}</p>
      <p className="text-[16px] leading-[21.6px] text-muted">{r.emptyBody}</p>
    </div>
  );

  const seeMore = (vp: "Desktop" | "Mobile") =>
    hasMore && (
      <div {...k(`PdpReviewsSection-${vp.toLowerCase()}.PdpRev${vp}SeeMoreWrapEl`)} className="relative z-[2] -mt-[20px] flex items-center justify-center">
        <button type="button" {...k(`PdpReviewsSection-${vp.toLowerCase()}.PdpRev${vp}SeeMoreBtnEl`)} onClick={() => setShown((n) => n + PAGE)} className={seeMoreBtn}>
          <span {...k(`PdpReviewsSection-${vp.toLowerCase()}.PdpRev${vp}SeeMoreLabelRowEl`)} className="flex items-center gap-[8px] text-[14px] font-medium leading-[16.8px] text-ink">
            See more
            <span {...k(`PdpReviewsSection-${vp.toLowerCase()}.PdpRev${vp}SeeMoreIconEl`)} className="flex items-center justify-center">
              <ChevronDown size={16} />
            </span>
          </span>
        </button>
      </div>
    );

  const fade = (vp: "Desktop" | "Mobile") =>
    hasMore && (
      <div
        {...k(`PdpReviewsSection-${vp.toLowerCase()}.PdpRev${vp}CollapsedFadeEl`)}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[96px] bg-[linear-gradient(rgb(255_255_255/0)_0%,theme(colors.card)_88%)]"
      />
    );

  return (
    <div id="reviews" className="scroll-mt-[100px]">
      <div className="hidden lg:block">
        <section {...k("PdpReviewsSection-desktop.PdpRevDesktopOuterEl")} aria-label="Customer reviews" className="relative px-[30px] pb-[28px] pt-[59px]">
          <div {...k("PdpReviewsSection-desktop.PdpRevDesktopTitleBarEl")} className="pointer-events-none absolute inset-x-[30px] top-[40px] z-[1] flex h-[38px] items-center justify-center">
            <div {...k("PdpReviewsSection-desktop.PdpRevDesktopTitlePillEl")} className="pointer-events-auto flex items-center justify-center bg-card px-[14px]">
              <h2 {...k("PdpReviewsSection-desktop.PdpRevDesktopTitleEl")} className="whitespace-nowrap text-[32px] font-[450] leading-[38.4px] text-ink">
                {r.title}
              </h2>
            </div>
          </div>
          <div {...k("PdpReviewsSection-desktop.PdpRevDesktopPanelEl")} className="flex w-full flex-col items-start gap-[30px] rounded-[20px] border border-line bg-card px-[30px] pb-[20px] pt-[60px]">
            {empty ? (
              <>
                {emptyState}
                <div className="flex w-full justify-center">{write("Desktop")}</div>
              </>
            ) : (
              <>
                <div {...k("PdpReviewsSection-desktop.PdpRevDesktopSummaryEl")} className="flex w-full items-end justify-center gap-[30px]">
                  <div {...k("PdpReviewsSection-desktop.PdpRevDesktopRatingColEl")} className="flex w-[267px] flex-col items-start justify-between gap-[16px]">
                    <div {...k("PdpReviewsSection-desktop.PdpRevDesktopBigRatingRowEl")} className="flex items-center gap-[16px]">
                      <StarIcon size={42} className="text-accent" />
                      <span {...k("PdpReviewsSection-desktop.PdpRevDesktopBigRatingNumEl")} className="text-[52px] font-[450] leading-[62.4px] text-ink">
                        {avgText}
                      </span>
                    </div>
                    <p {...k("PdpReviewsSection-desktop.PdpRevDesktopRatingBasedOnEl")} className="w-[267px] text-[20px] leading-[27px] text-muted">
                      Based on {total} ratings
                      <span {...k("PdpReviewsSection-desktop.PdpRevDesktopRatingAuditedEl")} className="mt-[4px] flex items-center justify-start gap-[4px] text-[17px] leading-[22.95px] text-muted">
                        (Authenticated by
                        <span {...k("PdpReviewsSection-desktop.PdpRevDesktopRatingAuditedBrandEl")} className="text-[17px] italic leading-[22.95px] text-muted">
                          {r.auditedBy}
                        </span>
                        <CheckCircleIcon size={14} strokeWidth={2} className="text-accent" />)
                      </span>
                    </p>
                  </div>
                  <div {...k("PdpReviewsSection-desktop.PdpRevDesktopDividerLineEl")} className="h-[111px] w-px flex-none self-center bg-line" />
                  <div {...k("PdpReviewsSection-desktop.PdpRevDesktopBarsColEl")} className="grid w-[280px] grid-cols-[auto_minmax(140px,1fr)_max-content] gap-x-[12px] gap-y-[4px]">
                    {bars.map((b) => (
                      <div key={b.star} {...k("PdpReviewsSection-desktop.PdpRevDesktopBarRowEl")} className="col-span-full grid grid-cols-subgrid items-center">
                        <div {...k("PdpReviewsSection-desktop.PdpRevDesktopBarStarGroupEl")} className="flex w-[31px] flex-none items-center gap-[6px]">
                          <StarIcon size={16} className="text-ink/40" />
                          <span {...k("PdpReviewsSection-desktop.PdpRevDesktopBarLabelEl")} className="text-[14px] leading-[18.9px] text-ink/40">
                            {b.star}
                          </span>
                        </div>
                        <div {...k("PdpReviewsSection-desktop.PdpRevDesktopBarTrackEl")} className="relative h-[4px] w-full min-w-0 overflow-hidden rounded-[2px] bg-line">
                          <div {...k("PdpReviewsSection-desktop.PdpRevDesktopBarFillEl")} className="absolute left-0 top-0 h-[4px] rounded-[2px] bg-accent" style={{ width: `${(b.count / maxBar) * 100}%` }} />
                        </div>
                        <span {...k("PdpReviewsSection-desktop.PdpRevDesktopBarLabelEl")} className="whitespace-nowrap text-left text-[14px] leading-[18.9px] text-ink/40">
                          ({b.count})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div {...k("PdpReviewsSection-desktop.PdpRevDesktopControlsColEl")} className="flex w-full flex-col items-start gap-[16px]">
                  <div {...k("PdpReviewsSection-desktop.PdpRevDesktopToolbarRowEl")} className="flex w-full items-center justify-between">
                    <div {...k("PdpReviewsSection-desktop.PdpRevDesktopToolbarLeftEl")} className="flex min-w-0 flex-1 items-center gap-[20px]">
                      {sortButton("Desktop")}
                      <span {...k("PdpReviewsSection-desktop.PdpRevDesktopShowingCountEl")} className="min-w-0 flex-1 text-left text-[14px] font-[450] leading-[16.8px] text-ink">
                        {showing}
                      </span>
                    </div>
                    {write("Desktop")}
                  </div>
                  <hr {...k("PdpReviewsSection-desktop.PdpRevDesktopToolbarDividerEl")} className="m-0 w-full border-0 border-t border-line" />
                </div>
                <div {...k("PdpReviewsSection-desktop.PdpRevDesktopCollapsibleBodyEl")} className="relative flex w-full flex-col items-start gap-[30px] pb-[24px]">
                  {fade("Desktop")}
                  <div {...k("PdpReviewsSection-desktop.PdpRevDesktopReviewGridEl")} className="flex w-full flex-col items-stretch gap-[24px]">
                    {rows.map((row) => (
                      <div key={row[0].id} {...k("PdpReviewsSection-desktop.PdpRevDesktopReviewGridRowEl")} className="flex items-stretch gap-[24px]">
                        {row.map((rv) => (
                          <article key={rv.id} {...k("PdpReviewsSection-desktop.PdpRevDesktopReviewCardEl")} className="flex min-w-0 flex-[1_1_0px] flex-col items-start gap-[10px] rounded-[12px] bg-ink/[.03] p-[16px]">
                            <div {...k("PdpReviewsSection-desktop.PdpRevDesktopReviewCardInnerEl")} className="flex w-full flex-col items-start gap-[16px]">
                              <div {...k("PdpReviewsSection-desktop.PdpRevDesktopReviewMetaRowEl")} className="flex w-full items-end justify-between">
                                {stars(rv.rating, 20, "gap-[6px]", "PdpReviewsSection-desktop.PdpRevDesktopStarRowEl")}
                                <span {...k("PdpReviewsSection-desktop.PdpRevDesktopTimestampEl")} className="flex-none text-right text-[14px] leading-[18.9px] text-muted">
                                  {dateFmt.format(new Date(rv.date))}
                                </span>
                              </div>
                              <div {...k("PdpReviewsSection-desktop.PdpRevDesktopReviewTextBlockEl")} className="flex w-full flex-col items-start gap-[4px]">
                                {rv.title && (
                                  <h3 {...k("PdpReviewsSection-desktop.PdpRevDesktopReviewTitleEl")} className="w-full text-[20px] font-[450] leading-[24px] text-ink">
                                    {rv.title}
                                  </h3>
                                )}
                                <p {...k("PdpReviewsSection-desktop.PdpRevDesktopReviewCardBodyTextEl")} className="line-clamp-3 w-full text-[16px] leading-[21.6px] text-muted">
                                  {rv.body}
                                </p>
                              </div>
                              <div {...k("PdpReviewsSection-desktop.PdpRevDesktopReviewerRowEl")} className="flex w-full items-center gap-[8px]">
                                <div {...k("PdpReviewsSection-desktop.PdpRevDesktopReviewerNameGroupEl")} className="flex items-center gap-[6px]">
                                  <span {...k("PdpReviewsSection-desktop.PdpRevDesktopReviewerNameEl")} className="text-[14px] font-medium leading-[16.8px] text-ink">
                                    {rv.author}
                                  </span>
                                  <CheckCircleIcon size={14} strokeWidth={2} className="text-accent" />
                                </div>
                                <div {...k("PdpReviewsSection-desktop.PdpRevDesktopReviewerSepEl")} className="h-[19px] w-px flex-none bg-line" />
                                <span {...k("PdpReviewsSection-desktop.PdpRevDesktopProductNameEl")} className="text-[14px] leading-[18.9px] text-ink">
                                  {r.verifiedLabel}
                                </span>
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
          {seeMore("Desktop")}
        </section>
      </div>

      <div className="lg:hidden">
        <section {...k("PdpReviewsSection-mobile.PdpRevMobileOuterEl")} aria-label="Customer reviews" className="relative px-[20px] pb-[38px] pt-[53px]">
          <div {...k("PdpReviewsSection-mobile.PdpRevMobileTitleBarEl")} className="pointer-events-none absolute inset-x-[20px] top-[36px] z-[1] flex h-[34px] flex-col items-center justify-center">
            <div {...k("PdpReviewsSection-mobile.PdpRevMobileTitlePillEl")} className="pointer-events-auto flex items-center justify-center bg-card px-[10px]">
              <h2 {...k("PdpReviewsSection-mobile.PdpRevMobileTitleEl")} className="whitespace-nowrap text-center text-[28px] font-[450] leading-[33.6px] text-ink">
                {r.title}
              </h2>
            </div>
          </div>
          <div {...k("PdpReviewsSection-mobile.PdpRevMobilePanelEl")} className="flex w-full flex-col items-start gap-[30px] rounded-[20px] border border-line bg-card px-[16px] pb-[20px] pt-[50px]">
            {empty ? (
              <>
                {emptyState}
                <div className="flex w-full justify-center">{write("Mobile")}</div>
              </>
            ) : (
              <>
                <div {...k("PdpReviewsSection-mobile.PdpRevMobileSummaryEl")} className="flex w-full flex-col items-center gap-[30px]">
                  <div {...k("PdpReviewsSection-mobile.PdpRevMobileRatingColEl")} className="flex w-[267px] flex-col items-center gap-[16px]">
                    <div {...k("PdpReviewsSection-mobile.PdpRevMobileBigRatingRowEl")} className="flex items-center gap-[16px]">
                      <StarIcon size={42} className="text-accent" />
                      <span {...k("PdpReviewsSection-mobile.PdpRevMobileBigRatingNumEl")} className="text-[48px] font-[450] leading-[57.6px] text-ink">
                        {avgText}
                      </span>
                    </div>
                    <p {...k("PdpReviewsSection-mobile.PdpRevMobileRatingBasedOnEl")} className="w-[267px] text-center text-[18px] leading-[24.3px] text-muted">
                      Based on {total} ratings
                      <span {...k("PdpReviewsSection-mobile.PdpRevMobileRatingAuditedEl")} className="mt-[4px] flex items-center justify-center gap-[4px] text-center text-[13px] leading-[17.55px] text-muted">
                        (Authenticated by
                        <span {...k("PdpReviewsSection-mobile.PdpRevMobileRatingAuditedBrandEl")} className="ml-[3px] text-[13px] italic leading-[17.55px] text-muted">
                          {r.auditedBy}
                        </span>
                        <CheckCircleIcon size={14} strokeWidth={2} className="text-accent" />)
                      </span>
                    </p>
                  </div>
                  <div {...k("PdpReviewsSection-mobile.PdpRevMobileBarsColEl")} className="grid w-[267px] max-w-full grid-cols-[auto_minmax(0px,1fr)_max-content] gap-x-[12px] gap-y-[4px] self-center">
                    {bars.map((b) => (
                      <div key={b.star} {...k("PdpReviewsSection-mobile.PdpRevMobileBarRowEl")} className="col-span-full grid grid-cols-subgrid items-center">
                        <div {...k("PdpReviewsSection-mobile.PdpRevMobileBarStarGroupEl")} className="flex w-[31px] flex-none items-center gap-[6px]">
                          <StarIcon size={16} className="text-ink/40" />
                          <span {...k("PdpReviewsSection-mobile.PdpRevMobileBarLabelEl")} className="text-[14px] leading-[18.9px] text-ink/40">
                            {b.star}
                          </span>
                        </div>
                        <div {...k("PdpReviewsSection-mobile.PdpRevMobileBarTrackEl")} className="relative h-[4px] w-full min-w-0 overflow-hidden rounded-[2px] bg-line">
                          <div {...k("PdpReviewsSection-mobile.PdpRevMobileBarFillEl")} className="absolute left-0 top-0 h-[4px] rounded-[2px] bg-accent" style={{ width: `${(b.count / maxBar) * 100}%` }} />
                        </div>
                        <span {...k("PdpReviewsSection-mobile.PdpRevMobileBarLabelEl")} className="whitespace-nowrap text-left text-[14px] leading-[18.9px] text-ink/40">
                          ({b.count})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div {...k("PdpReviewsSection-mobile.PdpRevMobileControlsColEl")} className="flex w-full flex-col items-center gap-[16px]">
                  {write("Mobile", "h-[40px]")}
                  <div {...k("PdpReviewsSection-mobile.PdpRevMobileControlsBelowEl")} className="flex w-full flex-col items-start gap-[12px]">
                    <hr {...k("PdpReviewsSection-mobile.PdpRevMobileToolbarDashedEl")} className="m-0 w-full border-0 border-t border-dashed border-line" />
                    <div {...k("PdpReviewsSection-mobile.PdpRevMobileToolbarRowEl")} className="flex w-full items-center justify-between gap-[20px]">
                      {sortButton("Mobile")}
                      <span {...k("PdpReviewsSection-mobile.PdpRevMobileShowingCountEl")} className="flex-1 whitespace-nowrap text-right text-[12px] font-[450] leading-[14.4px] text-ink">
                        {showing}
                      </span>
                    </div>
                  </div>
                  <hr {...k("PdpReviewsSection-mobile.PdpRevMobileToolbarDividerEl")} className="m-0 w-full border-0 border-t border-line" />
                </div>
                <div {...k("PdpReviewsSection-mobile.PdpRevMobileCollapsibleBodyEl")} className="relative flex w-full flex-col items-start gap-[30px] pb-[24px]">
                  {fade("Mobile")}
                  <div {...k("PdpReviewsSection-mobile.PdpRevMobileReviewListEl")} className="flex w-full flex-col items-start gap-[24px]">
                    {visible.map((rv) => (
                      <article key={rv.id} {...k("PdpReviewsSection-mobile.PdpRevMobileReviewItemEl")} className="flex w-full flex-col items-start gap-[16px]">
                        <div {...k("PdpReviewsSection-mobile.PdpRevMobileReviewBodyEl")} className="flex w-full flex-col items-start gap-[36px]">
                          <div {...k("PdpReviewsSection-mobile.PdpRevMobileReviewMetaAreaEl")} className="flex w-full flex-col items-start gap-[16px]">
                            <div {...k("PdpReviewsSection-mobile.PdpRevMobileReviewMetaRowEl")} className="flex w-full items-end justify-between">
                              {stars(rv.rating, 16, "gap-[4px]", "PdpReviewsSection-mobile.PdpRevMobileStarRowEl")}
                              <span {...k("PdpReviewsSection-mobile.PdpRevMobileTimestampEl")} className="whitespace-nowrap text-right text-[14px] leading-[18.9px] text-muted">
                                {dateFmt.format(new Date(rv.date))}
                              </span>
                            </div>
                            <div {...k("PdpReviewsSection-mobile.PdpRevMobileReviewTextBlockEl")} className="flex w-full flex-col items-start gap-[12px]">
                              {rv.title && (
                                <h3 {...k("PdpReviewsSection-mobile.PdpRevMobileReviewTitleEl")} className="w-full text-[18px] font-[450] leading-[21.6px] text-ink">
                                  {rv.title}
                                </h3>
                              )}
                              <p {...k("PdpReviewsSection-mobile.PdpRevMobileReviewBodyTextEl")} className="line-clamp-3 w-full text-[16px] leading-[21.6px] text-muted">
                                {rv.body}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div {...k("PdpReviewsSection-mobile.PdpRevMobileReviewerRowEl")} className="flex w-full items-center gap-[8px]">
                          <div {...k("PdpReviewsSection-mobile.PdpRevMobileReviewerNameGroupEl")} className="flex items-center gap-[6px]">
                            <span {...k("PdpReviewsSection-mobile.PdpRevMobileReviewerNameEl")} className="whitespace-nowrap text-[14px] font-medium leading-[16.8px] text-ink">
                              {rv.author}
                            </span>
                            <CheckCircleIcon size={14} strokeWidth={2} className="text-accent" />
                          </div>
                          <span {...k("PdpReviewsSection-mobile.PdpRevMobileReviewerSepEl")} className="h-[19px] w-px flex-none border-l border-line" />
                          <span {...k("PdpReviewsSection-mobile.PdpRevMobileProductNameEl")} className="text-[12px] leading-[16.2px] text-ink">
                            {r.verifiedLabel}
                          </span>
                        </div>
                        <hr {...k("PdpReviewsSection-mobile.PdpRevMobileReviewDividerEl")} className="m-0 w-full border-0 border-t border-dashed border-ink/20" />
                      </article>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
          {seeMore("Mobile")}
        </section>
      </div>
    </div>
  );
}
