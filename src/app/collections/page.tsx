import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { CategoryChips } from "@/components/CategoryChips";
import { CollectionGrid } from "@/components/CollectionGrid";
import { FeatureTrio } from "@/components/FeatureTrio";
import type { Promo } from "@/components/PromoTile";
import { k } from "@/lib/parity";
import { getCollections, getFacets, getListing } from "@/lib/catalog";
import content from "@/data/content.json";
import listing from "@/data/listing.json";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Every hand-shaped Aakaura piece: wall hangings, figurines, wood earrings, bag charms, mugs, Heart Chakra jewellery and mufflers.",
  alternates: { canonical: "/collections" },
};

export default async function ShopAllPage() {
  const [items, collections] = await Promise.all([getListing(), getCollections()]);
  const facets = await getFacets(items);
  const { motif, categoryCards, promos } = listing.collections;
  return (
    <div {...k("ShopAllPage-desktop.ShopMainEl|ShopAllPage-mobile.ShopMainEl")} className="relative flex min-h-[844px] flex-col items-stretch gap-[30px] bg-surface lg:block lg:min-h-[900px]">
      <h1 {...k("ShopAllPage-desktop.VisuallyHiddenH1El|ShopAllPage-mobile.VisuallyHiddenH1El")} className="sr-only">
        Shop All
      </h1>
      <section {...k("ShopAllPage-desktop.ShopAllDarkSectionEl")}>
        <div className="relative">
          <div>
            <PageHero
              title="Shop All"
              lines={["Every piece we shape,", "gathered."]}
              motif={motif}
              dimLead
              cards={<CategoryChips collections={collections.filter((c) => c.layout === "standard").slice(0, 5)} images={categoryCards} />}
            />
          </div>
        </div>
      </section>
      <section {...k("ShopAllPage-desktop.ShopAllProductsSectionEl|ShopAllPage-mobile.ShopAllProductsSectionEl")} className="bg-surface px-[20px] lg:px-[30px] lg:pt-[30px]">
        <Suspense>
          <CollectionGrid items={items} facets={facets} promos={promos as Promo[]} />
        </Suspense>
      </section>
      <FeatureTrio items={content.why} />
    </div>
  );
}
