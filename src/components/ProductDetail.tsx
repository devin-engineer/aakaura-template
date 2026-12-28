"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useStore } from "./StoreProvider";
import { PdpGallery } from "./PdpGallery";
import { FinishPicker, SelectedSizeRow, SizeSection, ViewPicker, type GalleryView } from "./VariantPicker";
import { SizeGuide } from "./SizeGuide";
import { InfoHeader, OfferStrip, PriceBlock, ProductAccordion, PromiseRow, RatingRow } from "./pdp/InfoParts";
import { DeliveryOptions } from "./pdp/Delivery";
import { CtaRow, StickyBuyBar } from "./pdp/BuyButtons";
import { track } from "@/lib/track";
import { productHref } from "@/lib/links";
import { k } from "@/lib/parity";
import info from "@/data/pdp/info.json";
import type { Product, SizeOption } from "@/lib/types";

const DESKTOP = "ProductDetailPage-desktop";
const MOBILE = "ProductDetailPage-mobile";

/**
 * KSHM PDP buy box, mirrored in two trees switched at 1024px.
 * Desktop: gallery column + sticky info column (breadcrumb, title, summary, rating row, material line,
 * price + badge, coupon cards, finish picker, size picker + size guide, Add to Bag / Buy Now → "Go to Bag",
 * pincode check, ship/returns pair, detail accordions).
 * Mobile: gallery strip + content column (no breadcrumb, no inline CTA; the sticky buy bar carries the CTA).
 * The first available size is preselected, the finish lives in the URL (`?variant=`).
 */
