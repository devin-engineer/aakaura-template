"use client";

import Image from "next/image";
import { useStore } from "./StoreProvider";
import { CheckCircleIcon, CloseIcon } from "./icons";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";

/**
 * KSHM add-to-bag toast: 350×64 panel under the header (top-right from 768px, centred under the
 * mobile nav below it), product thumbnail, success icon, title + product name, dismiss button.
 * Auto-dismiss is handled by the store.
 */
export function Toast() {
  const { toast, cart, dismissToast } = useStore();
  const line = toast ? [...cart].reverse().find((l) => l.title === toast.body) : undefined;
  return (
    <div
      {...k("StorefrontToast.ToastViewportEl")}
      className="pointer-events-none fixed inset-x-0 top-[12px] z-[1300] flex justify-center px-[20px] md:inset-x-auto md:right-[20px] md:top-[80px] md:block md:justify-normal md:px-0 lg:right-[30px]"
    >
      {toast && (
        <div
          key={toast.id}
          {...k("StorefrontToast.ToastPanelEl")}
          role="status"
          aria-live="polite"
          className="pointer-events-auto flex h-[64px] w-[350px] max-w-full animate-[toast-in_320ms_cubic-bezier(0,0,0.2,1)] flex-col items-start justify-center rounded-[12px] border border-line bg-cream/30 p-[12px] shadow-[0_4px_16px_rgba(0,0,0,0.12)] backdrop-blur-[4px] motion-reduce:animate-none"
        >
          <div {...k("StorefrontToast.ToastRowEl")} className="flex h-[48px] w-full items-center justify-between gap-[17px]">
            <div {...k("StorefrontToast.ToastContentEl")} className="flex h-[48px] min-w-0 flex-1 items-center gap-[12px]">
              <div {...k("StorefrontToast.ToastImageHolderEl")} className="relative size-[48px] flex-none overflow-hidden rounded-[8px] bg-card">
                {line?.image && (
                  <Image
                    {...k("StorefrontToast.ToastImageFillEl")}
                    src={imageUrl(line.image, 96, 96)}
                    alt=""
                    fill
                    sizes="48px"
                    className="max-w-none object-cover"
                  />
                )}
              </div>
              <div {...k("StorefrontToast.ToastTextColEl")} className="flex min-w-0 flex-1 flex-col items-start gap-[5px]">
                <div {...k("StorefrontToast.ToastStatusRowEl")} className="flex w-full min-w-0 items-center gap-[6px]">
                  <span {...k("StorefrontToast.ToastSuccessIconEl")} className="inline-flex flex-none text-accent">
                    <CheckCircleIcon size={16} strokeWidth={1.8} />
                  </span>
                  <span {...k("StorefrontToast.ToastTitleEl")} className="min-w-0 flex-1 truncate text-[14px] font-medium leading-[16.8px] text-ink">
                    {toast.title}
                  </span>
                </div>
                <span {...k("StorefrontToast.ToastSubtitleEl")} className="w-full truncate text-[14px] leading-[18.9px] text-muted">
                  {toast.body}
                </span>
              </div>
            </div>
            <button
              {...k("StorefrontToast.ToastCloseBtnEl")}
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="inline-flex flex-none items-center justify-center text-ink hover:opacity-72"
            >
              <CloseIcon size={14} strokeWidth={1.8} className="size-[12px] lg:size-[14px]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
