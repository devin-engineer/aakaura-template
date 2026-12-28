import { StoryDiary } from "./pdp/StoryDiary";
import { StoryMeter } from "./pdp/StoryMeter";
import { StoryNatural } from "./pdp/StoryNatural";
import { StoryMobility } from "./pdp/StoryMobility";
import { StoryFeels } from "./pdp/StoryFeels";
import { StoryQuestions } from "./pdp/StoryQuestions";
import { StoryStyle } from "./pdp/StoryStyle";
import { StoryReviews } from "./pdp/StoryReviews";
import { StoryRecommended } from "./pdp/StoryRecommended";
import type { ListingItem, Product, Review } from "@/lib/types";

/** Everything below the PDP buy box, in KSHM's section order. */
export function PdpStory({ product, collectionName, related, reviews }: { product: Product; collectionName: string; related: ListingItem[]; reviews: Review[] }) {
  return (
    <>
      <div>
        <StoryDiary />
        <StoryMeter />
        <StoryNatural />
        <StoryMobility />
        <StoryFeels />
        <StoryQuestions faqs={product.faqs} />
        <StoryStyle />
        <StoryReviews rating={product.rating} reviews={reviews} />
      </div>
      <StoryRecommended collectionName={collectionName} items={related} />
    </>
  );
}
