import Image from "next/image";
import Link from "next/link";
import { InstagramStrip } from "./InstagramStrip";
import { Newsletter } from "./Newsletter";
import { InstagramIcon, LinkIcon, XIcon, YoutubeIcon } from "./icons";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import { brand } from "@/theme/tokens";
import footer from "@/data/footer.json";

type Column = (typeof footer.columns)[number];

const kk = (name: string) => k(`FooterDesktop.${name}|FooterMobile.${name}`);
const kd = (name: string) => k(`FooterDesktop.${name}`);
const km = (name: string) => k(`FooterMobile.${name}`);

const socials = [
  { label: "Instagram", href: brand.social.instagram, Icon: InstagramIcon },
  { label: "YouTube", href: brand.social.youtube, Icon: YoutubeIcon },
  { label: "X", href: brand.social.x, Icon: XIcon },
  { label: "Linktree", href: brand.social.linktree, Icon: LinkIcon },
];

/** Brand mark + newsletter pitch + form (the reference logo block). */
function LogoBlock() {
  return (
    <div {...kk("LogoBlockEl")} className="flex flex-col gap-[30px]">
      <p {...kk("FooterLogoEl")} className="flex h-[40px] items-center gap-[8px] font-display text-[30px] leading-[40px] text-card opacity-85 lg:h-[48px] lg:text-[36px] lg:leading-[48px]">
        <span aria-hidden="true">{brand.mark}</span> {brand.name}
      </p>
      <div {...kk("NewsletterBlockStackEl")} className="flex flex-col gap-[20px]">
        <p {...kk("NewsletterTextEl")} className="text-[14px] leading-[18.9px] text-sand lg:max-w-[430px] lg:text-[16px] lg:leading-[21.6px]">
          {footer.newsletter.text}
        </p>
        <Newsletter />
      </div>
    </div>
  );
}

function SocialsRow() {
  return (
    <div {...kk("SocialsRowEl")} className="flex flex-wrap items-center gap-[12px]">
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          {...kk("SocialIconLinkEl")}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="inline-flex size-[40px] items-center justify-center rounded-[20px] border border-card/10 p-[8px] text-sand transition-opacity duration-200 ease-[ease] hover:opacity-85 focus-visible:rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-card/50 lg:size-[36px] lg:rounded-[18px]"
        >
          <span {...kk("SocialIconGraphicWrapEl")} className="inline-flex shrink-0 items-center justify-center leading-[0]">
            <Icon size={20} />
          </span>
        </a>
      ))}
    </div>
  );
}

