import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import content from "@/data/content.json";
import { k } from "@/lib/parity";

export type PolicySlug = keyof typeof content.policies;

export function policyMetadata(slug: PolicySlug): Metadata {
  return { title: content.policies[slug].title, alternates: { canonical: `/${slug}` } };
}

const sectionHeading = "text-[20px] font-[450] leading-[24px] text-ink lg:text-[24px] lg:leading-[28.8px]";
const paragraph = "text-[16px] font-[400] leading-[26.4px] text-ink lg:text-[18px] lg:leading-[29.7px]";

/** Renders one of the four policy pages from src/data/content.json in the KSHM content-page shell. */
export function PolicyPage({ slug }: { slug: PolicySlug }) {
  const p = content.policies[slug];
  return (
    <ContentPage
      title={p.title}
      intro={p.intro}
      cta={slug === "returns-and-exchanges" ? { label: "Request Return or Exchange", href: "/contact-us" } : undefined}
    >
      <div {...k("page.InfoPageSectionsEl")} className="flex w-full flex-col items-start">
        {p.sections.map((s, i) => (
          <div key={s.h} {...k("page.InfoPageBodySectionEl")} className={`w-full ${i > 0 ? "mt-[24px] lg:mt-[32px]" : ""}`}>
            <div {...k("page.InfoPageProseEl")} className="w-full [display:flow-root]">
              <p className="text-[16px] font-[400] leading-normal text-ink">
                <span className={sectionHeading}>{s.h}</span>
              </p>
              <div className="h-[12px] w-full shrink-0" />
              <ul className="list-disc pl-[20px]">
                {s.p.map((para) => (
                  <li key={para} className="text-[16px] leading-normal text-ink">
                    <p className={paragraph}>{para}</p>
                  </li>
                ))}
              </ul>
              <p />
              {i < p.sections.length - 1 && (
                <>
                  <div className="h-[32px] w-full shrink-0" />
                  <hr className="w-full border-t border-dashed border-ink/20" />
                  <p className="text-[16px] font-[400] leading-normal text-ink" />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </ContentPage>
  );
}
