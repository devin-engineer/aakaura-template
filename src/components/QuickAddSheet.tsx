"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Overlay } from "./Overlay";
import { Price } from "./Price";
import { useStore } from "./StoreProvider";
import { CloseIcon, MinusIcon, PlusIcon } from "./icons";
import type { GalleryView } from "./VariantPicker";
import { QuickAddGallery } from "./quick-add/QuickAddGallery";
import { QuickAddOptions } from "./quick-add/QuickAddOptions";
import { productHref } from "@/lib/links";
import { k } from "@/lib/parity";
import type { ListingItem, Product } from "@/lib/types";

const name = (suffix: string) => k(`WishlistQuickAddModal-desktop.WishlistQuickAdd${suffix}El|WishlistQuickAddModal-mobile.WishlistQuickAdd${suffix}El`);

/**
 * KSHM `WishlistQuickAddModal`: a card's add button opens a centred 520px panel (bottom sheet below 1024px)
 * with the product's gallery, copy, price, quantity pill, the PDP option rows and See Details / Add to Bag.
 * The full product (finishes, sizes, galleries) is fetched from /api/quick-add; the card's finish is preselected.
 */
export function QuickAddSheet({ item, onClose }: { item: ListingItem | null; onClose: () => void }) {
  // Keep the last item rendered while the panel animates out; a new session (fresh selection) per open.
  const [last, setLast] = useState(item);
  const [shown, setShown] = useState(item);
  const [session, setSession] = useState(0);
  if (item !== last) {
    setLast(item);
    if (item) {
      setShown(item);
      setSession((s) => s + 1);
    }
  }

  return (
    <Overlay
      open={Boolean(item)}
      onClose={onClose}
      label={shown?.title ?? "Quick add"}
      placement="center"
      mobile="bottom"
      kPanel="WishlistQuickAddModal-desktop.WishlistQuickAddPanelEl|WishlistQuickAddModal-mobile.WishlistQuickAddPanelEl"
      className="overflow-hidden !shadow-none max-lg:h-[min(593px,calc(100dvh-12px))] max-lg:max-h-[min(593px,calc(100dvh-12px))] max-lg:rounded-t-[12px] max-lg:border max-lg:border-b-0 max-lg:border-line lg:w-[520px] lg:max-w-[calc(100vw-32px)] lg:!max-h-[calc(100dvh-40px)] lg:rounded-[20px]"
    >
      {shown && <QuickAddBody key={`${shown.key}:${session}`} item={shown} onClose={onClose} />}
    </Overlay>
  );
}

