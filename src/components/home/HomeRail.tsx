import { RailSection, type RailContent } from "@/components/home/RailCarousel";
import { getRail } from "@/lib/catalog";
import rails from "@/data/home/rails.json";

const content = rails as Record<"fresh" | "loved", RailContent>;

export async function HomeRail({ rail }: { rail: keyof typeof rails }) {
  return <RailSection content={content[rail]} items={await getRail(rail)} />;
}
