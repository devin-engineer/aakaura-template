"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { ImageRef } from "@/lib/types";

/**
 * Looping muted clip that fills its parent, with the poster on top until the first frame plays
 * (KSHM "from the vault" card). The clip loads and plays only while the card is on screen. With no
 * source, a source the browser cannot play, or reduced motion, the poster stays.
 */
export function VideoCard({ poster, src, alt = "", sizes, className = "" }: { poster: ImageRef; src?: string; alt?: string; sizes: string; className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!video.canPlayType(src.endsWith(".m3u8") ? "application/vnd.apple.mpegurl" : "video/mp4")) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return video.pause();
        if (!video.src) video.src = src;
        video.play().catch(() => {});
      },
      { rootMargin: "200px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  return (
    <div {...k("FromTheVaultVideoCard.VaultVideoHostEl")} className={`relative size-full min-h-0 ${className}`}>
      <video
        {...k("FromTheVaultVideoCard.VaultVideoEl")}
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        className="block size-full object-cover"
      />
      <Image
        {...k("FromTheVaultVideoCard.VaultPosterEl")}
        src={imageUrl(poster, 800)}
        alt={alt}
        fill
        sizes={sizes}
        className={`pointer-events-none object-cover transition-opacity duration-[350ms] ${playing ? "opacity-0" : ""}`}
      />
    </div>
  );
}
