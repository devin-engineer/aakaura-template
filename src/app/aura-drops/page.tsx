import type { Metadata } from "next";
import { DropsView } from "@/components/drops/DropsView";
import { getDrops } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Aura Drops",
  description: "Limited, numbered Aakaura drops. Small batches, hand-shaped, no restocks.",
  alternates: { canonical: "/aura-drops" },
};

/** KSHM "Conscious Drops" page: hero shell + numbered drop cards with edit/status pills. */
export default async function DropsPage() {
  const drops = await getDrops();
  return <DropsView drops={drops} />;
}
