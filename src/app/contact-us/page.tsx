import type { Metadata } from "next";
import { Fragment } from "react";
import { ContactForm } from "@/components/ContactForm";
import { ClockIcon, InstagramIcon, MailIcon, PhoneIcon } from "@/components/icons";
import content from "@/data/content.json";
import contact from "@/data/pages/contact.json";
import { k } from "@/lib/parity";

export const metadata: Metadata = { title: "Get in Touch", alternates: { canonical: "/contact-us" } };

const D = "ContactUsPage-desktop.ContactUsDesktop";
const M = "ContactUsPage-mobile.ContactUsMobile";

const detailIcon: Record<string, typeof MailIcon> = { mail: MailIcon, phone: PhoneIcon, instagram: InstagramIcon, clock: ClockIcon };

function AddressBlock({ h, p }: { h: string; p: string }) {
  return (
    <div {...k(`${D}AddressBlockEl|${M}AddressBlockEl`)} className="flex w-full flex-col gap-[8px]">
      <h2 {...k(`${D}SectionHeadingEl|${M}SectionHeadingEl`)} className="w-full text-[18px] font-[500] leading-[21.6px] text-ink">
        {h}
      </h2>
      <p {...k(`${D}BodyTextEl|${M}BodyTextEl`)} className="w-full whitespace-pre-wrap text-[14px] leading-[18.9px] text-muted">
        {p}
      </p>
    </div>
  );
}

/** KSHM /contact-us: centred 840px column, contact form left and office/details card right. */
export default function ContactPage() {
  const [office, email, country] = content.contact.blocks;
  const details = [
    { icon: "mail", label: "Email:", value: email.p, href: "mailto:support@aakaura.in" },
    { icon: "phone", ...contact.phone },
    { icon: "instagram", ...contact.instagram },
    { icon: "clock", label: contact.hours.label, value: contact.hours.value },
  ];
  const addresses = [office, contact.secondAddress, country];

  return (
    <div {...k(`${D}MainEl|${M}MainEl`)} aria-label="Get in Touch" className="min-h-[844px] lg:min-h-[900px]">
      <div {...k(`${D}ShellEl|${M}ShellEl`)} className="flex justify-center px-[20px] pb-[40px] pt-[34px] lg:px-0 lg:pb-[60px] lg:pt-[40px]">
        <div {...k(`${D}InnerEl|${M}InnerEl`)} className="flex w-full max-w-[350px] flex-col items-start gap-[32px] lg:max-w-[840px]">
          <div {...k(`${D}HeaderEl|${M}HeaderEl`)} className="flex w-full flex-col items-start gap-[12px]">
            <h1 {...k(`${D}TitleEl|${M}TitleEl`)} className="w-full text-[28px] font-[450] leading-[33.6px] text-ink lg:text-[32px] lg:leading-[38.4px]">
              Get in Touch
            </h1>
            <p {...k(`${D}SubtitleEl|${M}SubtitleEl`)} className="w-full text-[14px] leading-[18.9px] text-muted lg:text-[16px] lg:leading-[21.6px]">
              {contact.subtitle}
            </p>
          </div>

          <div {...k(`${D}BodyEl|${M}BodyEl`)} className="flex w-full flex-col items-start gap-[24px] lg:flex-row lg:gap-[32px]">
            <ContactForm />

            <div {...k(`${D}InfoColEl|${M}InfoColEl`)} className="w-full flex-1 self-stretch">
              <aside {...k(`${D}InfoCardEl|${M}InfoCardEl`)} className="flex w-full flex-col items-start gap-[30px] rounded-[12px] bg-ink/[0.03] px-[20px] py-[24px] lg:min-h-full">
                {addresses.map((b, i) => (
                  <Fragment key={b.h}>
                    <AddressBlock h={b.h} p={b.p} />
                    {i === 1 && (
                      <div {...k(`${D}DetailsEl|${M}DetailsEl`)} className="flex w-full flex-col gap-[8px]">
                        {details.map((d) => {
                          const Icon = detailIcon[d.icon];
                          return (
                            <div key={d.label} {...k(`${D}DetailRowEl|${M}DetailRowEl`)} className="flex w-full items-center gap-[8px]">
                              <span {...k(`${D}DetailIconEl|${M}DetailIconEl`)} className="flex shrink-0">
                                <Icon size={16} />
                              </span>
                              {d.href ? (
                                <a {...k(`${D}DetailLinkEl|${M}DetailLinkEl`)} href={d.href} className="text-[14px] leading-[18.9px] text-ink">
                                  <span {...k(`${D}DetailLabelEl|${M}DetailLabelEl`)} className="inline text-[14px] leading-[18.9px] text-muted">
                                    {d.label}
                                  </span>{" "}
                                  <span {...k(`${D}DetailValueEl|${M}DetailValueEl`)} className="inline text-[14px] leading-[18.9px] text-ink">
                                    {d.value}
                                  </span>
                                </a>
                              ) : (
                                <span {...k(`${D}DetailTextEl|${M}DetailTextEl`)} className="text-[14px] leading-[18.9px] text-ink">
                                  <span {...k(`${D}DetailLabelEl|${M}DetailLabelEl`)} className="inline text-[14px] leading-[18.9px] text-muted">
                                    {d.label}
                                  </span>{" "}
                                  <span {...k(`${D}DetailValueEl|${M}DetailValueEl`)} className="inline text-[14px] leading-[18.9px] text-ink">
                                    {d.value}
                                  </span>
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </Fragment>
                ))}
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
