import { AboutMedia } from "@/components/about/AboutMedia";
import { k } from "@/lib/parity";
import aboutPage from "@/data/pages/about.json";
import content from "@/data/content.json";

const GRAIN_SVG = "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cfilter%20id%3D%22g%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.78%22%20numOctaves%3D%224%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E\")";

/** KSHM AboutUsCraftsmanship: looping workshop clip with notched corners + overlapping text card. */
export function AboutCraft() {
  const { craft } = aboutPage;
  const video = { video: craft.video };
  return (
    <section {...k("AboutUsCraftsmanshipDesktop.CraftRootEl|AboutUsCraftsmanshipMobile.CraftMobileRootEl")} aria-label={craft.label} className="w-full p-[30px_20px] lg:p-[40px_30px]">
      <div {...k("AboutUsCraftsmanshipDesktop.CraftImageCardEl|AboutUsCraftsmanshipMobile.CraftMobileImageCardEl")} className="relative aspect-[350/556] w-full overflow-hidden rounded-tl-[20px] bg-black lg:aspect-[1220/650]">
        <AboutMedia media={video} fill sizes="(min-width:1024px) 96vw, 90vw" />
        <div {...k("AboutUsCraftsmanshipDesktop.CraftGrainEl|AboutUsCraftsmanshipMobile.CraftMobileGrainEl")} style={{ backgroundImage: GRAIN_SVG }} className="pointer-events-none absolute inset-0 bg-[length:1024px_1024px] opacity-40 mix-blend-overlay" />
        <span {...k("AboutUsCraftsmanshipDesktop.CraftNotchEl")} className="absolute bottom-0 left-0 hidden size-[64px] bg-surface lg:block" />
        <span {...k("AboutUsCraftsmanshipDesktop.CraftNotchEl|AboutUsCraftsmanshipMobile.CraftMobileNotchEl")} className="absolute right-0 top-0 size-[48px] bg-surface lg:size-[64px]" />
        <span {...k("AboutUsCraftsmanshipDesktop.CraftNotchEl|AboutUsCraftsmanshipMobile.CraftMobileNotchEl")} className="absolute right-[48px] top-[48px] size-[48px] bg-surface lg:right-[64px] lg:top-[64px] lg:size-[64px]" />
      </div>
      <div {...k("AboutUsCraftsmanshipDesktop.CraftTextCardEl|AboutUsCraftsmanshipMobile.CraftMobileTextCardEl")} className="relative z-[2] flex w-full flex-col gap-[24px] overflow-hidden rounded-b-[20px] bg-accent/10 p-[30px_24px_48px] lg:ml-auto lg:mt-[-64px] lg:w-[89.5%] lg:flex-row lg:items-center lg:gap-[40px] lg:rounded-[20px_0px_20px_20px] lg:p-[40px_64px_40px_40px]">
        <span {...k("AboutUsCraftsmanshipDesktop.CraftNotchEl|AboutUsCraftsmanshipMobile.CraftMobileNotchEl")} className="absolute bottom-0 right-0 size-[48px] bg-surface lg:size-[64px]" />
        <h2 {...k("AboutUsCraftsmanshipDesktop.CraftHeadingEl|AboutUsCraftsmanshipMobile.CraftMobileHeadingEl")} className="relative z-[1] m-0 max-w-full text-[24px] font-bold leading-normal text-ink lg:w-[389px] lg:flex-none">
          <span className="font-display text-[36px] font-normal leading-[115%] text-accent lg:text-[52px] lg:leading-[110%]">{craft.heading[0]}</span>
          <br />
          <span className="font-display text-[36px] font-normal leading-[115%] text-accent lg:text-[52px] lg:leading-[110%]">{craft.heading[1]}</span>
        </h2>
        <p {...k("AboutUsCraftsmanshipDesktop.CraftBodyEl|AboutUsCraftsmanshipMobile.CraftMobileBodyEl")} className="relative z-[1] m-0 min-w-0 text-[16px] leading-[1.45] text-ink lg:flex-1 lg:basis-0 lg:text-[18px]">
          {content.about.makers}
          <br />
          <br />
          {craft.bodyFill}
        </p>
      </div>
    </section>
  );
}
