import { Marquee } from "@/components/Marquee";
import content from "@/data/content.json";

export function HomeMarquee() {
  return <Marquee items={content.trust} />;
}
