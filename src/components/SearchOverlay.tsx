"use client";

import { useRef, useState } from "react";
import { Overlay } from "./Overlay";
import { useStore } from "./StoreProvider";
import { CloseIcon, SearchIcon } from "./icons";
import { k } from "@/lib/parity";
import { SearchBody, useSearchResults } from "./nav/SearchBody";
import type { ListingItem } from "@/lib/types";

/**
 * KSHM desktop search: right-hand drawer with a pill search field, "Most searched" keywords and
 * featured products, switching to a result grid while typing (GET /api/search?q=).
 */
export function SearchOverlay({ featured }: { featured: ListingItem[] }) {
  const { overlay, close } = useStore();
  const isOpen = overlay === "search";
  const inputRef = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const results = useSearchResults(q);

  return (
    <Overlay
      open={isOpen}
      onClose={close}
      label="Search"
      initialFocus={inputRef}
      kPanel="SearchModal.SearchDrawerEl"
      kBackdrop="SearchModal.SearchOverlayEl"
      backdropClassName="bg-scrim-strong"
      className="max-lg:inset-x-[16px] max-lg:inset-y-auto max-lg:bottom-0 max-lg:top-[44px] max-lg:h-auto max-lg:max-h-none max-lg:max-w-none max-lg:rounded-t-[20px] max-lg:border max-lg:border-b-0 max-lg:border-line lg:h-[calc(100dvh-40px)] lg:max-h-[860px] lg:w-[422px] lg:rounded-[20px] lg:border lg:border-line lg:shadow-[0_0_24px_rgba(0,0,0,0.12)] lg:overflow-hidden"
    >
      <div {...k("SearchModal.SearchInnerEl")} className="flex h-full min-h-0 flex-col gap-[12px] lg:min-w-[420px]">
        <header {...k("SearchModal.SearchHeaderEl")} className="flex shrink-0 flex-col px-[20px] pb-[16px]">
          <div {...k("SearchModal.SearchHeaderTopRowEl")} className="flex h-[64px] items-center justify-between py-[10px]">
            <h2 {...k("SearchModal.SearchTitleEl")} className="m-0 text-[20px] font-medium leading-[1.2] text-ink">
              Search
            </h2>
            <button {...k("SearchModal.SearchCloseButtonEl")} type="button" onClick={close} aria-label="Close search" className="inline-flex items-center justify-center text-ink hover:opacity-75">
              <CloseIcon size={14} />
            </button>
          </div>
          <div {...k("SearchModal.SearchFieldWrapEl")} className="w-full shrink-0">
            <form role="search" onSubmit={(e) => e.preventDefault()}>
              <div {...k("SearchModal.SearchFieldEl")} className="flex min-h-[48px] items-center gap-[12px] rounded-[999px] bg-ink/[.04] py-[8px] pl-[20px] pr-[8px]">
                <input
                  {...k("SearchModal.SearchInputEl")}
                  ref={inputRef}
                  type="search"
                  role="searchbox"
                  aria-label="Search products"
                  placeholder="Search any product..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  className="min-w-0 flex-1 bg-transparent text-[14px] leading-[1.35] text-ink outline-none placeholder:text-ink/45 [&::-webkit-search-cancel-button]:hidden"
                />
                {q ? (
                  <button {...k("SearchModal.SearchClearButtonEl")} type="button" onClick={() => setQ("")} className="shrink-0 bg-transparent px-[20px] text-[10px] uppercase leading-[1.35] text-muted hover:opacity-80">
                    Clear
                  </button>
                ) : (
                  <span {...k("SearchModal.SearchIconButtonEl")} className="inline-flex shrink-0 items-center justify-center px-[16px] py-[10px] text-ink/45" aria-hidden="true">
                    <SearchIcon size={18} />
                  </span>
                )}
              </div>
            </form>
          </div>
        </header>
        <SearchBody q={q} results={results} variant="drawer" featured={featured} onKeyword={setQ} onPick={close} />
      </div>
    </Overlay>
  );
}
