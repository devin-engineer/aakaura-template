import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./icons";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { Collection, ImageRef } from "@/lib/types";

export type CategoryCard = { collection: string; image: ImageRef };

export type CategoriesContent = {
  label: string;
  headingAccent: string;
  headingRest: string;
  watermark: string;
  motif: ImageRef;
  cards: CategoryCard[];
};

type CardData = { slug: string; href: string; label: string; description: string; image: ImageRef; index: number };

function Card({ card, variant }: { card: CardData; variant: "desktop" | "mobile" }) {
  const d = variant === "desktop";
  return (
    <div {...k("CategoriesSection.CategoryCardPreviewShellEl")} className="relative w-full rounded-[12px]">
      <article
        {...k(d ? "CategoriesSection-desktop.LifestyleCardEl" : "CategoriesSection-mobile.LifestyleCardEl")}
        className={`relative w-full overflow-hidden rounded-[12px] bg-ink/20 ${d ? "aspect-[396/610] self-start" : card.index === 0 ? "aspect-[35/54] self-stretch" : "aspect-[35/30] self-stretch"}`}
      >
        <Image
          {...k(d ? "CategoriesSection-desktop.LifestyleImageEl" : "CategoriesSection-mobile.LifestyleImageEl")}
          src={imageUrl(card.image, 900, 1400)}
          alt={card.label}
          fill
          sizes={d ? "(min-width:1024px) 33vw, 100vw" : "100vw"}
          className={`object-cover object-center ${d ? "" : "scale-[1.05]"}`}
        />
        <div
          {...k(d ? "CategoriesSection-desktop.LifestyleOverlayEl" : "CategoriesSection-mobile.LifestyleOverlayEl")}
          className={`absolute inset-x-0 bottom-0 flex flex-col justify-end bg-[linear-gradient(rgba(0,0,0,0)_0%,rgba(12,12,12,0.9)_25%)] ${d ? "min-h-[222px] gap-[24px] p-[30px_20px]" : "min-h-[41.111%] gap-[16px] p-[30px_20px_20px]"}`}
        >
          <div {...k(d ? "CategoriesSection-desktop.LifestyleTextWrapEl" : "CategoriesSection-mobile.LifestyleTextWrapEl")} className="flex flex-col gap-[10px]">
            <p {...k("CategoriesSection-card-cms.CategoriesCardDescriptionEl")} className="m-0 text-[18px] font-normal leading-[24.3px] text-white/70">
              {card.description}
            </p>
          </div>
          <Link
            {...k("CategoriesSection-card-cms.CategoriesCardCtaEl")}
            href={card.href}
            className={`flex min-h-[48px] w-fit items-center justify-center gap-[8px] rounded-[26px] border border-white px-[14px] py-[8px] text-white [transition:none] hover:bg-white/[.08] ${d ? "text-[18px] font-[450] leading-[18px]" : "text-[14px] font-normal leading-[14px]"}`}
          >
            <span>{card.label}</span>
            <ArrowRight size={16} className="h-[14px] w-[16px]" />
          </Link>
        </div>
      </article>
    </div>
  );
}

/** KSHM home "Categories section": heading + watermark + motif + three lifestyle cards (desktop grid / mobile stack). */
export function CategoryTiles({ content, collections }: { content: CategoriesContent; collections: Collection[] }) {
  const bySlug = new Map(collections.map((c) => [c.slug, c]));
  const cards: CardData[] = content.cards.map((card, index) => {
    const c = bySlug.get(card.collection);
    return {
      slug: card.collection,
      href: `/collections/${card.collection}`,
      label: c?.category ?? c?.name ?? card.collection,
      description: c ? `${c.descriptor}.` : "PLACEHOLDER: collection line.",
      image: card.image,
      index,
    };
  });

  const heading = (tag: "desktop" | "mobile") => {
    const d = tag === "desktop";
    return (
      <h2
        {...k(d ? "CategoriesSection-desktop.CategoriesDesktopHeadingEl" : "CategoriesSection-mobile.CategoriesMobileHeadingEl")}
        className={`m-0 w-full font-normal tracking-[0.02em] text-ink ${d ? "text-[28px] leading-[36px]" : "max-w-[288px] text-[24px] leading-[32.4px]"}`}
      >
        <span {...k(d ? "CategoriesSection-desktop.CategoriesHeadingAccentEl" : "CategoriesSection-mobile.CategoriesHeadingAccentEl")} className="font-display text-accent">
          {content.headingAccent}
        </span>{" "}
        <span {...k(d ? "CategoriesSection-desktop.CategoriesHeadingRestEl" : "CategoriesSection-mobile.CategoriesHeadingRestEl")} className="text-ink">
          {content.headingRest}
        </span>
      </h2>
    );
  };

  return (
    <section
      {...k("CategoriesSection-root.CategoriesSectionRootEl")}
      aria-label="Categories section"
      className="relative w-full overflow-x-hidden bg-[linear-gradient(#f6f6f6_0%,#ffffff_100%)]"
    >
      {/* desktop */}
      <div {...k("CategoriesSection-desktop.CategoriesDesktopInnerEl")} className="relative mx-auto hidden w-full flex-col gap-[37px] p-[40px_30px] lg:flex">
        {heading("desktop")}
        <span {...k("CategoriesSection-desktop.CategoriesWatermarkMarkEl")} aria-hidden="true" className="pointer-events-none absolute left-[30px] top-[53px] z-[4] block">
          <span {...k("CategoriesSection-desktop.CategoriesWatermarkTextEl")} className="block h-[77px] select-none whitespace-nowrap text-[64px] font-semibold leading-[76.8px] text-ink opacity-[0.03]">
            {content.watermark}
          </span>
        </span>
        <div {...k("CategoriesSection-desktop.CategoriesMotifWrapEl")} aria-hidden="true" className="pointer-events-none absolute right-[30px] top-[-13px] z-[4] h-[138px] w-[144px]">
          <Image {...k("CategoriesSection-desktop.CategoriesMotifImgEl")} src={imageUrl(content.motif, 288)} alt="" width={144} height={138} unoptimized className="size-full max-w-none object-contain opacity-[0.038]" />
        </div>
        <div {...k("CategoriesSection-desktop.CategoriesDesktopCardsEl")} className="grid grid-cols-3 gap-[16px]">
          {cards.map((card) => (
            <Card key={card.slug} card={card} variant="desktop" />
          ))}
        </div>
      </div>

      {/* mobile */}
      <div {...k("CategoriesSection-mobile.CategoriesMobileSectionEl")} className="w-full bg-[linear-gradient(#f7f7f7_0%,#ffffff_100%)] lg:hidden">
        <div {...k("CategoriesSection-mobile.CategoriesMobileInnerEl")} className="relative mx-auto flex w-full flex-col gap-[35px] p-[30px_20px]">
          {heading("mobile")}
          <div {...k("CategoriesSection-mobile.CategoriesMotifWrapEl")} aria-hidden="true" className="pointer-events-none absolute right-[20px] top-[-13px] z-[4] h-[120px] w-[125px]">
            <Image {...k("CategoriesSection-mobile.CategoriesMotifImgEl")} src={imageUrl(content.motif, 250)} alt="" width={125} height={120} unoptimized className="size-full max-w-none object-contain opacity-[0.038]" />
          </div>
          <div {...k("CategoriesSection-mobile.CategoriesMobileCardsEl")} className="flex flex-col gap-[12px]">
            {cards.map((card) => (
              <Card key={card.slug} card={card} variant="mobile" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
