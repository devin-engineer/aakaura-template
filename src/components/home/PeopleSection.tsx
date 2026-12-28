import Image from "next/image";
import Link from "next/link";
import { VideoCard } from "@/components/VideoCard";
import { Price } from "@/components/Price";
import { StarIcon } from "@/components/icons";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import { brand } from "@/theme/tokens";
import type { ImageRef, ListingItem } from "@/lib/types";

export type PeopleContent = {
  headingBefore: string;
  video: { poster: ImageRef; src: string };
};

/** KSHM's corner bracket: a rounded right-angle arc in the accent colour. */
function Bracket({ corner, size }: { corner: "top" | "bottom"; size: number }) {
  return (
    <svg
      {...k("PeopleKshmBrackets.BracketSvgEl")}
      aria-hidden="true"
      viewBox="0 0 23 23"
      fill="none"
      className={`pointer-events-none absolute text-accent ${corner === "top" ? "-right-[8px] -top-[8px] lg:-right-[12px] lg:-top-[12px]" : "-bottom-[8px] -left-[8px] lg:-bottom-[12px] lg:-left-[12px]"}`}
      style={{ width: size, height: size }}
    >
      <path
        d={corner === "top" ? "M22 22V17C22 8.16 14.84 1 6 1H1" : "M1 1V6C1 14.84 8.16 22 17 22H22"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** The pinned product card over the people video (KSHM PeopleKshmProductCard). */
function PeopleProductCard({ item, mobile }: { item: ListingItem; mobile?: boolean }) {
  return (
    <Link
      {...k(mobile ? "PeopleKshmMobile.ProductCardEl" : "PeopleKshmDesktop.ProductCardEl")}
      href={item.href}
      className={`absolute left-1/2 flex -translate-x-1/2 flex-col items-start gap-[10px] rounded-[8px] border border-hairline bg-card p-[8px] text-ink no-underline shadow-[0_0_24px_rgba(0,0,0,0.08)] [transition:box-shadow_0.2s,transform_0.2s] hover:shadow-[0_4px_28px_rgba(0,0,0,0.12)] ${
        mobile ? "bottom-[-112px] w-[min(280px,calc(100vw-48px))]" : "bottom-[36px] w-[280px] max-w-[min(280px,92%)]"
      }`}
    >
      <div {...k("PeopleKshmProductCard.ProductCardInnerEl")} className="flex w-full flex-1 flex-row items-start gap-[8px]">
        <div {...k("PeopleKshmProductCard.ProductImageHolderEl")} className="relative size-[70px] min-w-[70px] shrink-0 overflow-hidden rounded-[4px]">
          <Image {...k("PeopleKshmProductCard.ProductImageEl")} src={imageUrl(item.primaryImage, 140, 140)} alt={item.title} fill sizes="70px" className="object-cover object-center" />
        </div>
        <div {...k("PeopleKshmProductCard.ProductInfoEl")} className="flex min-w-0 flex-1 flex-col items-start gap-[10px] p-[4px]">
          <div {...k("PeopleKshmProductCard.ProductDetailsEl")} className="flex w-full flex-col items-start gap-[8px]">
            {item.rating && (
              <div
                {...k("PeopleKshmProductCard.RatingRowEl")}
                role="img"
                aria-label={`Rated ${item.rating.average.toFixed(1)} with ${item.rating.count} reviews`}
                className="flex min-h-[14px] flex-row items-center gap-[4px]"
              >
                <div {...k("PeopleKshmProductCard.StarRatingEl")} className="inline-flex shrink-0 flex-row items-center gap-[4px]">
                  <span {...k("PeopleKshmProductCard.RatingStarWrapEl")} className="inline-flex shrink-0 items-center justify-center leading-[0]">
                    <StarIcon size={12} className="text-accent" />
                  </span>
                  <span {...k("PeopleKshmProductCard.RatingTextEl")} className="shrink-0 text-[10px] font-medium text-ink lg:text-[12px]">
                    {item.rating.average.toFixed(1)}
                  </span>
                </div>
                <div {...k("PeopleKshmProductCard.RatingDividerEl")} className="h-[14px] w-px shrink-0 bg-ink/20" aria-hidden="true" />
                <span {...k("PeopleKshmProductCard.RatingCountEl")} className="shrink-0 text-[10px] font-[450] text-ink/60 lg:text-[12px]">
                  {item.rating.count}
                </span>
              </div>
            )}
            <div {...k("PeopleKshmProductCard.ProductNamePriceEl")} className="flex w-full flex-col items-start gap-[6px]">
              <span {...k("PeopleKshmProductCard.ProductNameEl")} className="w-full overflow-hidden text-ellipsis whitespace-nowrap text-[15px] font-medium leading-[20.25px] text-ink lg:text-[16px] lg:leading-[21.6px]">
                {item.title}
              </span>
              <span {...k("PeopleKshmProductCard.ProductPriceEl")} className="w-full text-[16px] leading-[21.6px] text-ink lg:text-[18px] lg:leading-[24.3px]">
                <Price value={item.price} todo={item.priceTodo} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

/**
 * KSHM "People of" section: heading, quote and author on one side; a portrait clip with a pinned
 * product card and corner brackets on the other. Quote text stays a labelled placeholder.
 */
export function PeopleSection({ content, quote, name, role, item }: { content: PeopleContent; quote: string; name: string; role: string; item: ListingItem | null }) {
  const heading = (
    <>
      {content.headingBefore}
      <span {...k("PeopleKshmDesktop.HeadingAccentEl|PeopleKshmMobile.HeadingAccentEl")} className="font-display font-normal text-accent lg:font-sans lg:font-[425]">
        {brand.name}
      </span>
    </>
  );
  const label = `${name} - ${role}`;

  return (
    <section {...k("PeopleKshmSection-root.RootEl")} aria-label={`People of ${brand.name}`} className="relative w-full overflow-hidden bg-transparent lg:bg-accent/10">
      {/* desktop */}
      <div {...k("PeopleKshmDesktop.MotifWrapEl")} aria-hidden="true" className="pointer-events-none absolute left-[37%] top-[-12px] z-[4] hidden h-[138px] w-[144px] lg:block" />
      <div {...k("PeopleKshmDesktop.SectionInnerEl")} className="relative z-[1] mx-auto hidden w-full max-w-[1280px] flex-row items-center justify-center gap-[40px] p-[40px_164px] lg:flex">
        <div {...k("PeopleKshmDesktop.LeftContentEl")} className="flex min-h-[670px] max-w-[min(621px,52%)] flex-[0_1_621px] flex-col items-start justify-between">
          <h2 {...k("PeopleKshmDesktop.HeadingEl")} className="m-0 w-full whitespace-pre-line text-[40px] font-[425] leading-[48px] text-ink">
            {heading}
          </h2>
          <div {...k("PeopleKshmDesktop.BottomContentEl")} className="flex w-full flex-col items-start gap-[24px]">
            <p {...k("PeopleKshmDesktop.QuoteEl")} className="m-0 w-full text-[28px] font-normal leading-[37.8px] text-ink">
              &ldquo;{quote}&rdquo;
            </p>
            <div {...k("PeopleKshmDesktop.AuthorBlockEl")} className="flex flex-col items-start gap-[4px]">
              <span {...k("PeopleKshmDesktop.AuthorNameEl")} className="font-display text-[18px] font-normal leading-[21.6px] text-ink">
                {name}
              </span>
              <span {...k("PeopleKshmDesktop.AuthorRoleEl")} className="text-[16px] font-normal leading-[21.6px] text-ink/60">
                {role}
              </span>
            </div>
          </div>
        </div>
        <div {...k("PeopleKshmDesktop.RightAreaEl")} className="relative h-[670px] w-[535px] shrink-0 rounded-[12px]">
          <div {...k("PeopleKshmHeroVideo.HeroVideoHostEl")} role="img" aria-label={label} className="size-full min-h-0 overflow-hidden rounded-[inherit]">
            <VideoCard poster={content.video.poster} src={content.video.src} sizes="(min-width:1024px) 535px, 350px" />
          </div>
          {item && <PeopleProductCard item={item} />}
          <Bracket corner="bottom" size={28} />
          <Bracket corner="top" size={28} />
        </div>
      </div>

      {/* mobile */}
      <div {...k("PeopleKshmMobile.MobileRootEl")} aria-label={`People of ${brand.name} (mobile)`} className="flex w-full justify-center lg:hidden">
        <section {...k("PeopleKshmMobile.SectionWrapperEl")} className="relative w-full overflow-hidden pb-[73px]">
          <div {...k("PeopleKshmMobile.SectionInnerEl")} className="relative mx-auto flex w-full max-w-[1280px] flex-col items-center gap-[20px] bg-accent/10 p-[40px_12px_68px]">
            <div {...k("PeopleKshmMobile.MotifWrapEl")} aria-hidden="true" className="pointer-events-none absolute right-[20px] top-[-8px] z-[4] aspect-[125/120] w-[125px]" />
            <div {...k("PeopleKshmMobile.LeftContentEl")} className="flex w-full flex-col items-center justify-start gap-[20px]">
              <h2 {...k("PeopleKshmMobile.HeadingEl")} className="m-0 w-full text-center text-[28px] font-[425] leading-[33.6px] text-ink">
                {heading}
              </h2>
              <div {...k("PeopleKshmMobile.BottomContentEl")} className="flex w-full max-w-[310px] flex-col items-center gap-[20px]">
                <p {...k("PeopleKshmMobile.QuoteEl")} className="m-0 w-full text-center text-[20px] font-normal leading-[27px] text-ink">
                  &ldquo;{quote}&rdquo;
                </p>
                <div {...k("PeopleKshmMobile.AuthorBlockEl")} className="flex flex-col items-center gap-[1px]">
                  <span {...k("PeopleKshmMobile.AuthorNameEl")} className="text-center font-display text-[16px] font-normal leading-[19.2px] text-ink">
                    {name}
                  </span>
                  <span {...k("PeopleKshmMobile.AuthorRoleEl")} className="text-center text-[14px] font-normal leading-[18.9px] text-ink/60">
                    {role}
                  </span>
                </div>
              </div>
            </div>
            <div {...k("PeopleKshmMobile.RightAreaEl")} className="relative aspect-[350/438] w-full max-w-[350px] self-center rounded-[12px]">
              <div {...k("PeopleKshmHeroVideo.HeroVideoHostEl")} role="img" aria-label={label} className="size-full min-h-0 overflow-hidden rounded-[inherit]">
                <VideoCard poster={content.video.poster} src={content.video.src} sizes="350px" />
              </div>
              {item && <PeopleProductCard item={item} mobile />}
              <Bracket corner="bottom" size={21} />
              <Bracket corner="top" size={21} />
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
