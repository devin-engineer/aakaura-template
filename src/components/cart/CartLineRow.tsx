"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useStore, type CartLine } from "../StoreProvider";
import { ChevronDown, MinusIcon, PlusIcon } from "../icons";
import { Price } from "../Price";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { CartVariantInfo } from "@/lib/types";

/** localStorage key the StoreProvider persists the cart under (it re-reads it on a `storage` event). */
const CART_KEY = "aakaura_cart";

/**
 * Swap a line for another size of the same finish, keeping its place and quantity (merging into an
 * existing line of that size). The store has no "replace line" action, so this writes the persisted
 * cart and raises the `storage` event the StoreProvider already syncs from.
 */
function changeLineSize(cart: CartLine[], line: CartLine, size: string) {
  const id = `${line.variantId}::${size}`;
  const merge = cart.some((l) => l.id === id);
  const next = cart.flatMap((l) => {
    if (l.id === line.id) return merge ? [] : [{ ...l, id, variantTitle: `${l.options.Finish} / ${size}`, options: { ...l.options, Size: size } }];
    if (l.id === id) return [{ ...l, quantity: l.quantity + line.quantity }];
    return [l];
  });
  localStorage.setItem(CART_KEY, JSON.stringify(next));
  window.dispatchEvent(new StorageEvent("storage", { key: CART_KEY }));
}

