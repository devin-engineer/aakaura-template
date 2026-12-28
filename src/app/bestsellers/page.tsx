import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { CollectionGrid } from "@/components/CollectionGrid";
import { FeatureTrio } from "@/components/FeatureTrio";
import { k } from "@/lib/parity";
import { getFacets, getListing } from "@/lib/catalog";
import content from "@/data/content.json";
import listing from "@/data/listing.json";

export const metadata: Metadata = {
  title: "Bestsellers",
  description: "The Aakaura pieces people keep coming back to.",
  alternates: { canonical: "/bestsellers" },
};

export default async function BestsellersPage() {
  const items = await getListing({ bestsellers: true, sort: "popularity" });
  const facets = await getFacets(items);
  return (
    <div {...k("ShopAllPage-desktop.ShopMainEl|ShopAllPage-mobile.ShopMainEl")} className="relative flex min-h-[844px] flex-col items-stretch gap-[30px] bg-surface lg:block lg:min-h-[900px]">
      <h1 {...k("ShopAllPage-desktop.VisuallyHiddenH1El|ShopAllPage-mobile.VisuallyHiddenH1El")} className="sr-only">
        Bestsellers
      </h1>
      <section {...k("ShopAllPage-desktop.ShopAllDarkSectionEl")}>
        <div className="relative">
          <div>
            <PageHero eyebrow="Bestsellers" lines={["We grow,", "thanks to these."]} tone="deep" motif={listing.bestsellers.motif} />
          </div>
        </div>
      </section>
      <section {...k("ShopAllPage-desktop.ShopAllProductsSectionEl|ShopAllPage-mobile.ShopAllProductsSectionEl")} className="bg-surface px-[20px] lg:px-[30px] lg:pt-[30px]">
        <Suspense>
          <CollectionGrid items={items} facets={facets} densityToggle />
        </Suspense>
      </section>
      <FeatureTrio items={content.why} />
    </div>
  );
}
