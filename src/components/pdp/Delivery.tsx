"use client";

import { useId, useState } from "react";
import { ClockIcon } from "../icons";
import type { Vp } from "./InfoParts";
import info from "@/data/pdp/info.json";
import { k } from "@/lib/parity";

const DELIVERY = "PdpDeliveryOptionsSection";

/**
 * "Receive it by?" pincode check. Local only (no network): a valid 6-digit pin shows a
 * placeholder estimate in the result layer; the field fades out while the result is shown.
 */
export function DeliveryOptions({ vp }: { vp: Vp }) {
  const desktop = vp === "desktop";
  const id = useId();
  const inputId = `${id}-pin`;
  const headingId = `${id}-heading`;
  const [pin, setPin] = useState("");
  const [focused, setFocused] = useState(false);
  const [result, setResult] = useState<{ ok: boolean } | null>(null);
  const name = (suffix: string) => `${DELIVERY}-${vp}.PdpDelivery${suffix}El`;
  const floating = focused || pin.length > 0;

  return (
    <section {...k(name("Root"))} aria-labelledby={headingId} className="flex flex-col gap-[12px]">
      <h2 {...k(name("Heading"))} id={headingId} className="text-[12px] font-[500] leading-[14.4px] text-ink">
        {info.delivery.heading}
      </h2>
      <div {...k(name("Plate"))} className={`flex items-center ${desktop ? "gap-[12px]" : "gap-[10px]"}`}>
        <div {...k(name("Well"))} className={`flex shrink-0 items-center justify-center rounded-[50%] bg-ink/[.06] ${desktop ? "size-[48px]" : "size-[32px]"}`}>
          <ClockIcon size={desktop ? 28 : 20} className="text-ink" />
        </div>
        <div {...k(name("Slot"))} className={`grid min-w-0 flex-1 items-center ${desktop ? "min-h-[48px] grid-cols-2 gap-x-[16px]" : "min-h-[44px] grid-cols-1"}`}>
          <div {...k(name("Layer"))} className={`min-w-0 ${desktop ? "" : "col-start-1 row-start-1"} ${result ? "pointer-events-none z-0 opacity-0" : "z-[1]"}`}>
            <div
              {...k(name("Field"))}
              className={`relative flex items-center rounded-[8px] border bg-card transition-[border-color] duration-150 ease-[ease] ${desktop ? "min-h-[48px] gap-[12px] px-[16px]" : "min-h-[44px] gap-[10px] px-[14px]"} ${floating ? "border-ink/50" : "border-line"}`}
            >
              <label
                {...k(name("PinLabel"))}
                htmlFor={inputId}
                className={`pointer-events-none absolute left-[16px] z-[1] max-w-[calc(100%-96px)] overflow-hidden text-ellipsis whitespace-nowrap text-[14px] leading-[18.9px] transition-[top,left,font-size,color,background-color] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] max-lg:left-[14px] max-lg:max-w-[calc(100%-88px)] ${
                  floating ? "top-0 -translate-y-1/2 bg-card px-[4px] text-[11px] text-muted" : "top-1/2 -translate-y-1/2 bg-transparent text-ink/55"
                }`}
              >
                {info.delivery.pinLabel}
              </label>
              <form
                {...k(name("Form"))}
                className={`flex w-full min-w-0 items-center ${desktop ? "gap-[12px]" : "gap-[10px]"}`}
                onSubmit={(e) => {
                  e.preventDefault();
                  setResult({ ok: /^\d{6}$/.test(pin) });
                }}
              >
                <input
                  {...k(name("Input"))}
                  id={inputId}
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={6}
                  value={pin}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                  className="min-w-0 flex-1 bg-transparent py-[10px] text-[14px] leading-[18.9px] text-ink outline-none"
                />
                <button {...k(name("Action"))} type="submit" className={`shrink-0 text-center font-[500] text-ink ${desktop ? "text-[14px] leading-[18.9px]" : "text-[13px] leading-[17.55px]"}`}>
                  {info.delivery.action}
                </button>
              </form>
            </div>
          </div>
          <div {...k(name("Layer"))} className={`min-w-0 ${desktop ? "" : "col-start-1 row-start-1"} ${result ? "z-[1]" : "pointer-events-none z-0 opacity-0"}`} aria-hidden={!result}>
            <div {...k(name("Result"))} className="flex w-full min-w-0 flex-col gap-[4px]">
              {result && (result.ok ? (
                <>
                  <p className="text-[13px] font-[500] leading-[16px] text-ink">{info.delivery.resultTitle}</p>
                  <p className="text-[12px] leading-[15px] text-muted">
                    {info.delivery.resultMeta}{" "}
                    <button type="button" onClick={() => setResult(null)} className="font-[500] text-ink">
                      {info.delivery.change}
                    </button>
                  </p>
                </>
              ) : (
                <p className="text-[12px] leading-[15px] text-danger" role="alert">
                  {info.delivery.invalid}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
