"use client";

import { useState } from "react";

const floatingLabel = "pointer-events-none absolute left-[20px] top-[2px] z-[1] flex items-center justify-center whitespace-nowrap bg-surface px-[6px] text-[12px] leading-[16.2px] text-muted";
const inputBox = "absolute inset-x-0 top-[10px] flex h-[48px] items-center rounded-[24px] border border-line bg-surface px-[20px] focus-within:border-ink/50";
const inputEl = "min-w-0 flex-1 bg-transparent text-[16px] leading-[21.6px] text-ink outline-none";

/** Order tracking entry in the contact form's field style. Validates locally; no tracking API is connected. */
export function TrackOrderForm() {
  const [msg, setMsg] = useState<{ error: boolean; text: string } | null>(null);
  return (
    <form
      noValidate
      className="flex w-full flex-col gap-[24px]"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const id = String(fd.get("order") ?? "").trim();
        const contact = String(fd.get("contact") ?? "").trim();
        setMsg(
          !id || !contact
            ? { error: true, text: "Enter your order ID and the phone or email used at checkout." }
            : { error: false, text: `PLACEHOLDER: tracking for ${id} will appear here once the courier/checkout tracking API is connected.` },
        );
      }}
    >
      <div className="flex flex-col gap-[16px]">
        <div className="relative h-[58px] shrink-0">
          <label htmlFor="track-order" className={floatingLabel}>
            Order ID*
          </label>
          <div className={inputBox}>
            <input id="track-order" name="order" placeholder="e.g. AK-10234" className={inputEl} />
          </div>
        </div>
        <div className="relative h-[58px] shrink-0">
          <label htmlFor="track-contact" className={floatingLabel}>
            Phone or email*
          </label>
          <div className={inputBox}>
            <input id="track-contact" name="contact" autoComplete="email" className={inputEl} />
          </div>
        </div>
        <p aria-live="polite" className={`min-h-[16.2px] text-[12px] leading-[16.2px] ${msg?.error ? "text-danger" : "text-muted"}`}>
          {msg?.text}
        </p>
      </div>
      <button
        type="submit"
        className="flex h-[48px] w-full items-center justify-center rounded-[24px] bg-ink p-[10px] text-center text-[16px] font-[500] leading-[19.2px] text-surface transition-opacity duration-200 hover:opacity-90"
      >
        Track Order
      </button>
    </form>
  );
}
