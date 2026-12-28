import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import hero from "@/data/home/hero.json";

export function HomeHero() {
  return <HeroCarousel slides={hero.slides as HeroSlide[]} label={hero.label} interval={hero.interval} start={hero.start} />;
}
