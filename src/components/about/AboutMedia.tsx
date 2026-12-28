import Image from "next/image";
import { VideoCard } from "@/components/VideoCard";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { ImageRef } from "@/lib/types";

export type AboutMediaItem = { image?: ImageRef; video?: string };

/** KSHM AboutMediaSlot: an inline (in-flow) or fill (absolute) image or looping clip. */
export function AboutMedia({ media, fill = false, sizes }: { media: AboutMediaItem; fill?: boolean; sizes: string }) {
  return (
    <div
      {...k("AboutMediaSlot.AboutMediaFillEl|AboutMediaSlot.AboutMediaInlineEl")}
      className={fill ? "absolute inset-0 size-full min-h-0" : "relative size-full min-h-0"}
    >
      {media.video ? (
        <VideoCard poster={{ id: `${media.video}/thumb.jpg` }} src={`${media.video}/index.m3u8`} sizes={sizes} />
      ) : media.image ? (
        <Image src={imageUrl(media.image, 900)} alt="" width={900} height={900} sizes={sizes} className="block size-full max-w-none object-cover" />
      ) : null}
    </div>
  );
}
