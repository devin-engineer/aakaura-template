"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "../StoreProvider";

export function OpenBag() {
  const router = useRouter();
  const { open } = useStore();
  useEffect(() => {
    open("cart");
    router.replace("/collections");
  }, [open, router]);
  return null;
}
