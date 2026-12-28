import type { Metadata } from "next";
import { TrackOrderForm } from "@/components/TrackOrderForm";

export const metadata: Metadata = { title: "Track Order", alternates: { canonical: "/track-order" } };

/** No KSHM reference for /track-order: reuse the contact page's shell and column. */
export default function TrackOrderPage() {
  return (
    <div className="min-h-[844px] lg:min-h-[900px]">
      <div className="flex justify-center px-[20px] pb-[40px] pt-[34px] lg:px-0 lg:pb-[60px] lg:pt-[40px]">
        <div className="flex w-full max-w-[350px] flex-col items-start gap-[32px] lg:max-w-[840px]">
          <div className="flex w-full flex-col items-start gap-[12px]">
            <h1 className="w-full text-[28px] font-[450] leading-[33.6px] text-ink lg:text-[32px] lg:leading-[38.4px]">Track your order</h1>
            <p className="w-full text-[14px] leading-[18.9px] text-muted lg:text-[16px] lg:leading-[21.6px]">Enter the details from your order confirmation.</p>
          </div>
          <div className="flex w-full flex-col items-start gap-[24px] lg:flex-row lg:gap-[32px]">
            <div className="w-full lg:w-[428px] lg:shrink-0">
              <TrackOrderForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
