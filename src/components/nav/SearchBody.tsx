"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { k } from "@/lib/parity";
import { imageUrl } from "@/lib/format";
import { track } from "@/lib/track";
import { BADGE_LABELS } from "@/components/Badges";
import { Price } from "@/components/Price";
import { ChevronRight } from "@/components/icons";
import { badgeStyles } from "@/theme/tokens";
import type { ListingItem } from "@/lib/types";
import nav from "@/data/nav.json";

/** Debounced search against the local `/api/search` route (KSHM: GET /search?q=), with Search tracking. */
export function useSearchResults(query: string) {
  const [found, setFound] = useState<{ term: string; items: ListingItem[] } | null>(null);
  const term = query.trim();
  useEffect(() => {
    if (!term) return;
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(term)}`, { signal: ctrl.signal });
        const data = (await res.json()) as { items: ListingItem[] };
        setFound({ term, items: data.items });
        track("Search", { search_string: term });
      } catch (e) {
        if ((e as Error).name !== "AbortError") setFound({ term, items: [] });
      }
    }, 250);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [term]);
  return term && found?.term === term ? found.items : null;
}

function SearchProductCard({ item, onPick }: { item: ListingItem; onPick: () => void }) {
  return (
    <Link {...k("SearchModal.SearchProductLinkEl")} href={item.href} onClick={onPick} className="flex min-w-0 flex-col gap-[12px] text-ink hover:opacity-90">
      <div {...k("SearchModal.SearchProductImageEl")} className="relative aspect-[3/4] w-full overflow-hidden rounded-[12px] bg-ink/[.06]">
        <Image src={imageUrl(item.primaryImage, 320, 426)} alt="" fill sizes="(min-width: 1024px) 120px, 152px" className="object-cover" />
        {item.tags.length > 0 && (
          <div {...k("SearchModal.SearchProductTagsEl")} className="pointer-events-none absolute left-0 top-[8px] z-[1] flex max-w-[calc(100%-16px)] flex-col items-start gap-[6px]">
            {item.tags.map((t) => (
              <span
                key={t}
                {...k("SearchModal.SearchProductTagEl")}
                className="flex min-h-[24px] max-w-full items-center overflow-hidden text-ellipsis whitespace-nowrap rounded-r-[4px] px-[6px] py-[4px] text-[12px] font-[450] leading-[15px]"
                style={{ background: badgeStyles[t].bg, color: badgeStyles[t].fg }}
              >
                {BADGE_LABELS[t]}
              </span>
            ))}
          </div>
        )}
      </div>
      <div {...k("SearchModal.SearchProductCopyEl")} className="flex min-w-0 flex-col items-stretch gap-[4px]">
        <span {...k("SearchModal.SearchProductTitleEl")} className="line-clamp-2 text-[12px] leading-[1.35] text-ink">
          {item.title}
        </span>
        <span {...k("SearchModal.SearchProductPriceEl")} className="text-[12px] leading-[1.35] text-muted">
          <Price value={item.price} todo={item.priceTodo} className="text-[12px] leading-[1.35]" />
        </span>
      </div>
    </Link>
  );
}

/**
 * KSHM's SearchModal.SearchBodyEl, shared by the desktop drawer and the mobile menu's in-place results:
 * empty query → "Most searched" keywords + dashed rule + featured products; typed query → result grid.
 */
export function SearchBody({
  q,
  results,
  variant,
  featured,
  onKeyword,
  onPick,
}: {
  q: string;
  results: ListingItem[] | null;
  variant: "drawer" | "inline";
  featured: ListingItem[];
  onKeyword: (term: string) => void;
  onPick: () => void;
}) {
  const gridCols = variant === "drawer" ? "grid-cols-3" : "grid-cols-2";
  const term = q.trim();
  return (
    <div {...k("SearchModal.SearchBodyEl")} className={`no-scrollbar flex min-h-0 flex-1 flex-col gap-[16px] overflow-y-auto ${variant === "drawer" ? "px-[20px] pb-[32px]" : "px-0 pb-[24px]"}`} aria-live="polite">
      {!term ? (
        <>
          <section {...k("SearchModal.SearchKeywordSectionEl")} className="flex w-full flex-col items-stretch gap-[8px]">
            <p {...k("SearchModal.SearchSectionLabelEl")} className="m-0 text-[12px] uppercase leading-[1.35] text-muted">
              Most searched
            </p>
            <ul {...k("SearchModal.SearchKeywordListEl")} className="m-0 flex list-none flex-col p-0">
              {nav.popularSearches.map((s) => (
                <li key={s}>
                  <button {...k("SearchModal.SearchKeywordButtonEl")} type="button" onClick={() => onKeyword(s)} className="flex w-full items-center justify-between gap-[16px] bg-transparent px-0 py-[10px] text-left text-[14px] leading-[1.35] text-ink hover:opacity-75">
                    <span>{s}</span>
                    <span {...k("SearchModal.SearchSuggestionArrowEl")} className="inline-flex shrink-0 items-center justify-center text-ink/45">
                      <ChevronRight size={16} aria-hidden="true" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <hr {...k("SearchModal.SearchDividerEl")} className="m-0 h-0 w-full border-0 border-t border-dashed border-ink/15" />
          <section {...k("SearchModal.SearchProductsSectionEl")} className="flex w-full flex-col items-stretch gap-[12px]">
            <p {...k("SearchModal.SearchSectionLabelEl")} className="m-0 text-[12px] uppercase leading-[1.35] text-muted">
              Featured Products
            </p>
            <div {...k("SearchModal.SearchProductsGridEl")} className={`grid gap-x-[12px] gap-y-[20px] transition-opacity duration-200 ${gridCols}`}>
              {featured.map((item) => (
                <SearchProductCard key={item.key} item={item} onPick={onPick} />
              ))}
            </div>
          </section>
        </>
      ) : results === null ? null : results.length === 0 ? (
        <p className="text-[14px] leading-[1.35] text-muted">No products match “{term}”.</p>
      ) : (
        <section {...k("SearchModal.SearchProductsSectionEl")} className="flex w-full flex-col items-stretch gap-[12px]">
          <p {...k("SearchModal.SearchSectionLabelEl")} className="m-0 text-[12px] uppercase leading-[1.35] text-muted">
            Products
          </p>
          <div {...k("SearchModal.SearchProductsGridEl")} className={`grid gap-x-[12px] gap-y-[20px] transition-opacity duration-200 ${gridCols}`}>
            {results.map((item) => (
              <SearchProductCard key={item.key} item={item} onPick={onPick} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
