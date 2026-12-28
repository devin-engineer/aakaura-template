import type { Metadata } from "next";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import content from "@/data/content.json";
import { k } from "@/lib/parity";

export const metadata: Metadata = { title: "Frequently Asked Questions", alternates: { canonical: "/faq" } };

const D = "FaqPage-desktop.FaqPageDesktop";
const M = "FaqPage-mobile.FaqPageMobile";

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <div {...k(`${D}MainEl|${M}MainEl`)} aria-label="Frequently Asked Questions" className="min-h-[844px] lg:min-h-[900px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div {...k(`${D}ShellEl|${M}ShellEl`)} className="flex justify-center px-[20px] pb-[64px] pt-[44px] lg:px-[80px] lg:pb-[80px] lg:pt-[40px]">
        <div {...k(`${D}ColumnEl|${M}ColumnEl`)} className="flex w-full max-w-[350px] flex-col items-start gap-[24px] lg:max-w-[808px] lg:gap-[30px]">
          <h1 {...k(`${D}TitleEl|${M}TitleEl`)} className="w-full text-[28px] font-[450] leading-[33.6px] text-ink lg:text-[32px] lg:leading-[38.4px]">
            Frequently Asked Questions
          </h1>
          <FaqAccordion items={content.faq} />
        </div>
      </div>
    </div>
  );
}
