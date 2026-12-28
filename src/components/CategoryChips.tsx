import Image from "next/image";
import Link from "next/link";
import { k } from "@/lib/parity";
import { imageUrl } from "@/lib/format";
import type { Collection, ImageRef } from "@/lib/types";

type Props = {
  collections: Pick<Collection, "slug" | "name" | "category" | "thumb">[];
  active?: string;
  /** Optional per-card images (the listing page passes its own art; other pages fall back to the collection thumb). */
  images?: ImageRef[];
};

/**
 * KSHM "Shop by category" cards: 180×212 white cards with a 164×164 rounded image well and a
 * single-line 14px title. Centred row on desktop, horizontal snap-scroll strip on mobile; the row
 * overlaps the hero band by 60px.
 */
export function CategoryChips({ collections, active, images }: Props) {
  return (
    <div
      {...k("ShopAllTopDesktop.CardsRowDesktopEl|ShopAllTopMobile.CardsScrollMobileEl")}
      aria-label="Shop by category"
      className="no-scrollbar relative z-[2] -mt-[60px] flex w-full flex-none items-stretch justify-start gap-[20px] overflow-x-auto overflow-y-hidden px-[20px] lg:items-center lg:justify-center lg:gap-[40px] lg:overflow-visible lg:px-[30px]"
    >
      {collections.map((c, i) => (
        <Link
          key={c.slug}
          {...k("ShopAllCategoryCard.CardLinkEl")}
          href={`/collections/${c.slug}`}
          aria-label={c.name}
          aria-current={active === c.slug ? "page" : undefined}
          className="relative flex h-[212px] min-h-[212px] w-[180px] min-w-[180px] flex-none snap-start flex-col items-center overflow-hidden rounded-[20px] border border-line bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow,transform] duration-150 hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)]"
        >
          <div {...k("ShopAllCategoryCard.CardImageBlockEl")} className="flex w-full flex-none items-center justify-center gap-[10px] self-stretch p-[8px_8px_0px]">
            <div {...k("ShopAllCategoryCard.CardImageWellEl")} className="relative isolate block size-[164px] flex-none overflow-hidden rounded-[12px] bg-ink/[.03]">
              <div {...k("ShopAllCategoryCard.CardPhotoFrameEl")} className="absolute inset-0 z-[1]">
                <Image src={imageUrl(images?.[i] ?? c.thumb, 328, 328)} alt="" fill sizes="164px" className="object-cover object-center" />
              </div>
            </div>
          </div>
          <div {...k("ShopAllCategoryCard.CardTextBlockEl")} className="flex h-[40px] min-h-[40px] w-full flex-none items-center justify-center gap-[10px] self-stretch p-[10px]">
            <span {...k("ShopAllCategoryCard.CardTitleOneLineEl")} className="block w-full max-w-full truncate text-center text-[14px] leading-[1.35] text-ink">
              {c.name}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
