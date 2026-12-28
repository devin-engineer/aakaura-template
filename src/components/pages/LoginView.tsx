"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@/components/icons";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import { brand } from "@/theme/tokens";

const PROMO = {
  desktop: "https://d116dz6qy5a9nd.cloudfront.net/uploads/715f776b-b15b-4823-9c61-741e42acd4ba.webp",
  mobile: "https://d116dz6qy5a9nd.cloudfront.net/uploads/b588f7e8-c4c3-491d-b9c6-2ee1cabbf8c0.webp",
};

/** Simple inline tricolour (the reference loads flagcdn.com; the template must not). */
function Flag() {
  return (
    <svg width="20" height="15" viewBox="0 0 20 15" aria-hidden="true" focusable="false" className="shrink-0 overflow-hidden rounded-[2px]">
      <rect width="20" height="5" fill="#FF9933" />
      <rect y="5" width="20" height="5" fill="#FFFFFF" />
      <rect y="10" width="20" height="5" fill="#138808" />
      <circle cx="10" cy="7.5" r="1.9" fill="none" stroke="#000080" strokeWidth="0.5" />
    </svg>
  );
}

function Promo({ vp }: { vp: "desktop" | "mobile" }) {
  const isD = vp === "desktop";
  return (
    <div
      {...k(isD ? "LoginPageDesktop.PromoCardDesktopEl" : "LoginPageMobile.PromoCardMobileEl")}
      className={
        isD
          ? "relative aspect-[602/556] w-[47.0313vw] flex-[0_0_47.0313vw] self-center overflow-hidden rounded-[20px_0px] bg-sand"
          : "relative m-[60px_20px_40px] aspect-square flex-[0_0_auto] overflow-hidden rounded-[20px_0px] bg-sand"
      }
    >
      <Image
        {...k("page.PromoImageEl")}
        src={imageUrl({ id: PROMO[vp] }, 900, 800)}
        alt=""
        fill
        sizes={isD ? "47vw" : "350px"}
        className="min-h-full object-cover object-[50%_100%]"
      />
      <div {...k("page.PromoGradientEl")} className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-ink/40" />
      <div
        {...k(isD ? "LoginPageDesktop.PromoTextDesktopEl" : "LoginPageMobile.PromoTextMobileEl")}
        className={`absolute flex flex-col gap-[4px] ${isD ? "inset-x-[30px] bottom-[30px]" : "inset-x-[20px] bottom-[20px]"}`}
      >
        <p
          {...k(isD ? "LoginPageDesktop.PromoSubtitleDesktopEl" : "LoginPageMobile.PromoSubtitleMobileEl")}
          className={`font-[500] text-cream ${isD ? "text-[28px] leading-[33.6px]" : "text-[20px] leading-[24px]"}`}
        >
          New to {brand.name}?
        </p>
        <p
          {...k(isD ? "LoginPageDesktop.PromoHeadingDesktopEl" : "LoginPageMobile.PromoHeadingMobileEl")}
          className={`font-[500] text-cream ${isD ? "text-[64px] leading-[76.8px]" : "text-[40px] leading-[48px]"}`}
        >
          TODO% OFF
        </p>
        <p
          {...k(isD ? "LoginPageDesktop.PromoDescDesktopEl" : "LoginPageMobile.PromoDescMobileEl")}
          className={`font-[450] text-cream ${isD ? "text-[20px] leading-[24px]" : "text-[16px] leading-[19.2px]"}`}
        >
          PLACEHOLDER: on your first order
        </p>
      </div>
    </div>
  );
}

