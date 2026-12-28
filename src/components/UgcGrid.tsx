import Image from "next/image";
import Link from "next/link";
import { VideoCard } from "./VideoCard";
import { k } from "@/lib/parity";
import type { CSSProperties } from "react";
import type { ListingItem } from "@/lib/types";
import movement from "@/data/home/movement.json";

type Photo = { imageUrl: string };
type Video = { poster: string; src: string };
type Graphic = { tint: string; imageUrl: string };

const TINTS: Record<string, string> = { accent: "bg-accent/20", ink: "bg-ink/20" };

function PhotoTile({ media, item, sizes }: { media: Photo; item?: ListingItem; sizes: string }) {
  return (
    <div {...k("RealMovement-gallery.PhotoShellEl")} className={`relative size-full min-h-0 min-w-0 overflow-hidden rounded-[12px] bg-ink/20`}>
      {item ? (
        <Link
          {...k("RealMovement-gallery.TileAnchorEl")}
          href={item.href}
          aria-label={item.title}
          className="absolute inset-0 block size-full text-ink no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          <Image {...k("RealMovement-gallery.PhotoImgEl")} src={media.imageUrl} alt="" fill sizes={sizes} className="object-cover" />
        </Link>
      ) : (
        <Image {...k("RealMovement-gallery.PhotoImgEl")} src={media.imageUrl} alt="" fill sizes={sizes} className="object-cover" />
      )}
    </div>
  );
}

function VideoTile({ media, item, sizes }: { media: Video; item?: ListingItem; sizes: string }) {
  return (
    <div {...k("RealMovement-gallery.PhotoShellEl")} className={`relative size-full min-h-0 min-w-0 overflow-hidden rounded-[12px] bg-ink/20`}>
      {item ? (
        <Link
          {...k("RealMovement-gallery.TileAnchorEl")}
          href={item.href}
          aria-label={item.title}
          className="absolute inset-0 block size-full text-ink no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          <VideoCard poster={{ id: media.poster }} src={media.src} sizes={sizes} />
        </Link>
      ) : (
        <VideoCard poster={{ id: media.poster }} src={media.src} sizes={sizes} />
      )}
    </div>
  );
}

function GraphicTile({ media, sizes }: { media: Graphic; sizes: string }) {
  return (
    <div {...k("RealMovement-gallery.GraphicShellEl")} className={`relative flex size-full min-h-0 min-w-0 items-center justify-center rounded-[12px] ${TINTS[media.tint]}`}>
      <Image {...k("RealMovement-gallery.GraphicSvgImgEl")} src={media.imageUrl} alt="" width={200} height={200} unoptimized sizes={sizes} className="block h-[90%] w-[90%] shrink-0 object-contain" />
    </div>
  );
}