function NavCol({ col }: { col: Column }) {
  return (
    <div {...kk("NavColEl")} className="flex min-w-0 flex-1 flex-col gap-[20px]">
      <div {...kk("NavColTitleEl")} className="text-[16px] font-[450] uppercase leading-[19.2px] tracking-[0.32px] text-sand lg:text-[18px] lg:leading-[21.6px] lg:tracking-[0.36px]">
        {col.title}
      </div>
      <div {...kk("NavLinksEl")} className="flex flex-col gap-[12px]">
        {col.links.map((link) => (
          <Link
            key={link.href}
            {...kk("tracker" in link && link.tracker ? "NavAnchorEl" : "NavLinkStyled")}
            href={link.href}
            className="text-[14px] leading-[18.9px] text-sand transition-opacity duration-200 ease-[ease] hover:underline hover:opacity-85 lg:text-[16px] lg:leading-[21.6px]"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function Copyright() {
  return (
    <p {...kk("CopyrightEl")} className="text-[14px] leading-[18.9px] text-sand/60 lg:text-[12px] lg:leading-[16.2px]">
      © {new Date().getFullYear()} {brand.legalName} All rights reserved
    </p>
  );
}

/** CIN line (when the brand has one) on the left, legal links on the right; wraps on mobile. */
function LegalAndCin() {
  return (
    <div {...kd("DesktopLegalAndCinEl")} className="flex flex-wrap items-center justify-between gap-[8px_16px] self-stretch">
      {brand.cin && (
        <p {...kd("DesktopCinLineEl")} className="min-w-0 text-right text-[11px] leading-[14.85px] text-sand/45">
          CIN: {brand.cin}
        </p>
      )}
      <div {...kk("LegalLinksEl")} className="flex flex-wrap items-center gap-[8px] text-[14px] leading-[18.9px] text-sand/60 lg:ml-auto lg:flex-nowrap lg:text-[12px] lg:leading-[16.2px]">
        {footer.legal.flatMap((link, i) => [
          i > 0 && (
            <span key={`${link.href}-sep`} aria-hidden="true">
              |
            </span>
          ),
          <Link key={link.href} {...kk("LegalFooterLinkEl")} href={link.href} className="underline underline-offset-2 hover:opacity-90">
            {link.label}
          </Link>,
        ])}
      </div>
    </div>
  );
}

/**
 * KSHM footer anatomy: sand block (radius 40 top-left) with the Instagram band and polaroids,
 * overlapped by the dark panel: logo + newsletter + socials | link columns + legal row, then
 * the watermark band. Below 1024px the dark panel renders its own (mobile) tree.
 */
export function Footer() {
  const [catalogue, touch, help] = footer.columns;
  return (
    <footer
      {...kk("FooterRootEl")}
      aria-label="Site footer"
      className="relative flex w-full flex-col justify-center gap-[30px] overflow-hidden rounded-tl-[40px] bg-sand pb-[20px] pt-[30px] lg:p-[40px_30px_20px]"
    >
      <InstagramStrip />
      <div
        {...kk("DarkPanelEl")}
        className="relative z-[1] mx-[20px] flex flex-col gap-[30px] rounded-[20px_0px_20px_20px] bg-ink p-[36px_20px_30px] lg:z-[2] lg:mx-0 lg:p-[40px_30px_0px]"
      >
        {/* Desktop tree */}
        <div {...kd("FooterDesktopEl")} className="hidden items-center gap-[40px] lg:flex">
          <div {...kd("DarkLeftColEl")} className="flex w-[430px] min-w-0 shrink-0 flex-col gap-[40px]">
            <LogoBlock />
            <div {...kd("SocialsSectionEl")} className="flex flex-col gap-[20px]">
              <div {...kd("SocialsLabelEl")} className="text-[20px] font-[450] leading-[24px] text-sand">
                {footer.socialsLabel}
              </div>
              <SocialsRow />
            </div>
          </div>
          <div {...kd("DividerVerticalEl")} className="w-px shrink-0 self-stretch bg-card/10" />
          <div {...kd("DesktopRightColEl")} className="flex min-w-0 flex-1 flex-col gap-[104px]">
            <div {...kd("NavColumnsEl")} className="flex min-w-0 justify-between self-stretch">
              {footer.columns.map((col) => (
                <NavCol key={col.title} col={col} />
              ))}
            </div>
            <div {...kd("DesktopRightMetaStackEl")} className="flex flex-col gap-[8px] self-stretch">
              <div {...kd("InlineMetaRowEl")} className="flex items-center justify-between gap-[16px] self-stretch">
                <Copyright />
              </div>
              <LegalAndCin />
            </div>
          </div>
        </div>
        <div {...kd("WatermarkBandEl")} aria-hidden="true" className="relative hidden flex-col gap-[20px] pb-[clamp(100px,16vw,140px)] lg:flex">
          <div {...kd("WatermarkBandLineEl")} className="h-px w-full shrink-0 bg-card/10" />
          <div {...kd("WatermarkMarkEl")} className="pointer-events-none absolute inset-x-0 bottom-[-8px] z-[4] w-full">
            <div {...kd("WatermarkInnerEl")} className="flex w-full items-end justify-center gap-[12px] overflow-hidden px-[10px]">
              <WatermarkSun />
              <div {...kd("WatermarkTextEl")} className="min-w-0 flex-1 whitespace-nowrap text-center font-display text-[clamp(48px,10vw,130px)] font-semibold leading-none text-sand/10">
                {brand.footerTagline}
              </div>
              <WatermarkSun />
            </div>
          </div>
        </div>

        {/* Mobile tree */}
        <div {...km("FooterMobileEl")} className="flex flex-col gap-[30px] lg:hidden">
          <LogoBlock />
          <div {...km("MobileDividerEl")} className="h-px w-full bg-card/10" />
          <div {...km("FooterNavRegionEl")} className="flex w-full flex-col gap-[24px]">
            <div {...km("NavMobileTwoColEl")} className="flex w-full gap-[11px]">
              {[catalogue, touch].map((col) => (
                <div key={col.title} {...km("NavMobileHalfEl")} className="min-w-0 flex-1">
                  <NavCol col={col} />
                </div>
              ))}
            </div>
            <NavCol col={help} />
          </div>
          <div {...km("MobileDividerEl")} className="h-px w-full bg-card/10" />
          <div {...km("SocialsSectionEl")} className="flex flex-col gap-[20px]">
            <SocialsRow />
          </div>
        </div>
        <div {...km("WatermarkBandEl")} className="relative flex flex-col gap-[20px] lg:hidden">
          <div {...km("FooterMetaEl")} className="flex flex-col items-start gap-[12px]">
            <Copyright />
            <LegalAndCin />
          </div>
          <div {...km("WatermarkMarkEl")} aria-hidden="true" className="pointer-events-none z-[4] w-full">
            <div {...km("WatermarkInnerEl")} className="flex w-full flex-col items-start gap-[24px] overflow-hidden">
              <div {...km("WatermarkTextEl")} className="max-w-[280px] text-left font-display text-[80px] font-semibold leading-[80px] text-sand/10">
                {brand.footerTagline}
              </div>
            </div>
          </div>
        </div>
        <span {...km("MobileSunWrapperEl")} aria-hidden="true" className="absolute bottom-[20px] right-[-10px] inline-flex opacity-10 lg:hidden">
          <span className="flex">
            <Image src={imageUrl(footer.mobileSun, 100, 100)} alt="" width={100} height={100} unoptimized className="size-[100px] max-w-none" />
          </span>
        </span>
      </div>
    </footer>
  );
}

function WatermarkSun() {
  return (
    <span {...kd("WatermarkSunEl")} className="inline-flex shrink-0 p-[4px] opacity-10">
      <Image src={imageUrl(footer.watermarkSun, 108, 108)} alt="" width={108} height={108} unoptimized className="block h-[108px] w-auto max-w-none" />
    </span>
  );
}
