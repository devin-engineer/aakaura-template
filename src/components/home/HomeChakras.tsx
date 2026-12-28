import { ChakraSection } from "@/components/ChakraSection";
import { getChakras, getListing } from "@/lib/catalog";
import type { ListingItem } from "@/lib/types";

export async function HomeChakras() {
  const [chakras, all] = await Promise.all([getChakras(), getListing()]);
  const itemsByChakra: Record<string, ListingItem[]> = {};
  for (const it of all) {
    const list = (itemsByChakra[it.chakra] ??= []);
    if (!list.some((x) => x.handle === it.handle)) list.push(it);
  }
  return <ChakraSection chakras={chakras} itemsByChakra={itemsByChakra} />;
}