/** KSHM `MiniCart-filled.CartFilledItemRowEl`: thumbnail, title + price, finish chip, size dropdown, quantity stepper. */
export function CartLineRow({ line, info }: { line: CartLine; info: CartVariantInfo | undefined }) {
  const { cart, close, setQuantity } = useStore();
  const [sizeOpen, setSizeOpen] = useState(false);
  const sizeRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!sizeOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!sizeRef.current?.contains(e.target as Node)) setSizeOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [sizeOpen]);

  return (
    <div {...k("MiniCart-filled.CartFilledItemRowEl")} className="flex w-full items-end gap-[16px]">
      <Link
        {...k("MiniCart-filled.CartFilledItemImgEl")}
        href={line.url}
        onClick={close}
        aria-label={line.title}
        className="relative flex size-[84px] flex-[0_0_84px] items-end justify-center overflow-hidden rounded-[8px] bg-ink/[.03]"
      >
        <Image
          {...k("MiniCart-filled.CartFilledItemImgInnerEl")}
          src={imageUrl(line.image, 168, 168)}
          alt=""
          width={84}
          height={84}
          className="relative h-auto max-h-full w-full max-w-none object-cover object-bottom"
        />
      </Link>
      <div {...k("MiniCart-filled.CartFilledItemInfoEl")} className="flex min-w-0 flex-[1_1_0%] flex-col items-start gap-[14px]">
        <div {...k("MiniCart-filled.CartFilledItemTitleColorGroupEl")} className="flex w-full flex-col items-start gap-[8px]">
          <div {...k("MiniCart-filled.CartFilledItemTitleRowEl")} className="flex w-full items-center justify-between gap-[8px]">
            <Link
              {...k("MiniCart-filled.CartFilledItemNameEl")}
              href={line.url}
              onClick={close}
              className="min-w-0 flex-[1_1_0%] truncate text-[14px] font-medium leading-[16.8px] text-ink hover:opacity-85"
            >
              {line.title}
            </Link>
            <span {...k("MiniCart-filled.CartFilledItemPriceEl")} className="flex-none text-[14px] font-medium leading-[16.8px] text-ink">
              <Price value={line.price} />
            </span>
          </div>
          <div {...k("MiniCart-filled.CartFilledColorRowEl")} className="flex items-center gap-[6px]">
            <span className="relative size-[14px] flex-none overflow-hidden rounded-[3px] border border-line" style={{ background: info?.swatch }} aria-hidden="true" />
            <span {...k("MiniCart-filled.CartFilledColorLabelEl")} className="text-[12px] leading-[16.2px] text-muted">
              {line.options.Finish}
            </span>
          </div>
        </div>
        <div {...k("MiniCart-filled.CartFilledControlsRowEl")} className="flex w-full items-center justify-between gap-[8px]">
          <div
            ref={sizeRef}
            className="relative flex-none"
            onKeyDown={(e) => {
              if (e.key !== "Escape" || !sizeOpen) return;
              e.stopPropagation(); // close the dropdown, not the drawer
              setSizeOpen(false);
              pillRef.current?.focus();
            }}
          >
            <button
              {...k("MiniCart-filled.CartFilledSizePillEl")}
              ref={pillRef}
              type="button"
              aria-label="Change size"
              aria-haspopup="listbox"
              aria-expanded={sizeOpen}
              aria-controls={listId}
              onClick={() => setSizeOpen((o) => !o)}
              className="flex h-[28px] min-w-[82px] flex-none items-center justify-center rounded-[14px] border border-line bg-card p-[10px_8px_10px_12px] hover:border-ink/20"
            >
              <span {...k("MiniCart-filled.CartFilledSizePillInnerEl")} className="flex h-[16px] items-center gap-[8px]">
                <span {...k("MiniCart-filled.CartFilledSizePrefixEl")} className="flex-none text-[12px] leading-[16.2px] text-ink">
                  Size:
                </span>
                <span {...k("MiniCart-filled.CartFilledSizeValueGroupEl")} className="flex h-[14px] flex-none items-center gap-[4px]">
                  <span {...k("MiniCart-filled.CartFilledSizeValueEl")} className="flex-none text-[12px] font-medium leading-[14.4px] text-ink">
                    {line.options.Size}
                  </span>
                  <span {...k("MiniCart-filled.CartFilledSelectArrowEl")} className="pointer-events-none flex size-[12px] flex-none items-center justify-center">
                    <ChevronDown size={12} strokeWidth={2} className={sizeOpen ? "rotate-180" : undefined} />
                  </span>
                </span>
              </span>
            </button>
            {sizeOpen && (
              <ul id={listId} role="listbox" aria-label="Size" className="absolute left-0 top-[calc(100%+4px)] z-10 flex min-w-full flex-col rounded-[12px] border border-line bg-card p-[4px] shadow-drawer">
                {(info?.sizes ?? []).map((s) => {
                  const selected = s.label === line.options.Size;
                  return (
                    <li key={s.label} role="presentation">
                      <button
                        type="button"
                        role="option"
                        aria-selected={selected}
                        disabled={!s.available}
                        onClick={() => {
                          if (!selected) changeLineSize(cart, line, s.label);
                          setSizeOpen(false);
                        }}
                        className={`flex w-full items-center whitespace-nowrap rounded-[8px] p-[6px_10px] text-left text-[12px] leading-[16.2px] hover:bg-ink/[.06] disabled:text-ink/30 disabled:line-through disabled:hover:bg-transparent ${selected ? "bg-ink/[.06] font-medium" : ""}`}
                      >
                        {s.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          <div {...k("MiniCart-filled.CartFilledQtyPillEl")} className="flex h-[28px] items-center justify-center gap-[8px] rounded-[14px] border border-line bg-card p-[6px_8px]">
            <button
              {...k("MiniCart-filled.CartFilledQtyBtnEl")}
              type="button"
              aria-label={line.quantity > 1 ? `Decrease quantity of ${line.title}` : `Remove ${line.title} from bag`}
              onClick={() => setQuantity(line.id, line.quantity - 1)}
              className="flex size-[14px] items-center justify-center text-ink"
            >
              <MinusIcon size={10} strokeWidth={2.4} />
            </button>
            <span {...k("MiniCart-filled.CartFilledQtyValueEl")} aria-live="polite" className="min-w-[16px] text-center text-[12px] font-medium leading-[14.4px] text-ink">
              {line.quantity}
            </span>
            <button
              {...k("MiniCart-filled.CartFilledQtyBtnEl")}
              type="button"
              aria-label={`Increase quantity of ${line.title}`}
              onClick={() => setQuantity(line.id, line.quantity + 1)}
              className="flex size-[14px] items-center justify-center text-ink"
            >
              <PlusIcon size={10} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