function FormSide({ vp }: { vp: "desktop" | "mobile" }) {
  const isD = vp === "desktop";
  const [phone, setPhone] = useState("");
  const [notify, setNotify] = useState(true);
  const [sent, setSent] = useState(false);
  const valid = /^\d{10}$/.test(phone.trim());
  return (
    <div
      {...k(isD ? "LoginPageDesktop.FormSideDesktopEl" : "LoginPageMobile.FormSideMobileEl")}
      className={
        isD
          ? "flex flex-1 flex-col items-stretch justify-start pb-0 pl-[86.4px] pr-[43.2px] pt-[100px]"
          : "flex flex-1 flex-col justify-start px-[20px] pb-[20px] pt-[60px]"
      }
    >
      <div {...k(isD ? "LoginPageDesktop.FormContentDesktopEl" : "LoginPageMobile.FormContentMobileEl")} className="flex max-w-[396px] flex-col gap-[24px] max-lg:max-w-full">
        <h1 {...k("page.LoginTitleEl")} className="font-[450] text-[24px] leading-[28.8px] text-muted">
          Login for exclusive offers!
        </h1>
        <form
          {...k("page.FormStackEl")}
          noValidate
          className="flex flex-col gap-[16px]"
          onSubmit={(e) => {
            e.preventDefault();
            if (valid) setSent(true);
          }}
        >
          <div {...k("page.AuthMethodsEl")} className="flex flex-col gap-[27px]">
            <div {...k("page.PhoneSectionEl")} className="flex flex-col gap-[16px]">
              <div {...k("page.PhoneInputGroupEl")} className="flex flex-col gap-[12px]">
                <div className="relative flex h-[48px] items-center gap-[12px] rounded-[24px] border border-line bg-card px-[16px] transition-[border-color,box-shadow] duration-200 focus-within:border-ink/50">
                  <button type="button" aria-label="Country code +91" className="flex shrink-0 grow-0 items-center gap-[6px] text-center text-[13.3333px] leading-normal text-ink">
                    <Flag />
                    <span className="text-center text-[16px] font-[400] leading-[21.6px] text-ink">+ 91</span>
                  </button>
                  <span aria-hidden="true" className="my-[10px] w-px shrink-0 self-stretch bg-line" />
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    aria-label="Mobile number"
                    placeholder="Enter mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-[16px] font-[400] leading-[21.6px] text-ink outline-none placeholder:text-muted"
                  />
                </div>
                <button
                  {...k("page.PrimaryBtnEl")}
                  type="submit"
                  disabled={!valid}
                  className="flex h-[48px] w-full items-center justify-center gap-[10px] rounded-[24px] border border-line bg-ink p-[10px_30px] text-center text-[16px] font-[450] leading-[19.2px] text-cream disabled:cursor-default disabled:opacity-50"
                >
                  Request OTP
                  <ArrowRight size={15} strokeWidth={2} />
                </button>
                <span className="sr-only" aria-live="polite">
                  {sent ? "PLACEHOLDER: OTP flow is not connected." : ""}
                </span>
              </div>
              <label {...k("page.NotifyRowEl")} className="flex items-center gap-[8px] text-[16px] font-[400] leading-normal text-ink">
                <input
                  {...k("page.CheckboxEl")}
                  type="checkbox"
                  checked={notify}
                  onChange={(e) => setNotify(e.target.checked)}
                  className="size-[20px] shrink-0 accent-ink lg:size-[16px]"
                />
                <span {...k("page.NotifyTextEl")} className="text-[12px] leading-[16.2px] text-ink">
                  Notify me about launches, offers and more.
                </span>
              </label>
            </div>
          </div>
          <p {...k("page.LegalTextEl")} className="text-[12px] font-[400] leading-[16.2px] text-muted">
            By logging in, you&apos;re agreeing to our{" "}
            <Link href="/privacy-policy" className="underline">
              Privacy Policy
            </Link>{" "}
            &amp;{" "}
            <Link href="/terms-and-conditions" className="underline">
              Terms of Service
            </Link>
          </p>
        </form>
        <div {...k("page.SSOWrapEl")}>
          <div {...k("page.KwikPassSSOContainerEl")} />
        </div>
      </div>
    </div>
  );
}

/** KSHM /login layout (OTP flow): promo image card + mobile number form. Layout only, no auth. */
export function LoginView() {
  return (
    <>
      <div
        {...k("LoginPageDesktop.LoginPageDesktopEl")}
        className="hidden min-h-[596px] items-stretch gap-0 px-[30px] pb-[40px] pt-[20px] lg:flex"
      >
        <Promo vp="desktop" />
        <FormSide vp="desktop" />
      </div>
      <div {...k("LoginPageMobile.LoginPageMobileEl")} className="flex min-h-[740px] flex-col-reverse gap-0 lg:hidden">
        <Promo vp="mobile" />
        <FormSide vp="mobile" />
      </div>
    </>
  );
}