/** One 2-panel square gallery: left (big + 2 stack + 2 pair + graphic) and right (graphic + 2 + video + big + side col). */
function GalleryStrip({ mobile, items }: { mobile: boolean; items: ListingItem[] }) {
  const size = "(min-width:1024px) 32vw, 40vw";
  const stripStyle: CSSProperties | undefined = mobile
    ? {
        width: "max-content",
        maxWidth: "none",
        gridTemplateColumns: "repeat(2, minmax(0, var(--rm-panel-w)))",
        ["--rm-strip" as string]: "calc(150dvw - var(--rm-inline))",
        ["--rm-panel-w" as string]: "min(602px, calc((var(--rm-strip) - 18px) / 1.12))",
      }
    : undefined;

  return (
    <div
      {...k("RealMovement-gallery.GalleryStripEl")}
      className={`grid items-stretch gap-[18px] ${mobile ? "" : "w-full max-w-full grid-cols-2"}`}
      style={stripStyle}
    >
      <div {...k("RealMovement-gallery.PanelSquareEl")} className="aspect-square w-full min-h-0 min-w-0 max-lg:snap-start">
        <div {...k("RealMovement-gallery.LeftPanelGridEl")} className="grid size-full grid-cols-[396fr_190fr] grid-rows-[396fr_190fr] gap-[18px]">
          <div {...k("RealMovement-gallery.LeftBigCellEl")} className="min-h-0 min-w-0">
            <VideoTile media={movement.leftHero} item={items[0 % items.length]} sizes={size} />
          </div>
          <div {...k("RealMovement-gallery.LeftStackColEl")} className="col-[2/3] row-[1/2] grid min-h-0 min-w-0 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-[18px]">
            <PhotoTile media={movement.leftStackTop} item={items[1 % items.length]} sizes={size} />
            <PhotoTile media={movement.leftStackBottom} item={items[2 % items.length]} sizes={size} />
          </div>
          <div {...k("RealMovement-gallery.LeftBottomPairEl")} className="col-[1/2] row-[2/3] grid min-h-0 min-w-0 grid-cols-2 gap-[18px]">
            <PhotoTile media={movement.leftBottomLeft} item={items[3 % items.length]} sizes={size} />
            <PhotoTile media={movement.leftBottomMid} item={items[4 % items.length]} sizes={size} />
          </div>
          <div {...k("RealMovement-gallery.LeftGreenCellEl")} className="col-[2/3] row-[2/3] min-h-0 min-w-0">
            <GraphicTile media={movement.graphicLeft} sizes={size} />
          </div>
        </div>
      </div>

      <div {...k("RealMovement-gallery.PanelSquareEl")} className="aspect-square w-full min-h-0 min-w-0 max-lg:snap-start">
        <div {...k("RealMovement-gallery.RightPanelGridEl")} className="grid size-full grid-cols-[190fr_190fr_190fr] grid-rows-[190fr_396fr] gap-[18px]">
          <div {...k("RealMovement-gallery.RightTopCellEl")} className="col-[1/2] row-[1/2] min-h-0 min-w-0">
            <GraphicTile media={movement.graphicRightTop} sizes={size} />
          </div>
          <div {...k("RealMovement-gallery.RightTopCellEl")} className="col-[2/3] row-[1/2] min-h-0 min-w-0">
            <PhotoTile media={movement.rightTopMid} item={items[5 % items.length]} sizes={size} />
          </div>
          <div {...k("RealMovement-gallery.RightTopCellEl")} className="col-[3/4] row-[1/2] min-h-0 min-w-0">
            <VideoTile media={movement.rightTopRight} item={items[6 % items.length]} sizes={size} />
          </div>
          <div {...k("RealMovement-gallery.RightBigCellEl")} className="col-[1/3] row-[2/3] min-h-0 min-w-0">
            <VideoTile media={movement.rightHero} item={items[7 % items.length]} sizes={size} />
          </div>
          <div {...k("RealMovement-gallery.RightSideColEl")} className="col-[3/4] row-[2/3] grid min-h-0 min-w-0 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-[18px]">
            <GraphicTile media={movement.graphicRightSide} sizes={size} />
            <PhotoTile media={movement.rightSideBottom} item={items[8 % items.length]} sizes={size} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({ mobile }: { mobile: boolean }) {
  const kp = mobile ? "RealMovementSection-mobile" : "RealMovementSection-desktop";
  return (
    <div
      {...k(`${kp}.${mobile ? "RealMovementMobileHeaderEl" : "RealMovementDesktopHeaderEl"}`)}
      className={
        mobile
          ? "flex w-full max-w-[350px] flex-col items-center gap-[16px] px-[clamp(16px,5vw,20px)]"
          : "flex w-full max-w-[531px] flex-col items-center gap-[16px]"
      }
    >
      <h2
        {...k(`${kp}.${mobile ? "RealMovementMobileTitleStackEl" : "RealMovementDesktopTitleRowEl"}`)}
        className={
          mobile
            ? "m-0 flex flex-col items-center gap-[8px] text-center text-[24px] font-bold text-ink"
            : "m-0 flex flex-wrap items-center justify-center gap-[12px] text-center text-[24px] font-bold text-ink"
        }
      >
        <span
          {...k(`${kp}.${mobile ? "RealMovementMobileTitleSansEl" : "RealMovementDesktopTitleSansEl"}`)}
          className={`font-[425] text-ink ${mobile ? "text-[36px] leading-[43.2px]" : "text-[40px] leading-[48px]"}`}
        >
          {movement.titlePrimary}
        </span>
        <span
          {...k(`${kp}.${mobile ? "RealMovementMobileTitleSerifEl" : "RealMovementDesktopTitleSerifEl"}`)}
          className={`font-display font-normal text-accent ${mobile ? "text-[36px] leading-[43.2px]" : "text-[40px] leading-[48px]"}`}
        >
          {movement.titleSecondary}
        </span>
      </h2>
      <p
        {...k(`${kp}.${mobile ? "RealMovementMobileSubtitleEl" : "RealMovementDesktopSubtitleEl"}`)}
        className="m-0 w-full text-center text-[20px] font-normal leading-[27px] text-muted"
      >
        {movement.subtitleBefore}
        <span className="inline font-medium text-muted">{movement.subtitleHandle}</span>
        {movement.subtitleAfter}
      </p>
    </div>
  );
}

/** KSHM "Real people. Real movement." gallery: header + two 2×2-style square media panels (horizontal scroll on mobile). */
export function UgcGrid({ items = [] }: { items?: ListingItem[] }) {
  return (
    <section {...k("RealMovementSection-root.RealMovementOuterEl")} aria-label="Real movement" className="w-full bg-surface">
      <div {...k("RealMovementSection-desktop.RealMovementDesktopInnerEl")} className="mx-auto hidden flex-col items-center gap-[28px] px-[30px] pb-0 pt-[40px] lg:flex">
        <Header mobile={false} />
        <div {...k("RealMovement-gallery.GalleryMaxEl")} className="w-full">
          <GalleryStrip mobile={false} items={items} />
        </div>
      </div>

      <div
        {...k("RealMovementSection-mobile.RealMovementMobileInnerEl")}
        className="flex w-full min-w-0 flex-col items-center gap-[30px] px-0 pb-0 pt-[50px] lg:hidden"
        style={{ ["--rm-inline" as string]: "clamp(16px, 5vw, 20px)" }}
      >
        <Header mobile />
        <div
          {...k("RealMovementSection-mobile.RealMovementMobileGalleryScrollerEl")}
          className="no-scrollbar w-full max-w-full min-w-0 snap-x overflow-x-auto overflow-y-hidden overscroll-x-contain self-stretch"
          style={{ scrollPaddingInline: "var(--rm-inline)" }}
        >
          <div
            {...k("RealMovementSection-mobile.RealMovementMobileGalleryPadEl")}
            className="w-max max-w-none px-[var(--rm-inline)]"
          >
            <GalleryStrip mobile items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}
