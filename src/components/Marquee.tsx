import { k } from "@/lib/parity";
import marquee from "@/data/home/marquee.json";

/**
 * KSHM trust strip: 56px accent band with a tiled motif background and a seamless 4-group loop
 * (one group passes every 34s; paused for reduced motion by the global rule).
 */
export function Marquee({ items, tone = "accent" }: { items: string[]; tone?: "accent" | "ink" }) {
  if (items.length === 0) return null;
  const groups = [0, 1, 2, 3];
  return (
    <div
      {...k("MarqueeStrip.MarqueeStripShellEl")}
      className={`flex h-[56px] min-h-[56px] w-full items-center overflow-hidden bg-[length:56px_56px] bg-left-top bg-repeat-x ${
        tone === "accent" ? "bg-accent text-ink" : "bg-ink text-cream"
      }`}
      style={{ backgroundImage: `url("${marquee.backgroundTileUrl}")` }}
    >
      <div {...k("MarqueeStrip.MarqueeViewportEl")} className="flex w-full items-center overflow-hidden">
        <div
          {...k("MarqueeStrip.MarqueeTrackEl")}
          className="flex w-max shrink-0 animate-[home-lower-marquee_68s_linear_infinite] items-center will-change-transform"
        >
          {groups.map((g) => (
            <div key={g} {...k("MarqueeStrip.MarqueeGroupEl")} aria-hidden={g > 0 ? true : undefined} className="flex shrink-0 items-center">
              {items.map((t, n) => (
                <span key={n} {...k("MarqueeStrip.MarqueeItemEl")} className="mr-[16px] inline-flex items-center gap-[16px]">
                  <span {...k("MarqueeStrip.MarqueeTextEl")} className="whitespace-nowrap text-[20px] font-normal leading-[26px] lg:leading-[27px]">
                    {t}
                  </span>
                  <span
                    {...k("MarqueeStrip.MarqueeSeparatorEl")}
                    aria-hidden="true"
                    className="inline-flex size-[15px] shrink-0 items-center justify-center bg-[length:15px_15px] bg-center bg-no-repeat"
                    style={{ backgroundImage: `url("${marquee.separatorIconUrl}")` }}
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
