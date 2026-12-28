"use client";

import { useState } from "react";
import { CopyIcon, FacebookIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "@/components/icons";
import { k } from "@/lib/parity";

const shareLink =
  "flex size-[36px] shrink-0 grow-0 items-center justify-center rounded-[18px] border border-line bg-card p-[8px] text-[16px] leading-normal text-ink max-lg:items-start";

/** KSHM blog post share row: Facebook / X / LinkedIn / WhatsApp links + copy-link button. */
export function BlogShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent(url);
  const links = [
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc}`, Icon: FacebookIcon },
    { label: "Share on X", href: `https://twitter.com/intent/tweet?url=${enc}`, Icon: XIcon },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc}`, Icon: LinkedInIcon },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`, Icon: WhatsAppIcon },
  ];
  return (
    <div
      {...k("BlogDetailPage-desktop.BlogDetailDesktopShareBarEl|BlogDetailPage-mobile.BlogDetailMobileShareBarEl")}
      className="flex w-full items-center justify-between gap-[12px] lg:mt-[16px]"
    >
      <div
        {...k("BlogDetailPage-desktop.BlogDetailDesktopShareIconsEl|BlogDetailPage-mobile.BlogDetailMobileShareIconsEl")}
        className="flex shrink-0 grow-0 items-center gap-[12px]"
      >
        {links.map(({ label, href, Icon }) => (
          <a
            key={label}
            {...k("BlogDetailPage-desktop.BlogDetailDesktopShareIconLinkEl|BlogDetailPage-mobile.BlogDetailMobileShareIconLinkEl")}
            aria-label={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={shareLink}
          >
            <Icon {...k("BlogDetailPage-desktop.BlogDetailDesktopShareIconImgEl|BlogDetailPage-mobile.BlogDetailMobileShareIconImgEl")} size={20} className="shrink-0" />
          </a>
        ))}
      </div>
      <button
        type="button"
        {...k("BlogDetailPage-desktop.BlogDetailDesktopCopyButtonEl|BlogDetailPage-mobile.BlogDetailMobileCopyButtonEl")}
        onClick={() => {
          navigator.clipboard?.writeText(url).catch(() => {});
          setCopied(true);
        }}
        className="flex shrink-0 grow-0 items-center justify-center gap-[8px] rounded-[24px] border border-line bg-card p-[10px_20px_10px_24px] text-center text-[13.3333px] leading-normal text-ink"
      >
        <span
          {...k("BlogDetailPage-desktop.BlogDetailDesktopCopyLabelEl|BlogDetailPage-mobile.BlogDetailMobileCopyLabelEl")}
          className="text-center text-[14px] font-[500] leading-[16.8px] text-ink"
        >
          {copied ? "Copied" : "Copy link"}
        </span>
        <CopyIcon size={16} />
      </button>
    </div>
  );
}
