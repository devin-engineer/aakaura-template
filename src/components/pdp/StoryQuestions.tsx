"use client";

import Image from "next/image";
import { useState } from "react";
import { Collapse } from "../Accordion";
import { k } from "@/lib/parity";
import story from "@/data/pdp/story.json";

const q = story.questions;
const r = story.reviews;

type Faq = { q: string; a: string };

const DESKTOP_VISIBLE = 4;
const CARD_STEP = 328;

function SeeMoreButton({ expanded, onClick, btnK, labelK, iconK }: { expanded: boolean; onClick: () => void; btnK: string; labelK: string; iconK: string }) {
  return (
    <button
      type="button"
      {...k(btnK)}
      aria-expanded={expanded}
      onClick={onClick}
      className="flex items-center justify-center gap-[10px] rounded-[24px] border border-ink bg-card py-[10px] pl-[24px] pr-[20px] text-center text-[14px] font-medium leading-[16.8px] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span {...k(labelK)} className="flex items-center gap-[8px] text-[14px] font-medium leading-[16.8px] text-ink">
        {expanded ? "See less" : "See more"}
        <span {...k(iconK)} className="flex size-[16px] items-center justify-center">
          <Image
            src={r.seeMoreIcon}
            alt=""
            width={16}
            height={16}
            unoptimized
            className={`size-[16px] transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          />
        </span>
      </span>
    </button>
  );
}

/** KSHM PdpQuestionsSection: question cards inside a soft panel (desktop: 4 + See more; mobile: snap carousel with dots). */
export function StoryQuestions({ faqs }: { faqs: Faq[] }) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(0);
  const hasMore = faqs.length > DESKTOP_VISIBLE;
  const visible = expanded ? faqs : faqs.slice(0, DESKTOP_VISIBLE);
  const extra = faqs.slice(DESKTOP_VISIBLE);

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const i = Math.max(0, Math.min(faqs.length - 1, Math.round(e.currentTarget.scrollLeft / CARD_STEP)));
    if (i !== active) setActive(i);
  };

  return (
    <>
      <div className="hidden lg:block">
        <section
          {...k("PdpQuestionsSection-desktop.PdpQDesktopOuterEl")}
          aria-label={`${q.titleLead} ${q.titleRest}`}
          className="flex flex-col items-center px-[30px] pb-[28px] pt-0"
        >
          <div
            {...k("PdpQuestionsSection-desktop.PdpQDesktopPanelEl")}
            className="relative isolate flex w-full items-start justify-center overflow-hidden rounded-[20px] bg-ink/[.03] px-0 pb-[44px] pt-[40px]"
          >
            <div {...k("PdpQuestionsSection-desktop.PdpQDesktopDecorWrapEl")} className="pointer-events-none absolute right-[-23px] top-[9.5px] size-[150px]" />
            <div {...k("PdpQuestionsSection-desktop.PdpQDesktopColumnEl")} className="relative z-0 flex w-full max-w-[808px] flex-col items-start gap-[30px]">
              <div {...k("PdpQuestionsSection-desktop.PdpQDesktopTitleBlockEl")} className="relative self-stretch">
                <h2 {...k("PdpQuestionsSection-desktop.PdpQDesktopTitleEl")} className="text-[24px] font-bold leading-normal text-ink">
                  <span {...k("PdpQuestionsSection-desktop.PdpQDesktopTitleLeadEl")} className="inline text-[32px] font-[450] leading-[38.4px] text-accent">
                    {q.titleLead}
                  </span>
                  <span {...k("PdpQuestionsSection-desktop.PdpQDesktopTitleRestEl")} className="ml-[10px] inline text-[32px] font-[450] leading-[38.4px] text-ink opacity-60">
                    {q.titleRest}
                  </span>
                </h2>
              </div>
              <div {...k("PdpQuestionsSection-desktop.PdpQDesktopCardStackEl")} className="flex flex-col items-start gap-[16px] self-stretch">
                {visible.map((f, i) => (
                  <article
                    key={i}
                    {...k("PdpQuestionsSection-desktop.PdpQDesktopCardEl")}
                    className="flex w-full flex-col items-start gap-[10px] rounded-[12px] bg-card p-[20px] shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
                  >
                    <div {...k("PdpQuestionsSection-desktop.PdpQDesktopCardInnerEl")} className="flex w-full flex-col items-start gap-[8px]">
                      <p {...k("PdpQuestionsSection-desktop.PdpQDesktopQuestionEl")} className="w-full font-display text-[20px] leading-[27px] text-ink">
                        &ldquo;{f.q}&rdquo;
                      </p>
                      <p {...k("PdpQuestionsSection-desktop.PdpQDesktopAnswerEl")} className="w-full text-[16px] leading-[21.6px] text-muted">
                        {f.a}
                      </p>
                    </div>
                  </article>
                ))}
                {hasMore && (
                  <Collapse open={expanded} className="-mt-[16px] w-full">
                    <div className="flex w-full flex-col gap-[16px] pt-[16px]">
                      {extra.map((f, i) => (
                        <article
                          key={i}
                          {...k("PdpQuestionsSection-desktop.PdpQDesktopCardEl")}
                          className="flex w-full flex-col items-start gap-[10px] rounded-[12px] bg-card p-[20px] shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
                        >
                          <div {...k("PdpQuestionsSection-desktop.PdpQDesktopCardInnerEl")} className="flex w-full flex-col items-start gap-[8px]">
                            <p {...k("PdpQuestionsSection-desktop.PdpQDesktopQuestionEl")} className="w-full font-display text-[20px] leading-[27px] text-ink">
                              &ldquo;{f.q}&rdquo;
                            </p>
                            <p {...k("PdpQuestionsSection-desktop.PdpQDesktopAnswerEl")} className="w-full text-[16px] leading-[21.6px] text-muted">
                              {f.a}
                            </p>
                          </div>
                        </article>
                      ))}
                    </div>
                  </Collapse>
                )}
              </div>
            </div>
          </div>
          {hasMore && (
            <div
              {...k("PdpQuestionsSection-desktop.PdpQDesktopSeeMoreWrapEl")}
              className="relative z-[2] -mt-[20px] flex w-full max-w-[1220px] items-center justify-center"
            >
              <SeeMoreButton
                expanded={expanded}
                onClick={() => setExpanded((v) => !v)}
                btnK="PdpQuestionsSection-desktop.PdpQDesktopSeeMoreBtnEl"
                labelK="PdpQuestionsSection-desktop.PdpQDesktopSeeMoreLabelRowEl"
                iconK="PdpQuestionsSection-desktop.PdpQDesktopSeeMoreIconEl"
              />
            </div>
          )}
        </section>
      </div>

      <div className="lg:hidden">
        <section
          {...k("PdpQuestionsSection-mobile.PdpQMobileSectionEl")}
          aria-label={`${q.titleLead} ${q.titleRest}`}
          className="relative flex flex-col items-start gap-[10px] overflow-x-clip overflow-y-visible bg-ink/[.03] px-0 pb-[16px] pt-[30px]"
        >
          <div {...k("PdpQuestionsSection-mobile.PdpQMobileDecorWrapEl")} className="pointer-events-none absolute right-[-14px] top-[16px] z-[1] size-[96px]" />
          <div {...k("PdpQuestionsSection-mobile.PdpQMobileInnerEl")} className="relative z-0 flex w-full flex-col items-start gap-[24px]">
            <div {...k("PdpQuestionsSection-mobile.PdpQMobileHeaderPadEl")} className="flex w-full flex-col gap-[10px] px-[20px]">
              <div {...k("PdpQuestionsSection-mobile.PdpQMobileHeaderRowEl")} className="flex items-end justify-between gap-[56px]">
                <h2 {...k("PdpQuestionsSection-mobile.PdpQMobileTitleEl")} className="flex flex-col text-[24px] font-bold leading-normal text-ink">
                  <span {...k("PdpQuestionsSection-mobile.PdpQMobileTitleLeadEl")} className="text-[28px] font-[450] leading-[33.6px] text-accent">
                    {q.titleLead}
                  </span>
                  <span {...k("PdpQuestionsSection-mobile.PdpQMobileTitleRestEl")} className="text-[28px] font-[450] leading-[33.6px] text-ink opacity-60">
                    {q.titleRest}
                  </span>
                </h2>
              </div>
            </div>
            <div {...k("PdpQuestionsSection-mobile.PdpQMobileCarouselBlockEl")} className="flex w-full flex-col items-stretch">
              <div
                onScroll={onScroll}
                {...k("PdpQuestionsSection-mobile.PdpQMobileScrollEl")}
                className="min-h-[196px] w-full overflow-x-auto overflow-y-hidden [overscroll-behavior-x:contain] [scroll-behavior:smooth] [scroll-padding-inline:20px] [scroll-snap-type:x_mandatory] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <div {...k("PdpQuestionsSection-mobile.PdpQMobileScrollInnerEl")} className="flex min-h-[196px] w-max items-stretch gap-[16px] px-[20px] pb-[15px] pt-[5px]">
                  {faqs.map((f, i) => (
                    <article
                      key={i}
                      {...k("PdpQuestionsSection-mobile.PdpQMobileCardEl")}
                      className="flex min-h-[196px] w-[312px] flex-[0_0_312px] flex-col items-start gap-[10px] rounded-[12px] bg-card px-[16px] py-[20px] shadow-[0_4px_8px_rgba(0,0,0,0.08)] [scroll-snap-align:start]"
                    >
                      <div {...k("PdpQuestionsSection-mobile.PdpQMobileCardInnerEl")} className="flex flex-1 flex-col items-start gap-[8px]">
                        <p {...k("PdpQuestionsSection-mobile.PdpQMobileQuestionEl")} className="w-full flex-shrink-0 font-display text-[16px] leading-[21.6px] text-ink">
                          &ldquo;{f.q}&rdquo;
                        </p>
                        <p {...k("PdpQuestionsSection-mobile.PdpQMobileAnswerEl")} className="min-h-0 w-full flex-1 text-[14px] leading-[18.9px] text-muted">
                          {f.a}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <div {...k("PdpQuestionsSection-mobile.PdpQMobileFooterEl")} className="flex min-h-[16px] items-center justify-between gap-[12px] px-[20px]">
                <div {...k("PdpQuestionsSection-mobile.PdpQMobileDotsEl")} className="flex min-w-0 flex-shrink-0 items-center gap-[6px]">
                  {faqs.map((_, i) => (
                    <span
                      key={i}
                      {...k("PdpQuestionsSection-mobile.PdpQMobileDotEl")}
                      className={`block h-[4px] flex-shrink-0 rounded-[5px] ${i === active ? "w-[16px] bg-ink" : "w-[4px] bg-ink/20"}`}
                    />
                  ))}
                </div>
                <span {...k("PdpQuestionsSection-mobile.PdpQMobilePageLabelEl")} className="flex-shrink-0 text-[12px] leading-[16.2px] text-muted">
                  {faqs.length === 0 ? "0 of 0" : `${active + 1} of ${faqs.length}`}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
