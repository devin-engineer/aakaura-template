"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "./StoreProvider";
import { AnnouncementBar } from "./AnnouncementBar";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import { BagIcon, ChevronDown, ChevronUp, HeartIcon, SearchIcon, UserIcon } from "./icons";
import { k } from "@/lib/parity";
import { brand } from "@/theme/tokens";
import nav from "@/data/nav.json";
import type { MegaMenuData } from "./nav/mega";
import type { ListingItem } from "@/lib/types";

const iconBtn = "inline-flex size-[24px] shrink-0 items-center justify-center hover:opacity-80";
const card = "relative mx-auto w-full max-w-full rounded-[12px] bg-card/60 text-ink shadow-[0_4px_16px_rgba(0,0,0,0.04)] backdrop-blur-[4px]";
const tones: Record<string, string> = { "nav-ember": "bg-nav-ember", "nav-gold": "bg-nav-gold" };

/**
 * KSHM header: a sticky shell holding a floating translucent card.
 * Desktop: the shell slides out (top −68px, .42s) on scroll down and back on scroll up; the ticker
 * sits above it and scrolls away. The mega panel unfolds from the bottom of the card.
 * Mobile: the shell stays put, its ticker collapses once scrolled, and the nav card itself grows
 * into the full-height mobile menu (MobileMenu).
 */
export function Header({ menus, featured }: { menus: MegaMenuData[]; featured: ListingItem[] }) {
  const { cartCount, open, overlay, hydrated } = useStore();
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<string | null>(null);
  const lastY = useRef(0);
  const closeTimer = useRef<number | undefined>(undefined);
  const menuOpen = overlay === "menu";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current && y > 200);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mega menu on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset UI state on navigation
    setMega(null);
  }, [pathname]);

  const openMenu = (m: string) => {
    window.clearTimeout(closeTimer.current);
    setMega(m);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(null), 150);
  };
  const cancelClose = () => window.clearTimeout(closeTimer.current);

  const activeMenu = menus.find((m) => m.id === mega) ?? null;
  const cartLabel = hydrated && cartCount ? `Open cart, ${cartCount} items` : "Open cart";
  const count = hydrated && cartCount > 0 && (
    <span
      {...k("SiteNav-desktop.CartCountEl|SiteNav-mobile.CartCountEl")}
      aria-hidden="true"
      className="pointer-events-none absolute right-[-2px] top-[-2px] z-[1] flex h-[14px] min-w-[14px] items-center justify-center rounded-[6px] bg-accent px-[3px] text-center text-[8px] font-[450] leading-[8px] text-accent-ink"
    >
      {cartCount}
    </span>
  );

  return (
    <header
      {...k("Header.StickyHeaderShellEl")}
      className={`sticky top-0 z-[200] w-full transition-[top] duration-header ease-header motion-reduce:transition-none ${hidden && !activeMenu ? "lg:top-[-68px]" : ""} ${menuOpen ? "max-lg:z-[250]" : ""}`}
      onKeyDown={(e) => {
        if (e.key === "Escape") setMega(null);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMega(null);
      }}
    >
      <AnnouncementBar variant="mobile" collapsed={scrolled} />

      <div
        {...k("SiteNav-desktop.SiteNavOuterEl")}
        className={`relative z-[1] hidden w-full flex-col items-center justify-center px-[30px] pt-[12px] lg:flex ${activeMenu ? "pointer-events-none [&>*]:pointer-events-auto" : ""}`}
      >
        <div
          {...k("SiteNav-desktop.SiteNavCardEl")}
          className={`${card} flex min-h-[56px] items-center justify-between gap-[24px] px-[20px] ${activeMenu ? "rounded-t-[12px] rounded-b-none bg-card shadow-none backdrop-blur-none" : ""}`}
        >
          <div {...k("SiteNav-desktop.SiteNavDesktopTopRowEl")} className="flex min-h-[44px] w-full shrink-0 items-center gap-[10px]">
            <Link {...k("SiteNav-desktop.LogoLinkEl")} href="/" aria-label="Home" className="inline-flex shrink-0 items-center py-[4px]">
              <span {...k("SiteNav-desktop.LogoImgEl")} className="block h-[28px] whitespace-nowrap font-display text-[26px] leading-[28px]">
                {brand.mark} <span className="text-[22px] tracking-wide">{brand.name}</span>
              </span>
            </Link>

            <nav {...k("SiteNav-desktop.DesktopNavEl")} aria-label="Primary" className="flex min-w-0 flex-1 items-center justify-center gap-[20px]" onMouseLeave={scheduleClose}>
              {nav.primary.map((item) =>
                item.type === "mega" ? (
                  <div key={item.label} {...k("DesktopMegaMenu.MegaNavTriggerEl")} className="inline-flex items-center justify-center px-[10px]">
                    <button
                      type="button"
                      aria-expanded={mega === item.menu}
                      onMouseEnter={() => openMenu(item.menu!)}
                      onFocus={() => openMenu(item.menu!)}
                      onClick={() => (mega === item.menu ? setMega(null) : openMenu(item.menu!))}
                      className={`inline-flex items-center gap-[6px] whitespace-nowrap text-[16px] leading-[1.35] text-ink ${mega === item.menu ? "font-medium" : "font-normal"}`}
                    >
                      <span
                        {...k("DesktopMegaMenu.MegaNavTriggerLabelWrapEl")}
                        className={`relative inline-block pb-[4px] ${mega === item.menu ? "after:absolute after:bottom-[-7px] after:left-1/2 after:h-[2px] after:w-[16px] after:-translate-x-1/2 after:rounded-t-[1px] after:bg-accent after:content-['']" : ""}`}
                      >
                        {item.label}
                      </span>
                      {mega === item.menu ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
                    </button>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    {...k("SiteNav-desktop.NavLinkEl")}
                    href={item.href!}
                    onMouseEnter={scheduleClose}
                    onFocus={scheduleClose}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap p-[10px] text-[16px] leading-[1.35] text-ink hover:opacity-80"
                  >
                    {item.tone ? (
                      <span {...k("SiteNavLabel.NavMenuLabelEl")} className={`bg-clip-text font-medium text-transparent ${tones[item.tone]}`}>
                        {item.label}
                      </span>
                    ) : (
                      item.label
                    )}
                  </Link>
                ),
              )}
            </nav>

            <div {...k("SiteNav-desktop.IconGroupEl")} aria-label="Utilities" role="group" onFocus={scheduleClose} className="inline-flex shrink-0 items-center gap-[20px]">
              <button {...k("SiteNav-desktop.IconButtonEl")} type="button" aria-label="Search" onClick={() => open("search")} className={iconBtn}>
                <SearchIcon size={18} />
              </button>
              <Link {...k("SiteNav-desktop.IconLinkEl")} href="/wishlist" aria-label="Wishlist" className={`${iconBtn} relative`}>
                <HeartIcon size={18} />
              </Link>
              <button {...k("SiteNav-desktop.CartButtonEl")} type="button" aria-label={cartLabel} onClick={() => open("cart")} className={`${iconBtn} relative`}>
                <BagIcon size={18} />
                {count}
              </button>
              <Link {...k("SiteNav-desktop.IconLinkEl")} href="/login" aria-label="Login" className={iconBtn}>
                <UserIcon size={18} />
              </Link>
            </div>
          </div>

          <MegaMenu data={activeMenu} onEnter={cancelClose} onLeave={scheduleClose} onClose={() => setMega(null)} />
        </div>
      </div>

      <MobileMenu menus={menus} featured={featured} />
    </header>
  );
}
