"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/track";

/** Fires PageView on every route change (KSHM: Meta PageView on each route). */
export function PageViewTracker() {
  const pathname = usePathname();
  useEffect(() => {
    track("PageView", { path: pathname });
  }, [pathname]);
  return null;
}
