import type { Metadata } from "next";
import { AboutCraft } from "@/components/about/AboutCraft";
import { AboutExplore } from "@/components/about/AboutExplore";
import { AboutFabric } from "@/components/about/AboutFabric";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutOrigin } from "@/components/about/AboutOrigin";
import { AboutPeople } from "@/components/about/AboutPeople";
import { Marquee } from "@/components/Marquee";
import { getCollections } from "@/lib/catalog";
import { k } from "@/lib/parity";
import { brand } from "@/theme/tokens";
import content from "@/data/content.json";
import aboutPage from "@/data/pages/about.json";

export const metadata: Metadata = { title: "About Us", description: `${brand.name}: ${brand.tagline}. ${brand.eyebrow}.`, alternates: { canonical: "/about-us" } };

/** KSHM /about-us section order: hero + intro card → origin timeline → craftsmanship → fabric philosophy → explore → trust marquee → People of. */
export default async function AboutPage() {
  const collections = await getCollections();
  return (
    <div {...k("AboutUsPage.AboutUsMainEl")} aria-label={aboutPage.label} className="w-full overflow-x-clip bg-surface text-ink">
      <div>
        <AboutHero />
      </div>
      <div>
        <AboutOrigin />
      </div>
      <div>
        <AboutCraft />
      </div>
      <div>
        <AboutFabric />
      </div>
      <div className="mb-[20px]">
        <AboutExplore collections={collections} />
      </div>
      <Marquee items={content.trust} />
      <div className="mt-[20px]">
        <AboutPeople />
      </div>
    </div>
  );
}
