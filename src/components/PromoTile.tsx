import Image from "next/image";
import Link from "next/link";
import { k } from "@/lib/parity";
import { imageUrl } from "@/lib/format";
import type { ImageRef } from "@/lib/types";

/** In-grid promo tiles (KSHM `promoCards`): an editorial image tile, a discount tile and a text campaign tile. */
export type Promo =
  | { type: "editorial"; after: number; image: ImageRef; styledImage: ImageRef; cta: string; href: string }
  | {
      type: "discount";
      after: number;
      badge: string;
      line1: string;
      line2: string;
      sub: string;
      couponPrefix: string;
      couponCode: string;
      graphic: ImageRef;
    }
  | { type: "campaign"; after: number; line1: string; title: string; subtitle: string; cta: string; href: string };

const NOISE =
  "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.15) 0%, rgba(0,0,0,0) 45%), repeating-linear-gradient(0deg, rgba(0,0,0,0.04) 0px, rgba(0,0,0,0.04) 1px, rgba(0,0,0,0) 1px, rgba(0,0,0,0) 3px)";

function PromoNoise() {
  return (
    <div
      {...k("ShopAllPromoCards.ShopAllPromoCardNoiseEl")}
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[140.5px] left-[-31.5px] right-[-195.5px] top-0 z-[1] -rotate-90 opacity-[.16] max-lg:inset-0 max-lg:rotate-0 max-lg:transform-none max-lg:opacity-[.12]"
      style={{ backgroundImage: NOISE }}
    />
  );
}

