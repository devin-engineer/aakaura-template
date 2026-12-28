"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useModal } from "./Overlay";
import { useStore } from "./StoreProvider";
import { ArrowRight, BagIcon, ChevronUp, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from "./icons";
import { k } from "@/lib/parity";
import { imageUrl } from "@/lib/format";
import { brand } from "@/theme/tokens";
import nav from "@/data/nav.json";
import { SearchBody, useSearchResults } from "./nav/SearchBody";
import type { MegaMenuData } from "./nav/mega";
import type { ListingItem } from "@/lib/types";

const noopSubscribe = () => () => {};
const iconBtn = "relative inline-flex size-[24px] shrink-0 items-center justify-center text-ink hover:opacity-80";
const gradientText: Record<string, string> = { "nav-ember": "bg-nav-ember", "nav-gold": "bg-nav-gold" };

function Caret({ open }: { open: boolean }) {
  return (
    <span {...k("SiteNav-mobile.MobileMenuCaretEl")} className={`inline-flex size-[16px] shrink-0 text-ink transition-transform duration-300 ease-[ease] ${open ? "rotate-0" : "rotate-180"}`}>
      <ChevronUp size={16} aria-hidden="true" />
    </span>
  );
}

function Divider() {
  return <div {...k("SiteNav-mobile.MobileMenuDividerEl")} className="h-px w-full shrink-0 bg-ink/[.06]" />;
}

/**
 * KSHM mobile nav: the nav card itself grows to full viewport height (the menu markup is always
 * mounted, opening only changes styles). Holds the logo/utility row, a rule, the scroll area
 * (search, Chakra|Collections tabs, nav stack with accordions, footer) and a scroll hint.
 */
export function MobileMenu({ menus, featured }: { menus: MegaMenuData[]; featured: ListingItem[] }) {
  const { cartCount, overlay, open, close, hydrated } = useStore();
  const openMenu = overlay === "menu";
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const cardRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useModal(openMenu, close, cardRef, inputRef);

  const [tab, setTab] = useState<MegaMenuData["id"]>("chakra");
  const [openAcc, setOpenAcc] = useState<string | null>("cards");
  const [q, setQ] = useState("");
  const [canScroll, setCanScroll] = useState(false);
  const results = useSearchResults(q);
  const searching = q.trim().length > 0;
  const active = menus.find((m) => m.id === tab) ?? menus[0];
  const accordionOpen = openAcc === "cards";
  const utilityOpen = openAcc === "utility";

  // Scroll hint + reset to top whenever the menu opens or its content changes.
  useEffect(() => {
    const el = scrollRef.current;
    if (!openMenu || !el) return;
    const update = () => setCanScroll(el.scrollHeight - el.scrollTop - el.clientHeight > 4);
    const raf = requestAnimationFrame(() => {
      el.scrollTop = 0;
      update();
    });
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [openMenu, searching, tab, openAcc]);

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

  // KSHM's section order: Bestsellers, sale, a category, Shop All, drops, a category.
  const [ql0, ql1, ql2, ql3] = nav.quickLinks;
  const [e3, e4] = active.entries.slice(3);
  const sections = [ql0, ql1, e3 && { label: e3.title, href: e3.href, tone: null }, ql2, ql3, e4 && { label: e4.title, href: e4.href, tone: null }].filter(
    (s): s is { label: string; href: string; tone: string | null } => Boolean(s),
  );
  const about = nav.primary.find((p) => p.type === "link" && p.href === "/about-us");

  return (
    <>
      {mounted &&
        createPortal(
          <button
            {...k("GlobalBackdrop.GlobalBackdropEl")}
            type="button"
            aria-label="Close mobile menu"
            tabIndex={-1}
            onClick={close}
            className={`fixed inset-0 z-[240] bg-ink/60 transition-opacity duration-[380ms] ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden ${openMenu ? "opacity-100" : "pointer-events-none opacity-0"}`}
          />,
          document.body,
        )}

      <div {...k("SiteNav-mobile.SiteNavOuterEl")} className="relative z-[1] flex w-full flex-col items-center justify-center px-[20px] pt-[12px] lg:hidden">
        <div className="min-h-[58px] w-full">
        <div
          {...k("SiteNav-mobile.MobileNavMenuOpenShellEl")}
          className={
            openMenu
              ? "pointer-events-none fixed inset-0 z-[220] flex h-[100dvh] min-h-[100dvh] flex-col items-stretch justify-start px-[20px] pt-[44px] [&>*]:pointer-events-auto"
              : "contents"
          }
        >
          <div
            {...k("SiteNav-mobile.SiteNavCardEl")}
            ref={cardRef}
            className={`flex w-full max-w-full flex-col items-center justify-start overflow-hidden border border-ink/[.06] px-[16px] transition-[background,-webkit-backdrop-filter,backdrop-filter,border-radius,padding] duration-[400ms] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none ${
              openMenu
                ? "relative z-[230] h-full max-h-[100%] flex-auto self-stretch rounded-t-[12px] bg-card shadow-[0_8px_28px_rgba(0,0,0,0.1)] animate-[header-nav-card-open_380ms_cubic-bezier(0.76,0,0.24,1)_forwards]"
                : "relative max-h-[58px] rounded-[12px] bg-card/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)] backdrop-blur-[4px]"
            }`}
          >
            <div {...k("SiteNav-mobile.MobileRowEl")} className="flex h-[56px] w-full shrink-0 items-center justify-between gap-[20px]">
              <div {...k("SiteNav-mobile.MobileLogoWrapEl")} className="flex shrink-0 items-center justify-center">
                <Link {...k("SiteNav-mobile.LogoLinkEl")} href="/" aria-label="Home" onClick={close} className="inline-flex shrink-0 items-center py-[4px]">
                  <span {...k("SiteNav-mobile.LogoImgEl")} className="block h-[24px] whitespace-nowrap font-display text-[24px] leading-[24px]">
                    {brand.mark}
                  </span>
                </Link>
              </div>
              <div {...k("SiteNav-mobile.MobileUtilityGroupEl")} aria-label="Mobile utilities" role="group" className="inline-flex h-[24px] w-[112px] shrink-0 items-center gap-[20px]">
                <Link {...k("SiteNav-mobile.IconLinkEl")} href="/wishlist" aria-label="Wishlist" onClick={close} className={iconBtn}>
                  <HeartIcon size={18} />
                </Link>
                <button {...k("SiteNav-mobile.CartButtonEl")} type="button" aria-label={cartLabel} onClick={() => open("cart")} className={iconBtn}>
                  <BagIcon size={18} />
                  {count}
                </button>
                <button
                  {...k("SiteNav-mobile.MobileMenuButtonEl")}
                  type="button"
                  aria-label={openMenu ? "Close menu" : "Open menu"}
                  aria-expanded={openMenu}
                  aria-controls="mobile-menu-scroll"
                  onClick={() => (openMenu ? close() : open("menu"))}
                  className="inline-flex size-[24px] shrink-0 items-center justify-center text-ink"
                >
                  <span {...k("SiteNav-mobile.MobileMenuIconSwapEl")} className="pointer-events-none relative block size-[24px]">
                    <span className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-[380ms] ease-[ease] motion-reduce:transition-none ${openMenu ? "rotate-[-10deg] scale-[.86] opacity-0" : "rotate-0 scale-100 opacity-100"}`}>
                      <MenuIcon size={18} />
                    </span>
                    <span className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-[380ms] ease-[ease] motion-reduce:transition-none ${openMenu ? "rotate-0 scale-100 opacity-100" : "rotate-[10deg] scale-[.86] opacity-0"}`}>
                      <CloseIcon size={16} />
                    </span>
                  </span>
                </button>
              </div>
            </div>

            <div
              {...k("SiteNav-mobile.MobileMenuHeaderRuleEl")}
              className={`pointer-events-none sticky top-0 z-[1] w-full shrink-0 overflow-hidden bg-ink/10 transition-[height,opacity] duration-[400ms] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none ${openMenu ? "h-px opacity-100" : "h-0 opacity-0"}`}
            />

            <div
              {...k("SiteNav-mobile.MobileMenuScrollWrapEl")}
              id="mobile-menu-scroll"
              ref={scrollRef}
              role="navigation"
              aria-label="Mobile menu"
              aria-hidden={!openMenu}
              className={
                openMenu
                  ? "no-scrollbar flex min-h-0 w-full flex-auto flex-col overflow-x-hidden overflow-y-auto bg-card"
                  : "pointer-events-none flex max-h-0 w-full flex-none flex-col overflow-hidden bg-card"
              }
            >
              <div {...k("SiteNav-mobile.MobileMenuSearchRegionEl")} className="flex w-full flex-col gap-[12px]">
                <div {...k("SiteNav-mobile.MobileMenuSearchWrapEl")} className="pt-[16px]">
                  <form role="search" onSubmit={(e) => e.preventDefault()}>
                    <div {...k("SiteNav-mobile.MobileMenuSearchFieldEl")} className="flex min-h-[44px] w-full flex-col items-center justify-center rounded-[28px] bg-ink/[.03] py-[8px] pl-[20px] pr-[8px]">
                      <div {...k("SiteNav-mobile.MobileMenuSearchRowEl")} className="flex min-h-[36px] w-full items-center justify-between">
                        <input
                          {...k("SiteNav-mobile.MobileMenuSearchInputEl")}
                          ref={inputRef}
                          type="search"
                          role="searchbox"
                          aria-label="Search products"
                          placeholder="Search any product..."
                          value={q}
                          onChange={(e) => setQ(e.target.value)}
                          className="min-w-0 flex-1 bg-transparent text-[14px] leading-[1.35] text-ink outline-none placeholder:text-ink/40 [&::-webkit-search-cancel-button]:hidden"
                        />
                        {searching ? (
                          <button {...k("SiteNav-mobile.MobileMenuSearchClearBtnEl")} type="button" aria-label="Clear search" onClick={() => setQ("")} className="shrink-0 bg-transparent px-[16px] text-[12px] font-medium uppercase leading-[1.2] tracking-[0.04em] text-ink hover:opacity-80">
                            Clear
                          </button>
                        ) : (
                          <button {...k("SiteNav-mobile.MobileMenuSearchIconBtnEl")} type="submit" aria-label="Search" className="inline-flex h-[36px] w-[56px] shrink-0 items-center justify-center rounded-[20px] bg-transparent px-[16px] py-[10px] text-ink hover:opacity-85">
                            <SearchIcon size={18} />
                          </button>
                        )}
                      </div>
                    </div>
                  </form>
                </div>
                {searching && (
                  <div {...k("SiteNav-mobile.MobileMenuSearchPanelEl")} className="flex min-h-0 flex-1 flex-col">
                    <SearchBody q={q} results={results} variant="inline" featured={featured} onKeyword={setQ} onPick={close} />
                  </div>
                )}
              </div>

              {!searching && (
                <>
                  <div {...k("SiteNav-mobile.MobileMenuTabsRowEl")} className="relative flex h-[40px] w-full flex-row pt-[12px]">
                    {menus.map((m) => {
                      const on = m.id === tab;
                      return (
                        <button
                          key={m.id}
                          {...k("SiteNav-mobile.MobileMenuTabBtnEl")}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setTab(m.id)}
                          className={`relative flex min-h-[36px] flex-1 items-center justify-center p-[10px] text-center text-[14px] leading-[1.2] after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-[16px] after:-translate-x-1/2 after:rounded-t-[1px] after:bg-accent after:content-[''] ${on ? "font-[450] text-ink after:opacity-100" : "font-normal text-muted after:opacity-0"}`}
                        >
                          {m.label}
                        </button>
                      );
                    })}
                  </div>

                  <div {...k("SiteNav-mobile.MobileMenuNavStackEl")} className="mt-[8px] flex w-full flex-col items-start gap-[4px]">
                    <div {...k("SiteNav-mobile.MobileMenuNavLinksGroupEl")} className="flex w-full flex-col">
                      <div {...k("SiteNav-mobile.MobileMenuAccordionBlockEl")} className="flex w-full flex-col">
                        <button
                          {...k("SiteNav-mobile.MobileMenuAccordionTriggerEl")}
                          type="button"
                          aria-expanded={accordionOpen}
                          aria-controls="mobile-menu-cards"
                          onClick={() => setOpenAcc(accordionOpen ? null : "cards")}
                          className="flex min-h-[44px] w-full items-center justify-between bg-transparent px-0 py-[10px] text-left text-[16px] font-[450] leading-[1.2] text-ink"
                        >
                          <span>{active.group}</span>
                          <Caret open={accordionOpen} />
                        </button>
                        <div {...k("SiteNav-mobile.MobileMenuAccordionPanelEl")} id="mobile-menu-cards" className={`grid transition-[grid-template-rows] duration-300 ease-[ease] motion-reduce:transition-none ${accordionOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                          <div {...k("SiteNav-mobile.MobileMenuAccordionPanelInnerEl")} className="min-h-0 overflow-hidden" inert={!accordionOpen}>
                            <div {...k("SiteNav-mobile.MobileMenuAccordionPanelInnerEl")} className="overflow-hidden">
                              <div {...k("SiteNav-mobile.MobileMenuPantsCardsEl")} className="flex flex-col gap-[12px] pb-[16px]">
                                {active.entries.slice(0, 3).map((e) => (
                                  <Link key={e.href} {...k("SiteNav-mobile.MobileMenuPantsCardEl")} href={e.href} onClick={close} className="relative block h-[72px] w-full overflow-hidden rounded-[12px] border border-ink/[.06] bg-ink/[.03] text-ink">
                                    <div {...k("SiteNav-mobile.MobileMenuPantsCardTextEl")} className="absolute left-[16px] top-1/2 z-[1] flex max-w-[196px] -translate-y-1/2 flex-col gap-[8px]">
                                      <div {...k("SiteNav-mobile.MobileMenuPantsCardTitleEl")} className="flex gap-[5px] text-[16px] leading-[1.2] text-ink">
                                        <strong className="font-semibold">{e.lead}</strong> {e.rest}
                                      </div>
                                      <div {...k("SiteNav-mobile.MobileMenuPantsCardSubEl")} className="text-[12px] leading-[1.35] text-muted">
                                        {e.sub}
                                      </div>
                                    </div>
                                    <div {...k("SiteNav-mobile.MobileMenuPantsCardImgWrapEl")} className="pointer-events-none absolute right-[45px] top-0 size-[72px]">
                                      <Image {...k("SiteNav-mobile.MobileMenuPantsCardImgEl")} src={imageUrl(e.mobileImage ?? e.image, 144, 144)} alt="" width={72} height={72} className="block size-[72px] max-w-none object-cover object-top" />
                                    </div>
                                    <span {...k("SiteNav-mobile.MobileMenuPantsCardArrowEl")} className="absolute right-[18px] top-[60%] z-[2] flex size-[32px] -translate-y-1/2 items-center justify-center rounded-[22px] bg-card text-ink">
                                      <ArrowRight size={16} aria-hidden="true" />
                                    </span>
                                    {e.isNew && (
                                      <span {...k("SiteNav-mobile.MobileMenuPantsCardNewBadgeEl")} className="pointer-events-none absolute right-[18px] top-0 z-[3] inline-flex items-center leading-[0]">
                                        <Image {...k("SiteNav-mobile.MobileMenuNewBadgeImgEl")} src={imageUrl(nav.mega.newBadgeMobile, 84, 36)} alt="New" width={42} height={18} className="block h-[18px] w-auto max-w-none" unoptimized />
                                      </span>
                                    )}
                                  </Link>
                                ))}
                              </div>
                            </div>
                            <Divider />
                          </div>
                        </div>
                      </div>

                      {sections.map((l) => (
                        <div key={l.href} {...k("SiteNav-mobile.MobileMenuSectionEl")} className="flex w-full flex-col">
                          <Link {...k("SiteNav-mobile.MobileMenuSimpleLinkEl")} href={l.href} onClick={close} className="flex min-h-[52px] w-full items-center text-[16px] font-[450] leading-[1.2] text-ink hover:opacity-85">
                            {l.tone ? (
                              <span {...k("SiteNavLabel.NavMenuLabelEl")} className={`bg-clip-text font-medium text-transparent ${gradientText[l.tone]}`}>
                                {l.label}
                              </span>
                            ) : (
                              l.label
                            )}
                          </Link>
                          <Divider />
                        </div>
                      ))}
                      <div {...k("SiteNav-mobile.MobileMenuUtilityBlockEl")} className="flex w-full flex-col gap-0">
                        <button
                          {...k("SiteNav-mobile.MobileMenuAccordionTriggerEl")}
                          type="button"
                          aria-expanded={utilityOpen}
                          aria-controls="mobile-menu-utility"
                          onClick={() => setOpenAcc(utilityOpen ? null : "utility")}
                          className="flex min-h-[44px] w-full items-center justify-between bg-transparent px-0 py-[10px] text-left text-[16px] font-[450] leading-[1.2] text-ink"
                        >
                          <span>{active.railHeading}</span>
                          <Caret open={utilityOpen} />
                        </button>
                        <div {...k("SiteNav-mobile.MobileMenuAccordionPanelEl")} id="mobile-menu-utility" className={`grid transition-[grid-template-rows] duration-300 ease-[ease] motion-reduce:transition-none ${utilityOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                          <div {...k("SiteNav-mobile.MobileMenuAccordionPanelInnerEl")} className="min-h-0 overflow-hidden" inert={!utilityOpen}>
                            <div {...k("SiteNav-mobile.MobileMenuUtilityInnerEl")} className="flex min-h-[104px] w-full flex-row items-stretch gap-[15px] pb-[16px]">
                              <div {...k("SiteNav-mobile.MobileMenuUtilityRuleEl")} className="min-h-[104px] w-px shrink-0 self-stretch bg-ink/10" />
                              <div {...k("SiteNav-mobile.MobileMenuUtilityLinksEl")} className="flex min-w-0 flex-1 flex-col gap-[4px] pb-[4px]">
                                {active.rail.map((r) => (
                                  <Link key={r.href} {...k("SiteNav-mobile.MobileMenuUtilityLinkEl")} href={r.href} onClick={close} className="flex min-h-[32px] items-center text-[14px] font-[450] leading-[1.2] text-muted hover:opacity-85">
                                    {r.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div {...k("SiteNav-mobile.MobileMenuAboutSectionEl")} className="flex w-full flex-col gap-[4px]">
                      <Divider />
                      <Link {...k("SiteNav-mobile.MobileMenuSimpleLinkEl")} href={about?.href ?? "/about-us"} onClick={close} className="flex min-h-[52px] w-full items-center text-[16px] font-[450] leading-[1.2] text-ink hover:opacity-85">
                        {about?.label ?? "About"}
                      </Link>
                    </div>
                  </div>

                  <div {...k("SiteNav-mobile.MobileMenuFooterEl")} className="flex w-full flex-col items-stretch gap-[4px] bg-card pb-[16px] pt-[30px]">
                    <Link {...k("SiteNav-mobile.MobileMenuLoginCtaEl")} href="/login" onClick={close} className="flex h-[48px] w-full items-center justify-center rounded-[24px] bg-accent px-[16px] text-center text-[16px] font-[450] leading-[1.2] text-accent-ink hover:brightness-105">
                      Sign up / Login
                    </Link>
                  </div>
                </>
              )}
            </div>

            <div
              {...k("SiteNav-mobile.MobileMenuScrollIndicatorEl")}
              className={`pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex h-[48px] items-end justify-center bg-[linear-gradient(to_bottom,transparent_0%,theme(colors.card)_80%)] pb-[8px] transition-opacity duration-[280ms] ease-[ease] ${openMenu && canScroll && !searching ? "opacity-100" : "opacity-0"}`}
            >
              <span {...k("SiteNav-mobile.MobileMenuScrollIndicatorChevronsEl")} className="flex flex-col items-center leading-[0]">
                <span {...k("SiteNav-mobile.MobileMenuScrollIndicatorChevronWrapEl")} className="flex animate-[header-nav-bob_1.05s_cubic-bezier(0.45,0,0.55,1)_infinite] leading-[0] motion-reduce:animate-none" />
                <span {...k("SiteNav-mobile.MobileMenuScrollIndicatorChevronWrapEl")} className="-mt-[8px] flex animate-[header-nav-bob_1.05s_cubic-bezier(0.45,0,0.55,1)_infinite] leading-[0] [animation-delay:110ms] motion-reduce:animate-none" />
              </span>
            </div>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}
