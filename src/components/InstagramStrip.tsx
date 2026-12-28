import Image from "next/image";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import { brand } from "@/theme/tokens";
import footer from "@/data/footer.json";

const kk = (name: string) => k(`FooterDesktop.${name}|FooterMobile.${name}`);

/** Tilt, drop, overlap and stacking of each polaroid; the pattern repeats every five frames. */
const frameStyles = [
  "z-[5] -rotate-2 lg:-rotate-[4deg]",
  "z-[4] ml-[-22px] translate-y-[6px] rotate-2 lg:ml-[-36px] lg:translate-y-[12px] lg:rotate-[4deg]",
  "z-[2] ml-[-20px] translate-y-[3px] rotate-2 lg:ml-[-34px] lg:translate-y-[1px] lg:rotate-3",
  "z-[3] ml-[-22px] translate-y-[8px] -rotate-3 lg:ml-[-36px] lg:translate-y-[16px] lg:-rotate-6",
  "z-[1] ml-[-20px] translate-y-[4px] rotate-2 lg:ml-[-32px] lg:translate-y-[3px] lg:rotate-[5deg]",
];

/** "We're on the Gram" band: copy + Follow Us, and a row of overlapping polaroid frames. */
export function InstagramStrip() {
  return (
    <div
      {...kk("InstagramStripEl")}
      className="relative z-0 isolate flex flex-col items-center gap-[38px] pb-[4px] lg:z-auto lg:isolation-auto lg:flex-row lg:justify-between lg:gap-[32px] lg:pb-0"
    >
      <div
        {...kk("InstagramCopyEl")}
        className="flex w-full shrink-0 flex-col items-center gap-[24px] px-[20px] max-lg:max-w-full max-lg:text-center lg:max-w-[350px] lg:items-start lg:px-0"
      >
        <div {...kk("InstagramTextGroupEl")} className="flex flex-col items-center gap-[8px] self-stretch lg:items-start">
          <h2 {...kk("InstagramHeadingEl")} className="max-w-[320px] text-[26px] font-[450] leading-[31.2px] text-ink lg:max-w-none lg:text-[32px] lg:leading-[38.4px]">
            {footer.instagram.heading}
          </h2>
          <p {...kk("InstagramSubEl")} className="max-w-[320px] text-[16px] leading-[21.6px] text-ink lg:max-w-none lg:text-[18px] lg:leading-[24.3px]">
            {footer.instagram.sub}
          </p>
        </div>
        <a
          {...kk("FollowUsLinkEl")}
          href={brand.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[46px] min-h-[46px] min-w-[128px] items-center justify-center gap-[10px] rounded-[24px] border border-ink p-[10px_22px] text-[16px] font-[450] leading-[19.2px] text-ink transition-[opacity,background] duration-200 ease-[ease] hover:bg-ink/[.04] lg:h-[48px] lg:min-h-[48px] lg:px-[24px] lg:text-[18px] lg:leading-[21.6px]"
        >
          {footer.instagram.cta}
        </a>
      </div>
      <div
        {...kk("PolaroidRowEl")}
        className="no-scrollbar relative mb-[-60px] mt-[4px] flex w-full shrink-0 flex-nowrap items-end justify-start self-stretch overflow-x-auto overflow-y-hidden overscroll-x-contain px-[20px] [--card-size:clamp(100px,32vw,136px)] lg:z-[1] lg:mb-[-64px] lg:mt-[-8px] lg:w-auto lg:max-w-[min(52vw,720px)] lg:justify-end lg:self-auto lg:overflow-visible lg:pl-0 lg:pr-[10px] lg:[--card-size:clamp(136px,11.5vw,160px)]"
      >
        {footer.polaroids.map((img, i) => (
          <div
            key={img.id}
            {...kk("PolaroidFrameEl")}
            className={`size-[var(--card-size)] shrink-0 rounded-[5px] border border-card/95 bg-card p-[3px] shadow-[0_4px_14px_rgba(0,0,0,.1),0_1px_2px_rgba(0,0,0,.06)] lg:rounded-[6px] lg:p-[4px] lg:shadow-[0_6px_20px_rgba(0,0,0,.12),0_1px_3px_rgba(0,0,0,.08)] ${frameStyles[i % frameStyles.length]}`}
          >
            <div {...kk("PolaroidImgEl")} className="size-full overflow-hidden rounded-[2px] bg-ink/[.08] lg:rounded-[3px]">
              <Image
                src={imageUrl(img, 400, 688)}
                alt=""
                width={400}
                height={688}
                sizes="160px"
                className="block h-[155%] w-full max-w-none -translate-y-[14%] object-cover object-[center_32%] lg:h-[172%] lg:-translate-y-[18%] lg:object-[center_28%]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
