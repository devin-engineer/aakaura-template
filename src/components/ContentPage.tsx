import type { ReactNode } from "react";
import { k } from "@/lib/parity";

/** KSHM `page.ContentPage*` shell (policies, track order): hero title/subtitle/CTA + body in a centred column. */
export function ContentPage({
  title,
  intro,
  children,
  cta,
}: {
  title: string;
  intro?: string;
  children: ReactNode;
  cta?: { label: string; href: string };
}) {
  return (
    <div {...k("page.ContentPageShellEl")} className="min-h-[844px] lg:min-h-[900px]">
      <div {...k("page.ContentPageShellPadEl")} className="flex justify-start px-[20px] pb-[40px] pt-[34px] lg:px-[220px] lg:pb-[60px] lg:pt-[40px]">
        <div {...k("page.ContentPageInnerEl")} className="flex w-full flex-col items-start gap-[32px]">
          <header {...k("page.ContentPageHeroEl")} className="flex w-full flex-col items-start gap-[24px]">
            <div {...k("page.ContentPageHeroTextEl")} className="flex w-full flex-col items-start gap-[12px]">
              <h1 {...k("page.ContentPageTitleEl")} className="w-full text-[28px] font-[450] leading-[33.6px] text-ink lg:text-[32px] lg:leading-[38.4px]">
                {title}
              </h1>
              {intro && (
                <p {...k("page.ContentPageSubtitleEl")} className="w-full text-[14px] font-[400] leading-[18.9px] text-muted lg:text-[16px] lg:leading-[21.6px]">
                  {intro}
                </p>
              )}
            </div>
            {cta && (
              <a
                {...k("page.ContentPageCtaEl")}
                href={cta.href}
                className="inline-flex items-center justify-center rounded-[24px] bg-ink p-[10px_24px] text-[16px] font-[500] leading-[19.2px] text-cream transition-opacity duration-150 hover:opacity-90"
              >
                {cta.label}
              </a>
            )}
          </header>
          <div {...k("page.ContentPageBodyEl")} className="flex w-full flex-col items-start">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