/** One grid cell of the listing (aspect 396/638 desktop, 170/320 mobile), placed by `after` in CollectionGrid. */
export function PromoTile({ promo, view }: { promo: Promo; view: "product" | "styled" }) {
  if (promo.type === "editorial") {
    return (
      <div
        {...k("ShopAllPromoCards.ShopAllPromoEditorialEl")}
        className="relative flex aspect-[170/320] flex-none flex-col justify-end overflow-hidden rounded-[12px] bg-accent lg:aspect-[396/638]"
      >
        <div
          {...k("ShopAllPromoCards.ShopAllPromoEditorialImageEl")}
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${imageUrl(view === "styled" ? promo.styledImage : promo.image, 800, 1300)})` }}
        />
        <PromoNoise />
        <div {...k("ShopAllPromoCards.ShopAllPromoEditorialTextEl")} className="relative z-[2] flex w-full flex-col items-start gap-[30px] self-center p-[0_16px_20px] lg:p-[0_30px_30px]">
          <Link
            {...k("ShopAllPromoCards.ShopAllPromoEditorialCtaEl")}
            href={promo.href}
            className="inline-flex min-h-[40px] w-full items-center justify-center rounded-[26px_0] bg-card px-[20px] py-[10px] text-[14px] font-medium leading-[16.8px] text-ink lg:flex lg:min-h-[56px] lg:w-auto lg:min-w-[149px] lg:px-[30px] lg:text-[18px] lg:leading-[18px]"
          >
            <span>{promo.cta}</span>
          </Link>
        </div>
      </div>
    );
  }

  if (promo.type === "discount") {
    return (
      <div
        {...k("ShopAllPromoCards.ShopAllPromoDiscountEl")}
        className="relative flex aspect-[170/320] flex-none flex-col items-center justify-between overflow-hidden rounded-[12px] bg-accent p-[20px_14px] lg:aspect-[396/638] lg:p-[20px_30px]"
      >
        <div
          {...k("ShopAllPromoCards.ShopAllPromoDiscountCenterGraphicEl")}
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 z-0 flex aspect-square w-[144.5px] -translate-x-1/2 -translate-y-1/2 items-center justify-center opacity-10 lg:w-[283px]"
        >
          <Image src={imageUrl(promo.graphic, 283, 283)} alt="" width={283} height={283} unoptimized className="size-full object-contain opacity-90" />
        </div>
        <PromoNoise />
        <div
          {...k("ShopAllPromoCards.ShopAllPromoDiscountBadgeEl")}
          className="absolute left-[calc(50%-68px)] top-[24px] z-[2] flex h-[32px] w-[138px] flex-none items-center justify-center gap-[10px] whitespace-nowrap rounded-[16px_0] bg-accent-ink/20 p-[10px_16px] text-center text-[12px] font-medium leading-[14.4px] text-accent-ink lg:left-[calc(50%-69px)] lg:text-[11px] lg:leading-[13.2px]"
        >
          {promo.badge}
        </div>
        <div {...k("ShopAllPromoCards.ShopAllPromoDiscountStackEl")} className="relative z-[2] flex w-full flex-auto flex-col items-center justify-center gap-0">
          <span {...k("ShopAllPromoCards.ShopAllPromoDiscountBigEl")} className="text-center text-[48px] font-medium leading-[57.6px] text-accent-ink lg:text-[96px] lg:leading-[115.2px]">
            {promo.line1}
          </span>
          <span {...k("ShopAllPromoCards.ShopAllPromoDiscountLine2El")} className="w-full text-center text-[48px] font-normal leading-[57.6px] text-accent-ink lg:text-[96px] lg:leading-[115.2px]">
            {promo.line2}
          </span>
          <span
            {...k("ShopAllPromoCards.ShopAllPromoDiscountSubEl")}
            className="mt-[12px] w-full text-center text-[16px] font-medium uppercase leading-[19.2px] text-accent-ink lg:mt-[16px] lg:w-auto lg:text-[20px] lg:leading-[24px] lg:tracking-[2px]"
          >
            {promo.sub}
          </span>
        </div>
        <div {...k("ShopAllPromoCards.ShopAllPromoDiscountCouponEl")} className="relative z-[2] flex w-full flex-none flex-col items-center gap-[4px] lg:w-auto lg:flex-row lg:self-center">
          <span className="text-center text-[12px] leading-[16.2px] text-accent-ink lg:whitespace-nowrap lg:text-left lg:text-[14px] lg:uppercase lg:leading-[18.9px] lg:tracking-[1.12px]">
            {promo.couponPrefix}
          </span>
          <span
            {...k("ShopAllPromoCards.ShopAllPromoDiscountCodeEl")}
            className="text-center text-[12px] font-medium leading-[14.4px] text-accent-ink lg:whitespace-nowrap lg:text-left lg:text-[14px] lg:uppercase lg:leading-[16.8px] lg:tracking-[1.12px]"
          >
            {promo.couponCode}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      {...k("ShopAllPromoCards.ShopAllPromoCampaignEl")}
      className="relative flex aspect-[170/320] flex-none flex-col justify-end overflow-hidden rounded-[12px] bg-accent p-[20px] lg:aspect-[396/638] lg:p-[0_30px_55px]"
    >
      <PromoNoise />
      <p {...k("ShopAllPromoCards.ShopAllPromoCampaignHindiEl")} className="relative z-[2] m-0 text-[32px] font-medium leading-[32px] text-accent-ink lg:h-[43px] lg:text-[48px] lg:leading-[43px]">
        {promo.line1}
      </p>
      <p {...k("ShopAllPromoCards.ShopAllPromoCampaignTitleEl")} className="relative z-[2] m-0 text-[25px] font-[475] leading-[30px] text-accent-ink lg:text-[48px] lg:leading-[57.6px]">
        {promo.title}
      </p>
      <p {...k("ShopAllPromoCards.ShopAllPromoCampaignSubEl")} className="relative z-[2] m-0 mt-[16px] text-[14px] font-medium leading-[16.8px] text-accent-ink lg:text-[18px] lg:leading-[21.6px]">
        {promo.subtitle}
      </p>
      <Link
        {...k("ShopAllPromoCards.ShopAllPromoCampaignCtaEl")}
        href={promo.href}
        className="relative z-[2] mt-[24px] flex min-h-[40px] items-center justify-center rounded-[20px_0] bg-card p-[10px_20px] text-[14px] font-medium leading-[16.8px] text-ink lg:mt-[30px] lg:min-h-[56px] lg:min-w-[149px] lg:max-w-max lg:rounded-[26px_0] lg:p-[10px_30px] lg:text-[18px] lg:leading-[18px]"
      >
        <span>{promo.cta}</span>
      </Link>
    </div>
  );
}
