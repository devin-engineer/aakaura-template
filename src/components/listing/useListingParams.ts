"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

/** Listing state lives in the URL (?sort=&chakra=&color=&product=&view=&cols=&mcols=): read it and replace it in place. */
export function useListingParams() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const update = (mut: (p: URLSearchParams) => void) => {
    const next = new URLSearchParams(params.toString());
    mut(next);
    const s = next.toString();
    router.replace(s ? `${pathname}?${s}` : pathname, { scroll: false });
  };
  return { params, update };
}
