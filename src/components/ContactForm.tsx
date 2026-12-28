"use client";

import { useState, type FormEvent } from "react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import contact from "@/data/pages/contact.json";
import { k } from "@/lib/parity";

const D = "ContactUsPage-desktop.ContactUsDesktop";
const M = "ContactUsPage-mobile.ContactUsMobile";
const S = "ContactUsForm-shared";

const floatingLabel = "pointer-events-none absolute left-[20px] z-[1] flex items-center bg-surface px-[6px] text-[12px] font-[400] leading-[16.2px] text-muted";
const inputBox = "absolute inset-x-0 top-[10px] flex h-[48px] items-center rounded-[24px] border border-line bg-surface px-[20px] focus-within:border-ink/50";
const inputEl = "min-w-0 flex-1 bg-transparent text-[16px] font-[400] leading-[21.6px] text-ink outline-none";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * KSHM contact form: social gate, floating-label fields, message hint row and submit.
 * Validates locally and never submits anywhere (wire `onSubmit` to the real support endpoint later).
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ kind: "error" | "sent"; text: string } | null>(null);

  const phoneOk = /^\d{10}$/.test(phone.trim());
  const valid = name.trim().length > 0 && EMAIL.test(email.trim()) && phoneOk && message.trim().split(/\s+/).filter(Boolean).length >= 3;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!valid) {
      setStatus({ kind: "error", text: "Please fill name, a valid email, a 10-digit phone and at least 3 words." });
      return;
    }
    setStatus({ kind: "sent", text: "Thanks! (Template: message not sent anywhere yet.)" });
  };

  return (
    <div {...k(`${D}FormColEl|${M}FormColEl`)} className="flex w-full flex-col gap-[24px] lg:w-[428px] lg:shrink-0 lg:grow-0">
    <form noValidate onSubmit={submit}>
      <div {...k(`${D}FormFieldsEl|${M}FormFieldsEl`)} className="flex flex-col gap-[16px]">
        <div {...k(`${S}.ContactFormSocialGateEl`)} className="flex flex-col gap-[12px]">
          <div {...k(`${S}.ContactFormSocialRowEl`)} className="flex items-center justify-center gap-[12px]">
            {contact.social.map((s) => (
              <a
                key={s.network}
                {...k(`${S}.ContactFormSocialLinkEl`)}
                aria-label={s.network}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-[36px] items-center justify-center rounded-[18px] border border-line p-[8px] text-[16px] leading-normal text-ink"
              >
                {s.network === "whatsapp" ? <WhatsAppIcon size={20} className="shrink-0" /> : <InstagramIcon size={20} className="shrink-0" />}
              </a>
            ))}
          </div>
          <div {...k(`${S}.ContactFormOrDividerEl`)} className="flex items-center gap-[12px]">
            <span {...k(`${S}.ContactFormOrLineEl`)} className="h-px flex-1 bg-line" />
            <span {...k(`${S}.ContactFormOrTextEl`)} className="text-[14px] leading-[18.9px] text-muted">
              Or
            </span>
            <span {...k(`${S}.ContactFormOrLineEl`)} className="h-px flex-1 bg-line" />
          </div>
        </div>

        <div {...k(`${S}.ContactFormFieldBlockEl`)} className="flex flex-col gap-[4px]">
          <div {...k(`${D}FieldWrapEl|${M}FieldWrapEl`)} className="relative h-[58px] shrink-0">
            <label {...k(`${D}FloatingLabelEl|${M}FloatingLabelEl`)} htmlFor="contact-name" className={`${floatingLabel} top-[2px] justify-center whitespace-nowrap`}>
              Name*
            </label>
            <div {...k(`${D}InputBoxEl|${M}InputBoxEl`)} className={inputBox}>
              <input {...k(`${D}InputEl|${M}InputEl`)} id="contact-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputEl} />
            </div>
          </div>
        </div>

        <div {...k(`${S}.ContactFormFieldBlockEl`)} className="flex flex-col gap-[4px]">
          <div {...k(`${D}FieldWrapEl|${M}FieldWrapEl`)} className="relative h-[58px] shrink-0">
            <label {...k(`${D}FloatingLabelEl|${M}FloatingLabelEl`)} htmlFor="contact-email" className={`${floatingLabel} top-[2px] justify-center whitespace-nowrap`}>
              Email*
            </label>
            <div {...k(`${D}InputBoxEl|${M}InputBoxEl`)} className={inputBox}>
              <input
                {...k(`${D}InputEl|${M}InputEl`)}
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputEl}
              />
            </div>
          </div>
        </div>

        <div {...k(`${S}.ContactFormFieldBlockEl`)} className="flex flex-col gap-[4px]">
          <div {...k(`${D}FieldWrapEl|${M}FieldWrapEl`)} className="relative h-[58px] shrink-0">
            <label {...k(`${D}FloatingLabelEl|${M}FloatingLabelEl`)} htmlFor="contact-phone" className={`${floatingLabel} top-[2px] justify-center whitespace-nowrap`}>
              Phone*
            </label>
            <div {...k(`${D}InputBoxEl|${M}InputBoxEl`)} className={inputBox}>
              <input
                {...k(`${D}InputEl|${M}InputEl`)}
                id="contact-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputEl}
              />
              <button
                {...k(`${S}.ContactPhoneVerifyBtnEl`)}
                type="button"
                disabled={!phoneOk}
                className="ml-[8px] shrink-0 grow-0 whitespace-nowrap text-center text-[13px] font-[600] leading-[15.6px] text-ink disabled:cursor-default disabled:opacity-45"
              >
                Verify
              </button>
            </div>
          </div>
        </div>

        <div {...k(`${D}MessageWrapEl|${M}MessageWrapEl`)} className="flex flex-col gap-[12px]">
          <div {...k(`${D}MessageFieldEl|${M}MessageFieldEl`)} className="relative h-[156px]">
            <label {...k(`${D}MessageLabelEl|${M}MessageLabelEl`)} htmlFor="contact-message" className={`${floatingLabel} top-0`}>
              Message*
            </label>
            <div {...k(`${D}TextareaBoxEl|${M}TextareaBoxEl`)} className="absolute inset-x-0 top-[8px] h-[148px] rounded-[12px] border border-line bg-surface px-[20px] py-[16px] focus-within:border-ink/50">
              <textarea
                {...k(`${D}TextareaEl|${M}TextareaEl`)}
                id="contact-message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="h-full w-full resize-none bg-transparent text-[16px] font-[400] leading-[21.6px] text-ink outline-none"
              />
            </div>
          </div>
          <div {...k(`${D}HintRowEl|${M}HintRowEl`)} className="flex min-h-[16px] items-center justify-between gap-[12px]">
            <span aria-live="polite" className={`text-[12px] leading-[16.2px] ${status?.kind === "error" ? "text-danger" : "text-success"}`}>
              {status?.text}
            </span>
            <span {...k(`${D}HintEl|${M}HintEl`)} className="text-[12px] leading-[16.2px] text-muted">
              Minimum 3 words
            </span>
          </div>
        </div>
      </div>

      <button
        {...k(`${D}SubmitEl|${M}SubmitEl`)}
        type="submit"
        disabled={!valid}
        className="mt-[24px] flex h-[48px] w-full items-center justify-center rounded-[24px] bg-ink p-[10px] text-center text-[16px] font-[500] leading-[19.2px] text-surface disabled:cursor-default disabled:opacity-60"
      >
        Send Message
      </button>
    </form>
    </div>
  );
}
