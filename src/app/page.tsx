import { HomeHero } from "@/components/home/HomeHero";
import { HomeRail } from "@/components/home/HomeRail";
import { HomeCategories } from "@/components/home/HomeCategories";
import { HomePeople } from "@/components/home/HomePeople";
import { HomeRooted } from "@/components/home/HomeRooted";
import { HomeChakras } from "@/components/home/HomeChakras";
import { HomeMarquee } from "@/components/home/HomeMarquee";
import { HomeMovement } from "@/components/home/HomeMovement";
import { HomeDiscount } from "@/components/home/HomeDiscount";
import { k } from "@/lib/parity";

/**
 * Home (KSHM `/`). The page slides 100px up under the ticker and the floating header, so the hero
 * starts at the top of the viewport. Each section loads its own content; the order is KSHM's.
 */
export default function HomePage() {
  return (
    <div {...k("page.HomePageMainEl")} className="relative z-0 -mt-[100px] min-h-screen">
      <HomeHero />
      <HomeRail rail="fresh" />
      <HomeCategories />
      <HomeRail rail="loved" />
      <HomePeople />
      <HomeRooted />
      <HomeChakras />
      <HomeMarquee />
      <HomeMovement />
      <HomeDiscount />
    </div>
  );
}
