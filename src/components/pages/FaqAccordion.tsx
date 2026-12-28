"use client";

import { useId, useState } from "react";
import { Collapse } from "@/components/Accordion";
import { ChevronDown } from "@/components/icons";
import { k } from "@/lib/parity";

/** KSHM FAQ card accordion: first card open by default, chevron rotates, height animates via Collapse. */
export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const base = useId();
  return (
    <div {...k("FaqPage-root.FaqAccordionListEl")} className="flex w-full flex-col items-start gap-[16px]">
      {items.map((it, i) => {
        const isOpen = open === i;
        const btnId = `${base}-q-${i}`;
        const panelId = `${base}-a-${i}`;
        return (
          <article
            key={it.q}
            {...k("FaqPage-root.FaqAccordionCardEl")}
            className="flex w-full flex-col items-start gap-[10px] rounded-[12px] bg-card p-[20px] shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
          >
            <div {...k("FaqPage-root.FaqAccordionCardInnerEl")} className="flex w-full flex-col items-start">
              <button
                {...k("FaqPage-root.FaqAccordionTriggerRowEl")}
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center gap-[16px] bg-transparent p-0 text-left text-[13.3333px] font-[400] leading-normal text-ink focus-visible:rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span
                  {...k("FaqPage-desktop.FaqPageDesktopQuestionEl|FaqPage-mobile.FaqPageMobileQuestionEl")}
                  className="flex-1 text-left font-display text-[20px] font-[400] leading-[27px] text-ink"
                >
                  {it.q}
                </span>
                <span {...k("FaqPage-root.FaqAccordionIconEl")} className="flex size-[20px] shrink-0 items-center justify-center text-ink">
                  <ChevronDown size={20} strokeWidth={2} className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                </span>
              </button>
              <Collapse open={isOpen} id={panelId} labelledBy={btnId} className="w-full">
                <div className="pt-[8px]">
                  <div {...k("FaqPage-root.FaqAccordionAnswerWrapEl")} className="block w-full">
                    <p
                      {...k("FaqPage-desktop.FaqPageDesktopAnswerEl|FaqPage-mobile.FaqPageMobileAnswerEl")}
                      className="whitespace-pre-wrap text-[16px] font-[400] leading-[21.6px] text-muted"
                    >
                      {it.a}
                    </p>
                  </div>
                </div>
              </Collapse>
            </div>
          </article>
        );
      })}
    </div>
  );
}
