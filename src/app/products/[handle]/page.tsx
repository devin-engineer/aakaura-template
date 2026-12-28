import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Hero } from "@/components/pdp/Hero";
import { ProductDetail } from "@/components/ProductDetail";
import { PdpStory } from "@/components/PdpStory";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { getCollection, getProduct, getProducts, getRelated, getReviews } from "@/lib/catalog";
import { imageUrl } from "@/lib/format";
import { productHref } from "@/lib/links";
import { k } from "@/lib/parity";
import { brand } from "@/theme/tokens";

type Params = { params: Promise<{ handle: string }> };

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = await getProduct((await params).handle);
  if (!p) return {};
  const img = imageUrl(p.variants[0].images.product[0], 1200, 1500);
  return {
    title: `${p.title} | ${p.category}`,
    description: p.summary,
    alternates: { canonical: productHref(p.handle) },
    openGraph: { title: p.title, description: p.summary, images: [{ url: img, width: 1200, height: 1500 }], type: "website" },
  };
}

export default async function ProductPage({ params }: Params) {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) notFound();
  const [collection, related, reviews] = await Promise.all([getCollection(product.collection), getRelated(product), getReviews(product.id)]);
  const v0 = product.variants[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.summary,
    sku: product.id,
    category: product.category,
    brand: { "@type": "Brand", name: brand.name },
    image: v0.images.product.slice(0, 3).map((i) => imageUrl(i, 1200, 1500)),
    offers: product.variants.map((v) => ({
      "@type": "Offer",
      sku: v.id,
      url: `${brand.siteUrl}${productHref(product.handle, v.id)}`,
      priceCurrency: brand.currency,
      price: product.price,
      availability: v.sizes.some((s) => s.available) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    })),
    ...(product.rating ? { aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating.average, reviewCount: product.rating.count } } : {}),
  };

  return (
    <div {...k("ProductDetailPage-desktop.PdpDesktopMainEl|ProductDetailPage-mobile.PdpMobileMainEl")} className="relative z-0 -mt-[100px] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <Hero image={v0.images.styled[0] ?? v0.images.product[0]} target="product" />

      <div id="product">
        <Suspense>
          <ProductDetail product={product} collectionName={collection?.name ?? product.category} />
        </Suspense>
      </div>

      <PdpStory product={product} collectionName={collection?.name ?? product.category} related={related} reviews={reviews} />

      <ScrollToTopButton />
    </div>
  );
}
