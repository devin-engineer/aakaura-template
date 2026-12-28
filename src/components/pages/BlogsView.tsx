"use client";

import { useState } from "react";
import { BlogCard, BlogCardFeatured } from "@/components/BlogCard";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "@/components/icons";
import { k } from "@/lib/parity";
import type { BlogPost } from "@/lib/types";

const PER_DESKTOP = 7;
const PER_MOBILE = 3;

const pageBtn =
  "flex size-[16px] shrink-0 grow-0 items-center justify-center text-ink disabled:cursor-default disabled:opacity-35 focus-visible:rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function CategoryTabs({ categories, active, onPick, prefix }: { categories: string[]; active: string; onPick: (c: string) => void; prefix: string }) {
  return (
    <>
      {categories.map((c) => {
        const on = c === active;
        return (
          <button
            key={c}
            type="button"
            {...k(`${prefix}TabButtonEl`)}
            aria-pressed={on}
            onClick={() => onPick(c)}
            className="flex shrink-0 grow-0 flex-col items-center gap-[2px] text-center text-[13.3333px] leading-normal text-ink"
          >
            <span {...k(`${prefix}TabLabelWrapEl`)} className="flex items-center justify-center py-[10px]">
              <span
                {...k(`${prefix}TabLabelEl`)}
                className={`whitespace-nowrap text-center text-[14px] leading-[16.8px] ${on ? "font-[500] text-ink" : "font-[400] text-muted"}`}
              >
                {c}
              </span>
            </span>
            <span
              {...k(`${prefix}TabIndicatorEl`)}
              className={`h-[2px] w-[16px] rounded-t-[1px] bg-accent ${on ? "opacity-100" : "opacity-0"}`}
            />
          </button>
        );
      })}
    </>
  );
}

function Pagination({ page, pages, onPage, prefix, extra = "" }: { page: number; pages: number; onPage: (p: number) => void; prefix: string; extra?: string }) {
  return (
    <div {...k(`${prefix}PaginationEl`)} className={`flex w-full items-start justify-center gap-[12px] ${extra}`}>
      <button type="button" {...k(`${prefix}PageBtnEl`)} aria-label="First page" disabled={page <= 1} onClick={() => onPage(1)} className={pageBtn}>
        <ChevronsLeft size={11} strokeWidth={2} />
      </button>
      <button type="button" {...k(`${prefix}PageBtnEl`)} aria-label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} className={pageBtn}>
        <ChevronLeft size={11} strokeWidth={2} />
      </button>
      <span {...k(`${prefix}PageLabelEl`)} className="whitespace-nowrap text-center text-[14px] font-[500] leading-[16.8px] text-ink">
        {page} of {pages}
      </span>
      <button type="button" {...k(`${prefix}PageBtnEl`)} aria-label="Next page" disabled={page >= pages} onClick={() => onPage(page + 1)} className={pageBtn}>
        <ChevronRight size={11} strokeWidth={2} />
      </button>
      <button type="button" {...k(`${prefix}PageBtnEl`)} aria-label="Last page" disabled={page >= pages} onClick={() => onPage(pages)} className={pageBtn}>
        <ChevronsRight size={11} strokeWidth={2} />
      </button>
    </div>
  );
}