function QuickAddBody({ item, onClose }: { item: ListingItem; onClose: () => void }) {
  const { addToCart, open } = useStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [variantId, setVariantId] = useState(item.variantId);
  const [picked, setPicked] = useState<{ variantId: string; label: string } | null>(null);
  const [view, setView] = useState<GalleryView>("product");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`/api/quick-add?handle=${encodeURIComponent(item.handle)}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? (r.json() as Promise<Product>) : null))
      .then(setProduct)
      .catch(() => {});
    return () => ctrl.abort();
  }, [item.handle]);

  const variant = product?.variants.find((v) => v.id === variantId) ?? product?.variants[0];
  const firstAvailable = variant?.sizes.find((s) => s.available)?.label ?? null;
  const size = variant && picked?.variantId === variant.id && variant.sizes.some((s) => s.label === picked.label && s.available) ? picked.label : firstAvailable;
  const option = variant?.sizes.find((s) => s.label === size);
  const shownView = variant && variant.images.styled.length > 0 ? view : "product";
  const images = variant ? variant.images[shownView] : [item.primaryImage, item.secondaryImage];
  const href = productHref(item.handle, variant?.id ?? item.variantId);

  const add = () => {
    if (!product || !variant || !size) return;
    addToCart(
      {
        variantId: variant.id,
        merchandiseId: option?.merchandiseId,
        productId: product.id,
        handle: product.handle,
        title: product.title,
        variantTitle: `${variant.name} / ${size}`,
        options: { Finish: variant.name, Size: size },
        price: option?.price ?? product.price,
        image: variant.images.product[0],
        url: href,
      },
      qty,
    );
    onClose();
    open("cart");
  };

  return (
    <>
      <div {...name("Header")} className="flex h-[64px] shrink-0 items-center justify-end gap-[10px] p-[10px_20px]">
        <button
          {...name("Close")}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex items-center justify-center rounded-[8px] p-[5px] text-ink hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <CloseIcon strokeWidth={2} className="size-[14px] max-lg:size-[12px]" />
        </button>
      </div>
      <div {...name("Scroll")} className="min-h-0 flex-1 overflow-y-auto p-[0_20px_24px]">
        <div {...name("Hero")} className="mb-[20px] flex items-start gap-[14px]">
          <QuickAddGallery key={`${variant?.id}:${shownView}`} images={images} title={item.title} href={href} />
          <div {...name("ProductDetails")} className="flex min-h-[169px] min-w-0 flex-1 flex-col items-start justify-between gap-[8px]">
            <div {...name("ProductCopy")} className="flex w-full flex-col items-start gap-[12px]">
              <h2 {...name("Title")} className="text-[18px] font-[500] leading-[21.6px] text-ink">
                {item.title}
              </h2>
              {product && (
                <p {...name("Description")} className="text-[14px] leading-[18.9px] text-muted">
                  {product.summary}
                </p>
              )}
              <p {...name("Price")} className="text-[18px] leading-[24.3px] text-ink">
                <Price value={option?.price ?? item.price} todo={item.priceTodo} />
              </p>
            </div>
            <div {...name("QtyPill")} className="flex h-[28px] items-center justify-center gap-[8px] rounded-[14px] border border-line bg-card p-[10px_8px]">
              <button
                {...name("QtyBtn")}
                type="button"
                aria-label="Decrease quantity"
                disabled={qty <= 1}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex items-center justify-center text-ink disabled:cursor-not-allowed disabled:opacity-35"
              >
                <MinusIcon size={10} strokeWidth={2.5} />
              </button>
              <span {...name("QtyValue")} aria-live="polite" className="min-w-[16px] text-center text-[16px] leading-[21px] text-ink">
                {qty}
              </span>
              <button {...name("QtyBtn")} type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="flex items-center justify-center text-ink">
                <PlusIcon size={10} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
        <div {...name("Divider")} className="mb-[20px] h-0 w-full border-t border-dashed border-ink/20" />
        {product &&
          variant &&
          (["desktop", "mobile"] as const).map((vp) => (
            <QuickAddOptions
              key={vp}
              vp={vp}
              product={product}
              variant={variant}
              size={size}
              view={shownView}
              onVariant={(id) => {
                setVariantId(id);
                setPicked(null);
              }}
              onSize={(label) => setPicked({ variantId: variant.id, label })}
              onView={setView}
            />
          ))}
      </div>
      <div {...name("Footer")} className="flex shrink-0 items-center gap-[16px] bg-card p-[20px] lg:border-t lg:border-transparent lg:p-[20px_30px]">
        <Link
          {...name("DetailsBtn")}
          href={href}
          onClick={onClose}
          className="flex h-[48px] flex-1 items-center justify-center rounded-[24px] border border-ink/50 bg-card text-center text-[16px] font-[500] leading-[19.2px] text-ink hover:bg-ink/5"
        >
          See Details
        </Link>
        <button
          {...name("BagBtn")}
          type="button"
          onClick={add}
          disabled={!size}
          className="flex h-[48px] flex-1 items-center justify-center gap-[8px] rounded-[24px] bg-accent px-[16px] text-center text-[16px] font-[500] leading-[19.2px] text-accent-ink disabled:cursor-not-allowed disabled:opacity-50 max-lg:px-[12px]"
        >
          Add to Bag
        </button>
      </div>
    </>
  );
}
