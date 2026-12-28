import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryHero } from "@/components/category/CategoryHero";
import { CategoryProducts } from "@/components/category/CategoryProducts";
import { FeatureTrio } from "@/components/FeatureTrio";
import { HomeMovement } from "@/components/home/HomeMovement";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { k } from "@/lib/parity";
import { getCollection, getCollections, getListing, getProducts } from "@/lib/catalog";
import content from "@/data/content.json";
import category from "@/data/category.json";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getCollections()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = await getCollection((await params).slug);
  if (!c) return {};
  return { title: `${c.name} ${c.category}`, description: `${c.descriptor}. ${c.description}`, alternates: { canonical: `/collections/${c.slug}` } };
}

/**
 * KSHM category page: one layout for every collection. A grouped (campaign) collection lists the products named in
 * `collection.products` and adds the real-movement gallery after the bands, as KSHM's sale page does.
 */
export default async function CollectionPage({ params }: Params) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) notFound();
  const grouped = collection.layout === "grouped";
  const [items, products] = await Promise.all([grouped ? getListing({ handles: collection.products ?? [] }) : getListing({ collection: slug }), getProducts()]);
  const handles = grouped ? (collection.products ?? []) : [...new Set(items.map((i) => i.handle))];
  const groups = handles
    .map((h) => products.find((p) => p.handle === h))
    .filter((p) => p !== undefined)
    .map((p) => ({ product: p, items: items.filter((i) => i.handle === p.handle) }));
  const cards = groups.map(({ product }) => ({
    handle: product.handle,
    title: product.title,
    image: product.variants[0].card.styled[0],
    bullets: product.features.slice(0, 2).map((f) => f.title),
  }));
  const motif = (category.motifs as Record<string, { id: string }>)[slug];

  return (
    <div
      {...k("CategoryHero-desktop.CategoryPageMainEl|CategoryHero-mobile.CategoryPageMainEl")}
      className="relative min-h-screen bg-surface max-lg:flex max-lg:flex-col max-lg:items-stretch"
    >
      <h1 {...k("CategoryHero-desktop.CategoryPageVisuallyHiddenH1El|CategoryHero-mobile.CategoryPageVisuallyHiddenH1El")} className="pointer-events-none sr-only text-[32px] font-bold">
        {collection.name}
      </h1>
      <CategoryHero collection={collection} cards={cards} motif={motif} />
      <Suspense>
        <CategoryProducts groups={groups} />
      </Suspense>
      {grouped && <HomeMovement />}
      <FeatureTrio items={content.why} />
      <ScrollToTopButton />
    </div>
  );
}
