"use client";

import { useId, useState } from "react";
import { k } from "@/lib/parity";
import footer from "@/data/footer.json";

const kk = (name: string) => k(`FooterDesktop.${name}|FooterMobile.${name}`);

/**
 * Footer newsletter form (KSHM `NewsletterSubscribeWrapEl`). Validates locally and shows a
 * confirmation; it never sends data anywhere. Wire `onSubscribe` to the real ESP endpoint later.
 */
export function Newsletter({ onSubscribe }: { onSubscribe?: (email: string) => Promise<void> }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  const message = state === "error" ? "Please enter a valid email address." : state === "done" ? "Thanks! (Template: not sent anywhere yet.)" : "";

  return (
    <div {...kk("NewsletterSubscribeWrapEl")} className="flex w-full flex-col items-start gap-[12px] lg:max-w-[430px]">
      <form
        {...kk("NewsletterFormEl")}
        noValidate
        onSubmit={async (e) => {
          e.preventDefault();
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setState("error");
          await onSubscribe?.(email);
          setState("done");
        }}
        className="flex min-h-[48px] w-full items-center justify-between gap-[12px] rounded-[28px] border border-card/10 bg-card/[.03] p-[8px_8px_8px_20px] focus-within:border-card/40 lg:min-h-[56px] lg:max-w-[430px]"
      >
        <input
          {...kk("NewsletterInputEl")}
          type="email"
          inputMode="email"
          autoComplete="email"
          aria-label="Email for newsletter"
          placeholder={footer.newsletter.placeholder}
          value={email}
          aria-invalid={state === "error"}
          aria-describedby={`${id}-msg`}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state !== "idle") setState("idle");
          }}
          className="min-w-0 flex-1 bg-transparent text-[14px] leading-[18.9px] text-card outline-none placeholder:text-card/40 lg:text-[16px] lg:leading-[21.6px]"
        />
        <button
          {...kk("NewsletterSubmitEl")}
          type="submit"
          className="min-h-[36px] shrink-0 rounded-[20px] bg-cream p-[10px_14px] text-center text-[14px] font-medium leading-[16.8px] text-ink transition-opacity duration-200 ease-[ease] hover:opacity-[.92] lg:min-h-[40px] lg:px-[16px] lg:text-[16px] lg:leading-[19.2px]"
        >
          {footer.newsletter.submit}
        </button>
      </form>
      <p id={`${id}-msg`} aria-live="polite" className={message ? "text-[12px] leading-[16.2px] text-sand" : "sr-only"}>
        {message}
      </p>
    </div>
  );
}
