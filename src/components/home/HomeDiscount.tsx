import { DiscountBand } from "@/components/DiscountBand";
import content from "@/data/content.json";

export function HomeDiscount() {
  return <DiscountBand {...content.discount} />;
}