/** KSHM /blogs: mirrored header + category tabs, featured + 3-col grid (desktop) or card stack (mobile), pagination. */
export function BlogsView({ posts, categories }: { posts: BlogPost[]; categories: string[] }) {
  const [category, setCategory] = useState(categories[0] ?? "All");
  const [page, setPage] = useState(1);
  const filtered = category === "All" ? posts : posts.filter((p) => p.category === category);

  const pick = (c: string) => {
    setCategory(c);
    setPage(1);
  };

  const desktopPages = Math.max(1, Math.ceil(filtered.length / PER_DESKTOP));
  const mobilePages = Math.max(1, Math.ceil(filtered.length / PER_MOBILE));
  const dPage = Math.min(page, desktopPages);
  const mPage = Math.min(page, mobilePages);
  const dPosts = filtered.slice((dPage - 1) * PER_DESKTOP, dPage * PER_DESKTOP);
  const mPosts = filtered.slice((mPage - 1) * PER_MOBILE, mPage * PER_MOBILE);
  const [featured, ...rest] = dPosts;
  const rows = Array.from({ length: Math.ceil(rest.length / 3) }, (_, r) => rest.slice(r * 3, r * 3 + 3));
  const subtitle = "PLACEHOLDER: one line describing what the journal covers.";

  return (
    <div {...k("BlogsPage-desktop.BlogsDesktopMainEl|BlogsPage-mobile.BlogsMobileMainEl")} className="min-h-[900px] max-lg:min-h-[844px]">
      {/* Desktop header + tabs */}
      <section {...k("BlogsPageHeader-desktop.BlogsHeaderDesktopEl")} aria-label="Aakaura Blogs" className="hidden flex-col gap-[32px] px-[30px] pt-[40px] lg:flex">
        <div {...k("BlogsPageHeader-desktop.BlogsHeaderDesktopIntroEl")} className="flex flex-col items-center gap-[12px]">
          <h1 {...k("BlogsPageHeader-desktop.BlogsHeaderDesktopTitleEl")} className="text-center text-[32px] font-[450] leading-[38.4px] text-ink">
            Aakaura Blogs
          </h1>
          <p {...k("BlogsPageHeader-desktop.BlogsHeaderDesktopSubtitleEl")} className="text-center text-[16px] leading-[21.6px] text-muted">
            {subtitle}
          </p>
        </div>
        <div {...k("BlogsPageHeader-desktop.BlogsHeaderDesktopTabsSectionEl")} className="flex flex-col items-center gap-[2px]">
          <nav {...k("BlogsPageHeader-desktop.BlogsHeaderDesktopTabsNavEl")} aria-label="Blog categories" className="flex w-full justify-center px-[20px]">
            <div {...k("BlogsPageHeader-desktop.BlogsHeaderDesktopTabsTrackEl")} className="flex max-w-full items-center justify-center gap-[32px]">
              <CategoryTabs categories={categories} active={category} onPick={pick} prefix="BlogsPageHeader-desktop.BlogsHeaderDesktop" />
            </div>
          </nav>
          <div {...k("BlogsPageHeader-desktop.BlogsHeaderDesktopTabsBorderEl")} className="w-full border-b border-line" />
        </div>
      </section>

      {/* Desktop list */}
      <section {...k("BlogsListSection-desktop.BlogsListDesktopSectionEl")} aria-label="Blog posts" className="hidden flex-col gap-[32px] pb-[32px] lg:flex">
        <div {...k("BlogsListSection-desktop.BlogsListDesktopInnerEl")} className="flex flex-col items-stretch gap-[24px] px-[30px] pt-[16px]">
          <div {...k("BlogsListSection-desktop.BlogsListDesktopStackEl")} className="flex flex-col items-stretch gap-[30px]">
            {featured ? (
              <>
                <BlogCardFeatured post={featured} />
                {rows.map((row) => (
                  <div key={row[0].slug} {...k("BlogsListSection-desktop.BlogsListDesktopGridRowEl")} className="grid grid-cols-3 items-start gap-[16px]">
                    {row.map((p) => (
                      <BlogCard key={p.slug} post={p} />
                    ))}
                  </div>
                ))}
              </>
            ) : (
              <p className="py-16 text-center text-muted">No posts in this category yet.</p>
            )}
          </div>
        </div>
        {filtered.length > 0 && <Pagination page={dPage} pages={desktopPages} onPage={setPage} prefix="BlogsListSection-desktop.BlogsListDesktop" extra="pb-[80px]" />}
      </section>

      {/* Mobile header + sticky tabs */}
      <section {...k("BlogsPageHeader-mobile.BlogsHeaderMobileEl")} aria-label="Aakaura Blogs" className="mb-[32px] flex flex-col bg-transparent pb-0 pt-[44px] lg:hidden">
        <div {...k("BlogsPageHeader-mobile.BlogsHeaderMobileIntroEl")} className="flex flex-col items-center gap-[12px] px-[20px]">
          <h1 {...k("BlogsPageHeader-mobile.BlogsHeaderMobileTitleEl")} className="text-center text-[28px] font-[450] leading-[33.6px] text-ink">
            Aakaura Blogs
          </h1>
          <p {...k("BlogsPageHeader-mobile.BlogsHeaderMobileSubtitleEl")} className="text-center text-[14px] leading-[18.9px] text-muted">
            {subtitle}
          </p>
        </div>
      </section>
      <div {...k("BlogsPageHeader-mobile.BlogsHeaderMobileTabsStickySentinelEl")} className="invisible h-px pointer-events-none lg:hidden" />
      <div {...k("BlogsPageHeader-mobile.BlogsHeaderMobileTabsSectionEl")} className="sticky top-[102px] z-[199] -mt-[24px] flex flex-col items-start gap-[2px] bg-surface pt-[24px] lg:hidden">
        <nav
          {...k("BlogsPageHeader-mobile.BlogsHeaderMobileTabsNavEl")}
          aria-label="Blog categories"
          className="flex w-full overflow-x-auto overflow-y-hidden [justify-content:safe_center] [scroll-padding-inline:20px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div {...k("BlogsPageHeader-mobile.BlogsHeaderMobileTabsTrackEl")} className="flex w-max max-w-none items-center gap-[24px] px-[20px]">
            <CategoryTabs categories={categories} active={category} onPick={pick} prefix="BlogsPageHeader-mobile.BlogsHeaderMobile" />
          </div>
        </nav>
        <div {...k("BlogsPageHeader-mobile.BlogsHeaderMobileTabsBorderEl")} className="w-full border-b border-line" />
      </div>

      {/* Mobile list */}
      <section {...k("BlogsListSection-mobile.BlogsListMobileSectionEl")} aria-label="Blog posts" className="flex flex-col items-start gap-[32px] px-[20px] pb-[64px] pt-[16px] lg:hidden">
        <div {...k("BlogsListSection-mobile.BlogsListMobileCardsEl")} className="flex w-full flex-col items-stretch gap-[24px]">
          {mPosts.length > 0 ? (
            mPosts.map((p) => <BlogCard key={p.slug} post={p} />)
          ) : (
            <p className="py-16 text-center text-muted">No posts in this category yet.</p>
          )}
        </div>
        {filtered.length > 0 && <Pagination page={mPage} pages={mobilePages} onPage={setPage} prefix="BlogsListSection-mobile.BlogsListMobile" />}
      </section>
    </div>
  );
}
