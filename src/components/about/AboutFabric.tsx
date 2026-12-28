import Image from "next/image";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import aboutPage from "@/data/pages/about.json";
import content from "@/data/content.json";

const SCRIM = "pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_top,rgba(0,0,0,.55)_0%,rgba(0,0,0,0)_45%)]";
const CAP_D = "relative z-[2] m-0 self-stretch px-[24px] pb-[24px] text-[16px] font-[450] leading-[1.35] text-white [text-shadow:rgba(0,0,0,0.55)_0_1px_16px]";
const BACKDROP = "absolute inset-0 z-0 after:pointer-events-none after:absolute after:inset-0 after:opacity-0 after:content-['']";
const CAP_M = "relative z-[2] m-0 self-stretch px-[24px] pb-[24px] text-[20px] font-normal leading-[1.2] text-white [text-shadow:rgba(0,0,0,0.55)_0_1px_16px]";
const CARD = "relative flex flex-col justify-end overflow-hidden rounded-[20px] bg-black";

/** KSHM AboutUsFabricPhilosophy: motif + heading column beside a wide backdrop and two square cards. */
export function AboutFabric() {
  const { fabric } = aboutPage;
  const points = content.about.philosophy;
  const body = (
    <>
      {fabric.body[0]} <i>{fabric.body[1]}</i>
      {fabric.body[2]}
    </>
  );
  return (
    <>
      <section {...k("AboutUsFabricPhilosophyDesktop.FabricRootEl")} aria-label={fabric.label} className="hidden w-full rounded-[20px] bg-ink/[0.03] p-[40px_30px] lg:block">
        <div {...k("AboutUsFabricPhilosophyDesktop.FabricLayoutEl")} className="flex items-stretch gap-[30px]">
          <div {...k("AboutUsFabricPhilosophyDesktop.FabricTextColEl")} className="flex min-w-0 flex-1 flex-col justify-between gap-[40px]">
            <Image {...k("AboutUsFabricPhilosophyDesktop.FabricMotifEl")} src={imageUrl(fabric.motif, 180, 180)} alt="" width={180} height={180} unoptimized className="size-[180px]" />
            <div {...k("AboutUsFabricPhilosophyDesktop.FabricHeadingBlockEl")} className="flex flex-col gap-[24px]">
              <h2 {...k("AboutUsFabricPhilosophyDesktop.FabricHeadingEl")} className="m-0 text-[clamp(30px,4vw,40px)] font-[450] leading-[1.2] text-ink">
                <span>{fabric.heading[0]}</span> <span className="text-accent">{fabric.heading[1]}</span>
              </h2>
              <p {...k("AboutUsFabricPhilosophyDesktop.FabricBodyEl")} className="m-0 text-[18px] leading-[1.45] text-muted">{body}</p>
            </div>
          </div>
          <div {...k("AboutUsFabricPhilosophyDesktop.FabricGridEl")} className="flex w-[min(100%,63.125vw)] max-w-full flex-none flex-col gap-[1.25vw]">
            <div {...k("AboutUsFabricPhilosophyDesktop.FabricWideCardEl")} className={`${CARD} aspect-[808/396] w-[min(100%,63.125vw)]`}>
              <div {...k("fabricWideBackdrop.FabricWideBackdropEl")} className={BACKDROP}>
                <Image src={imageUrl(fabric.wide, 1200, 600)} alt="" width={1200} height={588} sizes="(min-width:1024px) 62vw, 100vw" className="block size-full max-w-none object-cover opacity-[0.65]" />
              </div>
              <span {...k("AboutUsFabricPhilosophyDesktop.FabricScrimEl")} className={SCRIM} />
              <p {...k("AboutUsFabricPhilosophyDesktop.FabricCaptionEl")} className={CAP_D}>
                {fabric.wideCaption[0]}
                <br />
                {fabric.wideCaption[1]}
              </p>
            </div>
            <div {...k("AboutUsFabricPhilosophyDesktop.FabricRowEl")} className="flex gap-[1.25vw]">
              {fabric.squares.map((sq, i) => (
                <div key={sq.id} {...k("AboutUsFabricPhilosophyDesktop.FabricSquareCardEl")} className={`${CARD} aspect-[396/396] w-[min(100%,30.9375vw)] flex-none`}>
                  <Image src={imageUrl(sq, 700, 700)} alt="" fill sizes="(min-width:1024px) 30vw, 100vw" className="max-w-none object-cover" />
                  <span {...k("AboutUsFabricPhilosophyDesktop.FabricScrimEl")} className={SCRIM} />
                  <p {...k("AboutUsFabricPhilosophyDesktop.FabricCaptionEl")} className={CAP_D}>{points[i]?.h}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section {...k("AboutUsFabricPhilosophyMobile.FabricMobileRootEl")} aria-label={fabric.label} className="block w-full rounded-[20px] bg-ink/[0.03] p-[30px_0] lg:hidden">
        <div {...k("AboutUsFabricPhilosophyMobile.FabricMobileHeadingBlockEl")} className="mb-[30px] flex flex-col gap-[24px] px-[20px]">
          <h2 {...k("AboutUsFabricPhilosophyMobile.FabricMobileHeadingEl")} className="m-0 text-[32px] font-[450] leading-[1.2] text-ink">
            <span>{fabric.heading[0]}</span> <span className="text-accent">{fabric.heading[1]}</span>
          </h2>
          <p {...k("AboutUsFabricPhilosophyMobile.FabricMobileBodyEl")} className="m-0 text-[16px] leading-[1.45] text-muted">{body}</p>
        </div>
        <div {...k("AboutUsFabricPhilosophyMobile.FabricMobileGridEl")} className="flex flex-col gap-[16px]">
          <div {...k("AboutUsFabricPhilosophyMobile.FabricMobileWideScrollEl")} className="no-scrollbar flex w-full overflow-x-auto overflow-y-hidden px-[20px]">
            <div {...k("AboutUsFabricPhilosophyMobile.FabricMobileWideCardEl")} className={`${CARD} aspect-[714/350] h-[350px] flex-none`}>
              <div {...k("fabricWideBackdrop.FabricWideBackdropEl")} className={BACKDROP}>
                <Image src={imageUrl(fabric.wide, 900, 440)} alt="" width={900} height={441} sizes="(min-width:1024px) 1px, 180vw" className="block size-full max-w-none object-cover opacity-[0.65]" />
              </div>
              <span {...k("AboutUsFabricPhilosophyMobile.FabricMobileScrimEl")} className={SCRIM} />
              <p {...k("AboutUsFabricPhilosophyMobile.FabricMobileCaptionEl")} className={CAP_M}>
                {fabric.wideCaption[0]}
                <br />
                {fabric.wideCaption[1]}
              </p>
            </div>
          </div>
          <div {...k("AboutUsFabricPhilosophyMobile.FabricMobileSquaresWrapEl")} className="flex flex-col gap-[16px] px-[20px]">
            {fabric.squares.map((sq, i) => (
              <div key={sq.id} {...k("AboutUsFabricPhilosophyMobile.FabricMobileSquareCardEl")} className={`${CARD} aspect-square w-full`}>
                <Image src={imageUrl(sq, 700, 700)} alt="" fill sizes="(min-width:1024px) 1px, 90vw" className="max-w-none object-cover" />
                <span {...k("AboutUsFabricPhilosophyMobile.FabricMobileScrimEl")} className={SCRIM} />
                <p {...k("AboutUsFabricPhilosophyMobile.FabricMobileCaptionEl")} className={CAP_M}>{points[i]?.h}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
