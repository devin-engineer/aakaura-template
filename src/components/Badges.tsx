import { badgeStyles } from "@/theme/tokens";
import type { BadgeKey } from "@/lib/types";

export const BADGE_LABELS: Record<BadgeKey, string> = {
  new: "New-In",
  limited: "Limited Release",
  firstTime: "First-time Ever",
  restocked: "Restocked",
  gift: "Gift Pick",
};

/** KSHM-style ribbon badges: stacked, flush to the image's left edge, radius 0 4 4 0. */
export function Badges({ tags, size = "md" }: { tags: BadgeKey[]; size?: "sm" | "md" }) {
  if (!tags.length) return null;
  return (
    <div className="pointer-events-none flex flex-col items-start gap-1">
      {tags.map((t) => (
        <span
          key={t}
          className={`rounded-r font-medium leading-tight ${size === "sm" ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-1 text-[12px] max-md:text-[11px]"}`}
          style={{ background: badgeStyles[t].bg, color: badgeStyles[t].fg }}
        >
          {BADGE_LABELS[t]}
        </span>
      ))}
    </div>
  );
}
