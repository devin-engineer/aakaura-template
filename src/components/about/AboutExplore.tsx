import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import { brand } from "@/theme/tokens";
import type { Collection } from "@/lib/types";
import aboutPage from "@/data/pages/about.json";

const NOISE_SVG = "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cfilter%20id%3D%22g%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.78%22%20numOctaves%3D%224%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E\")";

/** KSHM AboutUsExplore: heading + horizontal snap track of collection cards. */
export function AboutExplore({ collections }: { collections: Collection[] }) {
  const { explore } = aboutPage;
  const bySlug = new Map(collections.map((c) => [c.slug, c]));
  return (
    <section {...k("AboutUsExploreDesktop.ExploreRootEl|AboutUsExploreMobile.ExploreMobileRootEl")} aria-label={explore.heading} className="flex w-full flex-col p-[40px_0] lg:gap-[24px]">
      <h2 {...k("AboutUsExploreDesktop.ExploreHeadingEl|AboutUsExploreMobile.ExploreMobileHeadingEl")} className="m-0 mb-[24px] px-[20px] text-[24px] font-bold leading-[1.2] text-ink lg:mb-0 lg:px-[30px]">
        <span className="text-[32px] font-normal lg:text-[40px] lg:font-[450]">{explore.heading}</span>{" "}
        <span className="text-[32px] font-[450] lg:text-[40px]">{brand.name}</span>
      </h2>
      <div {...k("AboutUsExploreShared.ExploreTrackEl")} className="no-scrollbar flex w-full min-w-0 snap-x snap-mandatory gap-[16px] self-stretch overflow-x-auto scroll-pl-[20px] px-[20px] pb-[4px] scroll-smooth lg:scroll-pl-[30px] lg:px-[30px]">
        {explore.cards.map((card) => {
          const c = bySlug.get(card.collection);
          if (!c) return null;
          const words = c.name.split(" ");
          const tail = words.length > 1 ? words.pop() : undefined;
          const head = words.join(" ");
          return (
            <Link
              key={card.collection}
              {...k("AboutUsExploreShared.ExploreCardEl|AboutUsExploreMobile.ExploreMobileCardEl")}
              href={`/collections/${c.slug}`}
              aria-label={c.name}
              className="group relative isolate block aspect-[293/427] w-[293px] max-w-[80vw] flex-none snap-start overflow-hidden rounded-[12px] border border-hairline bg-black text-white lg:w-[22.890625vw] lg:max-w-none"
            >
              <Image src={imageUrl(card.image, 660, 960)} alt="" fill sizes="(min-width:1024px) 23vw, 80vw" className="max-w-none object-cover opacity-[0.65] lg:transition-transform lg:duration-500 lg:ease-[ease] lg:group-hover:scale-[1.04]" />
              <span {...k("AboutUsExploreShared.ExploreNoiseEl")} aria-hidden="true" style={{ backgroundImage: NOISE_SVG }} className="pointer-events-none absolute inset-0 z-[1] bg-[length:1024px_1024px] opacity-[0.16]" />
              <div {...k("AboutUsExploreShared.ExploreCardTextEl")} className="absolute inset-x-[19px] top-[15px] z-[2] flex flex-col gap-[6px]">
                <span {...k("AboutUsExploreShared.ExploreSubtitleEl")} className="text-[16px] font-normal leading-[1.35] text-white/70 lg:text-[14px] lg:font-[450]">{card.subtitle}</span>
                <span {...k("AboutUsExploreShared.ExploreTitleEl")} className="font-display text-[28px] font-[450] leading-[1.2] text-white lg:text-[32px] lg:font-normal lg:leading-[1.1]">
                  {tail ? (
                    <>
                      {head} <span className="font-sans text-[28px] font-normal leading-[1.2] lg:text-[32px] lg:leading-[1.1]">{tail}</span>
                    </>
                  ) : (
                    c.name
                  )}
                </span>
              </div>
              <span {...k("AboutUsExploreShared.ExploreArrowEl")} className="absolute bottom-[19px] right-[19px] z-[2] inline-flex size-[40px] flex-none items-center justify-center rounded-[22px] bg-card">
                <ArrowRight size={16} className="text-ink" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
