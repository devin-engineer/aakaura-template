"use client";

import Image from "next/image";
import { SparkleIcon } from "../icons";
import { k } from "@/lib/parity";
import { imageUrl } from "@/lib/format";
import type { ImageRef } from "@/lib/types";

export type CategoryCardItem = { handle: string; title: string; image: ImageRef; bullets: string[] };

/**
 * KSHM `CategoryCardsSlider` + `CategoryCard`: a snap-scrolling strip of product cards that overlaps the
 * hero's bottom edge. Each card scrolls the page to that product's band.
 */
export function CategoryCardsSlider({ label, cards }: { label: string; cards: CategoryCardItem[] }) {
  return (
    <div
      {...k("CategoryCardsSlider.CategoryCardsSliderScrollerEl")}
      role="region"
      aria-label={`${label} spotlight`}
      className="no-scrollbar relative z-[2] flex w-full snap-x snap-mandatory scroll-px-[clamp(20px,4vw,40px)] items-center [justify-content:safe_center] overflow-x-auto overflow-y-visible overscroll-x-contain scroll-smooth"
    >
      <div {...k("CategoryCardsSlider.CategoryCardsSliderTrackEl")} className="flex w-max flex-row items-stretch gap-[20px] px-[clamp(20px,4vw,40px)] pt-[5px]">
        {cards.map((c) => (
          <button
            key={c.handle}
            {...k("CategoryCard.CategoryCardOuterScrollBtnEl")}
            type="button"
            aria-label={`Scroll to ${c.title}`}
            onClick={() => document.getElementById(`band-${c.handle}`)?.scrollIntoView({ behavior: "smooth" })}
            className="flex w-[min(15rem,85vw)] flex-none snap-start flex-col items-stretch justify-start gap-[10px] rounded-[20px] border border-line bg-card p-[8px] text-start transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[4px]"
          >
            <div {...k("CategoryCard.CategoryCardFrameEl")} className="relative aspect-[224/258] min-h-0 w-full overflow-hidden rounded-[16px] bg-sand">
              <div {...k("CategoryCard.CategoryCardImageWrapEl")} className="absolute inset-0">
                <Image src={imageUrl(c.image, 480, 552)} alt="" fill sizes="240px" draggable={false} className="select-none object-cover object-[50%_40%]" />
                <div {...k("CategoryCard.CategoryCardGradientEl")} className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-ink/0 to-ink/60" />
              </div>
              <div
                {...k("CategoryCard.CategoryCardBottomEl")}
                className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex flex-col items-start gap-[10px] p-[clamp(12px,3vw,20px)_clamp(8px,2vw,12px)]"
              >
                <span {...k("CategoryCard.CategoryCardTitleEl")} className="text-[18px] font-medium leading-[21.6px] text-card">
                  {c.title}
                </span>
                <ul {...k("CategoryCard.CategoryCardBulletsEl")} className="m-0 flex w-full list-none flex-col items-start gap-[6px] p-0">
                  {c.bullets.map((b) => (
                    <li key={b} {...k("CategoryCard.CategoryCardBulletLiEl")} className="flex flex-row items-start gap-[8px] text-[14px] leading-[18.9px] text-card/75">
                      <span className="grid size-[16px] flex-none items-center">
                        <span className="grid size-[16px] flex-none items-center">
                          <SparkleIcon size={16} strokeWidth={2} />
                        </span>
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
