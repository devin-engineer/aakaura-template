import Link from "next/link";
import nav from "@/data/nav.json";
import { k } from "@/lib/parity";

/** Five small suns, the decorative motif KSHM hangs at both ends of the ticker. */
function Motif({ className }: { className: string }) {
  return (
    <div {...k("HeroSectionSlider-desktop.SlideOverlaySvgHostEl")} className={`pointer-events-none absolute z-[3] transition-[opacity,visibility] duration-[160ms] ease-out motion-reduce:transition-none ${className}`}>
      <svg viewBox="0 0 150 30" className="size-full text-accent" fill="currentColor" aria-hidden="true">
        {[15, 45, 75, 105, 135].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="15" r="6" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect key={deg} x={cx - 0.9} y="3.5" width="1.8" height="3.6" rx="0.9" transform={`rotate(${deg} ${cx} 15)`} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * KSHM ticker: one promo line linking to a campaign, 32px tall.
 * Desktop: sits above the header and scrolls away. Mobile: lives inside the sticky header and
 * collapses (`collapsed`) once the page is scrolled.
 */
export function AnnouncementBar({ variant, collapsed = false }: { variant: "desktop" | "mobile"; collapsed?: boolean }) {
  const desktop = variant === "desktop";
  return (
    <div
      {...k(desktop ? "TickerDesktop.TickerDesktopOuterEl" : "TickerMobile.TickerMobileOuterEl")}
      className={
        desktop
          ? "relative z-[9] hidden max-h-[32px] overflow-hidden bg-card py-[10px] text-center text-[13px] font-medium leading-[17px] tracking-[0.02em] lg:block"
          : `relative overflow-hidden bg-card text-center text-[12px] font-medium leading-[15px] tracking-[0.02em] [transition:max-height_420ms_cubic-bezier(0.22,1,0.36,1),min-height_420ms_cubic-bezier(0.22,1,0.36,1),padding_420ms_cubic-bezier(0.22,1,0.36,1),opacity_320ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:hidden ${
              collapsed ? "pointer-events-none max-h-0 min-h-0 py-0 opacity-0" : "max-h-[32px] min-h-[32px] py-[8px]"
            }`
      }
    >
      <div {...k("TickerSvgOverlays.TickerSvgStageEl")} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3]">
        <Motif className={desktop ? "left-[72px] top-[16px] h-[30px] w-[150px] -translate-x-1/2 -translate-y-1/2" : "left-[-31.2px] top-[16px] h-[28px] w-[140px] -translate-x-1/2 -translate-y-1/2 opacity-50"} />
        <Motif className={desktop ? "right-[72px] top-[16px] h-[30px] w-[150px] -translate-y-1/2 translate-x-1/2" : "right-[-31.2px] top-[16px] h-[28px] w-[140px] -translate-y-1/2 translate-x-1/2 opacity-50"} />
      </div>
      <Link
        {...k(desktop ? "TickerDesktop.TickerDesktopLinkEl" : "TickerMobile.TickerMobileLinkEl")}
        href={nav.ticker.href}
        tabIndex={collapsed ? -1 : undefined}
        className={`relative z-[4] mx-auto flex h-full w-max items-center justify-center gap-[8px] ${desktop ? "px-[16px]" : "px-[12px]"}`}
      >
        <div {...k(desktop ? "TickerDesktop.TickerDesktopContentHtmlEl" : "TickerMobile.TickerMobileContentHtmlEl")} className="relative z-[4]">
          <p>
            {nav.ticker.lead} <strong className="font-extrabold">{nav.ticker.highlight}</strong> {nav.ticker.mid} <strong className="font-extrabold">{nav.ticker.code}</strong>
          </p>
        </div>
      </Link>
    </div>
  );
}
