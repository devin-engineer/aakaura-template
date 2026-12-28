import { StarIcon } from "./icons";
import { k } from "@/lib/parity";
import type { Rating as RatingT } from "@/lib/types";

/**
 * Rating. Renders nothing when `rating` is null (no invented ratings).
 * `variant="card"` is KSHM's rating pill: it sits bottom-left inside a positioned image frame.
 * `variant="pdp"` shows "Be the first to review" instead of hiding.
 */
export function Rating({ rating, variant = "card", onClick }: { rating: RatingT; variant?: "card" | "pdp"; onClick?: () => void }) {
  if (!rating) {
    if (variant !== "pdp") return null;
    return (
      <button type="button" onClick={onClick} className="text-[13px] text-muted underline-offset-4 hover:underline">
        Be the first to review
      </button>
    );
  }
  const label = `Rated ${rating.average.toFixed(1)} with ${rating.count} reviews`;
  if (variant === "pdp") {
    return (
      <button type="button" onClick={onClick} aria-label={label} className="inline-flex items-center gap-2 text-[13px]">
        <StarIcon size={14} className="text-accent" />
        <span className="font-medium">{rating.average.toFixed(1)}</span>
        <span className="text-muted underline underline-offset-4">({rating.count} reviews)</span>
      </button>
    );
  }
  return (
    <div
      {...k("ProductRatingPill.FdReviewPillEl")}
      role="img"
      aria-label={label}
      className="absolute bottom-[8px] left-[8px] z-[2] flex items-center gap-[8px] rounded-[4px] bg-card/80 p-[4px_10px_4px_8px] lg:p-[6px_10px_6px_8px]"
    >
      <div {...k("ProductRatingPill.FdReviewRowEl")} className="flex items-center justify-center gap-[4px] lg:gap-[6px]">
        <span {...k("ProductRatingPill.FdStarIconWrapEl")} className="flex flex-none items-center justify-center leading-[0]">
          <StarIcon size={12} className="text-accent" />
        </span>
        <span {...k("ProductRatingPill.FdRatingEl")} className="flex flex-none items-center text-[10px] font-medium leading-[13px] text-ink lg:text-[12px] lg:leading-[15px]">
          {rating.average.toFixed(1)}
        </span>
        <span {...k("ProductRatingPill.FdDividerEl")} className="h-[10px] w-px flex-none bg-ink/20 lg:h-[16px]" aria-hidden="true" />
        <span {...k("ProductRatingPill.FdCountEl")} className="flex flex-none items-center text-[10px] font-[450] leading-[13px] text-muted lg:text-[12px] lg:leading-[15px]">
          {rating.count}
        </span>
      </div>
    </div>
  );
}
