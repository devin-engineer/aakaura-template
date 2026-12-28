"use client";

import Image from "next/image";
import Link from "next/link";
import { k } from "@/lib/parity";
import { imageUrl } from "@/lib/format";
import { ArrowRight, ChevronRight } from "./icons";
import nav from "@/data/nav.json";
import type { MegaMenuData } from "./nav/mega";

export type { MegaMenuData } from "./nav/mega";

/**
 * KSHM desktop mega menu: a curtain panel that unfolds under the nav card (cards row on the left,
 * dashed-rail utility column on the right). Opens on hover or keyboard focus, closes on leave/Esc.
 */
export function MegaMenu({ data, onEnter, onLeave, onClose }: { data: MegaMenuData | null; onEnter: () => void; onLeave: () => void; onClose: () => void }) {
  if (!data) return null;
  const cta = nav.mega.cta;
  return (
    <div
      {...k("DesktopMegaMenu.MegaDropdownPanelEl")}
      role="navigation"
      aria-label={`${data.label} menu`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="no-scrollbar absolute inset-x-0 top-full z-[5] flex max-h-[760px] w-full animate-[header-nav-curtain_0.65s_cubic-bezier(0.76,0,0.24,1)_forwards] flex-col items-start overflow-x-hidden overflow-y-auto rounded-b-[12px] bg-card shadow-[0_20px_28px_rgba(0,0,0,0.1)]"
    >
      <div {...k("DesktopMegaMenu.MegaDividerEl")} className="mx-[20px] h-px w-0 bg-ink/10" />
      <div {...k("DesktopMegaMenu.MegaBodyScrollWrapEl")} className="relative w-full min-w-0">
        <div {...k("DesktopMegaMenu.MegaBodyEl")} className="no-scrollbar flex min-h-[325px] w-full items-start justify-between gap-x-[20px] overflow-x-auto px-[24px] pb-[24px] pt-[20px]">
          <div {...k("DesktopMegaMenu.MegaCardsRowEl")} className="relative z-0 flex w-max shrink-0 items-center gap-[16px]">
            {data.entries.map((e) => (
              <Link
                key={e.href}
                {...k("DesktopMegaMenu.MegaCardEl")}
                href={e.href}
                onClick={onClose}
                className="relative block aspect-[220/325] max-h-[325px] w-[17.1875vw] max-w-[220px] shrink-0 overflow-hidden rounded-[12px] text-ink"
              >
                <div {...k("DesktopMegaMenu.MegaCardMediaEl")} className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                  <Image
                    {...k("DesktopMegaMenu.MegaCardImgEl")}
                    src={imageUrl(e.image, 440, 650)}
                    alt=""
                    width={220}
                    height={325}
                    sizes="220px"
                    className="block size-full max-w-none object-cover"
                    unoptimized={/\.svg(\?|$)/.test(e.image.id)}
                  />
                </div>
                <div {...k("DesktopMegaMenu.MegaCardCopyEl")} className="absolute left-[16px] top-[16px] z-[1] flex max-w-[calc(100%-32px)] flex-col items-start gap-[6px]">
                  <span {...k("DesktopMegaMenu.MegaCardKickerEl")} className="text-[12px] leading-[1.35] text-card">
                    {e.kicker}
                  </span>
                  {e.isNew ? (
                    <div {...k("DesktopMegaMenu.MegaCardTitleRowEl")} className="flex flex-wrap items-center gap-[12px]">
                      <span {...k("DesktopMegaMenu.MegaCardTitleEl")} className="text-[24px] font-semibold leading-[1.2] text-card">
                        {e.title}
                      </span>
                      <span {...k("DesktopMegaMenu.MegaNewBadgeEl")} className="inline-flex shrink-0 items-center leading-[0]">
                        <Image {...k("DesktopMegaMenu.MegaNewBadgeImgEl")} src={imageUrl(nav.mega.newBadge, 84, 36)} alt="New" width={42} height={18} className="block h-[18px] w-auto max-w-none" unoptimized />
                      </span>
                    </div>
                  ) : (
                    <span {...k("DesktopMegaMenu.MegaCardTitleEl")} className="text-[24px] font-semibold leading-[1.2] text-card">
                      {e.title}
                    </span>
                  )}
                </div>
                <span {...k("DesktopMegaMenu.MegaCardArrowEl")} className="absolute bottom-[16px] right-[16px] z-[2] inline-flex size-[32px] items-center justify-center rounded-[22px] bg-card text-ink">
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div {...k("DesktopMegaMenu.MegaUtilityCtaRailEl")} className="relative z-[2] flex w-[220px] min-w-[220px] shrink-0 items-stretch gap-[20px]">
            <div {...k("DesktopMegaMenu.MegaUtilityRailDividerEl")} className="min-h-[325px] w-0 shrink-0 self-stretch border-l border-dashed border-ink/20" />
            <div {...k("DesktopMegaMenu.MegaUtilityRailColumnEl")} className="flex min-h-[325px] min-w-[200px] flex-col items-start justify-between">
              <div {...k("DesktopMegaMenu.MegaUtilityTopBlockEl")} className="flex w-full flex-col items-start gap-[12px]">
                <div {...k("DesktopMegaMenu.MegaUtilityColEl")} className="flex w-full shrink-0 flex-col items-start gap-[12px]">
                  <p {...k("DesktopMegaMenu.MegaUtilityHeadingEl")} className="m-0 w-full text-[14px] leading-[1.35] text-muted">
                    {data.railHeading}
                  </p>
                  <div {...k("DesktopMegaMenu.MegaUtilityListEl")} className="flex w-full flex-col gap-[16px]">
                    {data.rail.map((r) => (
                      <Link key={r.href} {...k("DesktopMegaMenu.MegaUtilityRowEl")} href={r.href} onClick={onClose} className="flex w-full items-center gap-[12px] text-ink hover:opacity-90">
                        <span {...k("DesktopMegaMenu.MegaUtilityThumbEl")} className="relative block size-[44px] shrink-0 overflow-hidden rounded-[8px] bg-ink/90">
                          <Image {...k("DesktopMegaMenu.MegaUtilityThumbImgEl")} src={imageUrl(r.image, 96, 96)} alt="" width={48} height={48} className="absolute left-1/2 top-1/2 size-[48px] min-h-full min-w-full max-w-none -translate-x-1/2 -translate-y-1/2 object-cover" />
                        </span>
                        <span {...k("DesktopMegaMenu.MegaUtilityLabelEl")} className="min-w-0 flex-1 text-[16px] font-medium leading-[1.2] text-ink">
                          {r.label}
                        </span>
                        <span {...k("DesktopMegaMenu.MegaUtilityRowChevronEl")} className="inline-flex shrink-0 leading-[0] text-ink/50">
                          <ChevronRight size={16} aria-hidden="true" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <div {...k("DesktopMegaMenu.MegaCtaColEl")} className="flex w-[200px] max-w-full shrink-0 flex-col items-stretch gap-[12px]">
                {cta.map((c, i) => (
                  <Link
                    key={c.href}
                    {...k("DesktopMegaMenu.MegaCtaButtonEl")}
                    href={c.href}
                    onClick={onClose}
                    className={`flex min-h-[44px] w-[200px] max-w-full items-center justify-center rounded-[22px] border border-line px-[12px] text-center text-[16px] leading-[19.2px] text-ink hover:border-ink/20 ${i === 1 ? "font-medium" : "font-[450]"}`}
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