export function ProductDetail({ product, collectionName }: { product: Product; collectionName?: string }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { addToCart, open } = useStore();

  const variantParam = params.get("variant");
  // Shopify and ad links (`?variant=<numeric id>`) arrive as option names, e.g. `?Finish=Walnut&Size=M`.
  const isLinked = (s: SizeOption) => Boolean(s.selectedOptions?.length) && s.selectedOptions!.every((o) => params.get(o.name) === o.value);
  const variant = product.variants.find((v) => v.id === variantParam) ?? product.variants.find((v) => v.sizes.some(isLinked)) ?? product.variants[0];
  const linked = variant.sizes.find(isLinked);
  // A linked size that is sold out stays unselected rather than swapping in another one.
  const preselected = linked ?? variant.sizes.find((s) => s.available);
  const firstAvailable = preselected?.available ? preselected.label : null;
  const [picked, setPicked] = useState<{ variantId: string; label: string } | null>(null);
  const size = picked && picked.variantId === variant.id && variant.sizes.some((s) => s.label === picked.label && s.available) ? picked.label : firstAvailable;
  const option = variant.sizes.find((s) => s.label === size);
  const price = option?.price ?? product.price;
  const contentId = option?.merchandiseId ?? variant.id;

  const [addedKey, setAddedKey] = useState<string | null>(null);
  const selectionKey = `${variant.id}::${size ?? ""}`;
  const added = addedKey === selectionKey;
  const [guide, setGuide] = useState(false);
  const [view, setView] = useState<GalleryView>("product");
  const shownView = variant.images.styled.length > 0 ? view : "product";
  const sectionRef = useRef<HTMLElement>(null);
  const viewed = useRef<string | null>(null);

  useEffect(() => {
    if (viewed.current === variant.id) return;
    viewed.current = variant.id;
    track("ViewContent", { currency: "INR", value: price, content_ids: [contentId], contents: [{ id: contentId, quantity: 1 }], content_type: "product" });
  }, [variant.id, price, contentId]);

  const chooseVariant = (id: string) => {
    setPicked(null);
    setAddedKey(null);
    router.replace(`${pathname}?variant=${encodeURIComponent(id)}`, { scroll: false });
  };

  const chooseSize = (label: string) => {
    setPicked({ variantId: variant.id, label });
    setAddedKey(null);
  };

  const add = (goCheckout: boolean) => {
    if (!size) return;
    void addToCart({
      variantId: variant.id,
      merchandiseId: option?.merchandiseId,
      productId: product.id,
      handle: product.handle,
      title: product.title,
      variantTitle: `${variant.name} / ${size}`,
      options: { Finish: variant.name, Size: size },
      price,
      image: variant.images.product[0],
      url: productHref(product.handle, variant.id),
    }).then((ok) => {
      if (!ok) setAddedKey((key) => (key === selectionKey ? null : key));
    });
    setAddedKey(selectionKey);
    if (goCheckout) open("cart");
  };

  const crumbName = collectionName ?? product.category;
  const gallery = <PdpGallery images={variant.images[shownView]} title={product.title} note={info.galleryNote} />;
  const viewPicker = variant.images.styled.length > 0 && <ViewPicker view={shownView} onView={setView} />;

  return (
    <>
      <section {...k(`${DESKTOP}.PdpDesktopSectionEl`)} className="hidden scroll-mt-[100px] items-start justify-center px-gutter-lg pb-[40px] pt-[48px] lg:flex">
        <div {...k(`${DESKTOP}.PdpDesktopInnerEl`)} className="flex w-full items-start gap-[30px]">
          <div {...k(`${DESKTOP}.PdpDesktopGalleryColEl`)} className="max-w-full flex-none">
            {gallery}
          </div>
          <div {...k(`${DESKTOP}.PdpDesktopInfoWrapEl`)} className="sticky top-[80px] flex min-w-0 flex-1 flex-col gap-[30px]">
            <nav {...k(`${DESKTOP}.PdpDesktopBreadcrumbRowEl`)} aria-label="Breadcrumb" className="flex items-center gap-[8px]">
              <Link {...k(`${DESKTOP}.PdpDesktopBreadcrumbLinkEl`)} href="/collections" className="whitespace-nowrap text-[12px] leading-[16.2px] text-ink">
                Shop All
              </Link>
              <span {...k(`${DESKTOP}.PdpDesktopBreadcrumbSepEl`)} className="text-[12px] leading-[normal] text-ink" aria-hidden="true">
                /
              </span>
              <Link {...k(`${DESKTOP}.PdpDesktopBreadcrumbCurrentLinkEl`)} href={`/collections/${product.collection}`} className="whitespace-nowrap text-[12px] font-[450] leading-[14.4px] text-ink">
                {crumbName}
              </Link>
            </nav>
            <div {...k(`${DESKTOP}.PdpDesktopInfoColEl`)} className="relative flex flex-1 flex-col gap-[32px]">
              <div {...k(`${DESKTOP}.PdpDesktopHeroPriceWrapEl`)} className="flex flex-col gap-[16px]">
                <div {...k(`${DESKTOP}.PdpDesktopHeroClusterEl`)} className="flex flex-col gap-[16px]">
                  <InfoHeader vp="desktop" product={product} />
                  <RatingRow vp="desktop" rating={product.rating} materialLine={product.materialLine} />
                </div>
                <div {...k(`${DESKTOP}.PdpDesktopPriceSectionEl`)} className="flex flex-col gap-[24px]">
                  <PriceBlock vp="desktop" price={price} priceTodo={product.priceTodo} />
                  <OfferStrip vp="desktop" />
                </div>
              </div>
              {viewPicker}
              <FinishPicker vp="desktop" variants={product.variants} variantId={variant.id} onVariant={chooseVariant} />
              <SizeSection vp="desktop" variant={variant} size={size} onSize={chooseSize} onSizeGuide={() => setGuide(true)} />
              <CtaRow added={added} disabled={!size} onAdd={() => add(false)} onBuy={() => add(true)} onGoToBag={() => open("cart")} />
              <DeliveryOptions vp="desktop" />
              <PromiseRow vp="desktop" />
              <ProductAccordion details={product.details} />
            </div>
          </div>
        </div>
      </section>

      <section ref={sectionRef} {...k(`${MOBILE}.PdpMobileSectionEl`)} className="scroll-mt-[100px] pb-[30px] lg:hidden">
        <div {...k(`${MOBILE}.PdpMobileGalleryWrapEl`)} className="pt-[32px]">
          {gallery}
        </div>
        <div {...k(`${MOBILE}.PdpMobileContentEl`)} className="relative flex flex-col gap-[32px] overflow-hidden px-gutter pt-[24px]">
          <div {...k(`${MOBILE}.PdpMobileHeroColorPriceGroupEl`)} className="flex flex-col gap-[24px]">
            <div {...k(`${MOBILE}.PdpMobileHeroClusterEl`)} className="flex flex-col gap-[16px]">
              <InfoHeader vp="mobile" product={product} />
              <RatingRow vp="mobile" rating={product.rating} materialLine={product.materialLine} />
            </div>
            <FinishPicker vp="mobile" variants={product.variants} variantId={variant.id} onVariant={chooseVariant} />
            <div {...k(`${MOBILE}.PdpMobilePriceSectionEl`)} className="flex flex-col gap-[24px]">
              <PriceBlock vp="mobile" price={price} priceTodo={product.priceTodo} />
              <OfferStrip vp="mobile" />
            </div>
          </div>
          {viewPicker}
          <div {...k(`${MOBILE}.PdpMobileSizeAndInfoGroupEl`)} className="flex flex-col gap-[16px]">
            <SizeSection vp="mobile" variant={variant} size={size} onSize={chooseSize} onSizeGuide={() => setGuide(true)} />
            <SelectedSizeRow vp="mobile" variant={variant} size={size} />
          </div>
          <DeliveryOptions vp="mobile" />
          <PromiseRow vp="mobile" />
          <ProductAccordion details={product.details} />
        </div>
      </section>

      <StickyBuyBar
        sectionRef={sectionRef}
        variant={variant}
        size={size}
        price={price}
        priceTodo={product.priceTodo}
        added={added}
        disabled={!size}
        onAdd={() => add(false)}
        onBuy={() => add(true)}
        onGoToBag={() => open("cart")}
      />

      <SizeGuide open={guide} onClose={() => setGuide(false)} title={product.title} sizes={variant.sizes} category={product.category} />
    </>
  );
}
