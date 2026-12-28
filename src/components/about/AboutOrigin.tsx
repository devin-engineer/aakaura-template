import { AboutMedia, type AboutMediaItem } from "@/components/about/AboutMedia";
import { k } from "@/lib/parity";
import aboutPage from "@/data/pages/about.json";
import content from "@/data/content.json";

type Row = { layout: "squares" | "split"; media: AboutMediaItem[] };

const ROWS = aboutPage.origin.rows as Row[];
const STORY = content.about.story;

const SQ = "shrink-0 overflow-hidden rounded-[20px] bg-ink/20";
const SQ_D = `w-[min(100%,22.890625vw)] ${SQ}`;
const WIDE_D = `w-[min(100%,47.03125vw)] ${SQ}`;

function MediaCollageDesktop({ row }: { row: Row }) {
  const [a, b, c] = row.media;
  return (
    <div {...k("AboutUsOriginStoryDesktop.TimelineCollageEl")} className="flex max-w-full flex-none flex-col gap-[1.25vw] w-[min(100%,47.03125vw)]">
      {row.layout === "squares" ? (
        <>
          <div {...k("AboutUsOriginStoryDesktop.TimelineSquaresEl")} className="flex w-full items-stretch justify-between gap-x-[1.25vw]">
            <div {...k("AboutUsOriginStoryDesktop.TimelineSquareEl")} className={`aspect-square ${SQ_D}`}>
              <AboutMedia media={a} sizes="(min-width:1024px) 24vw, 50vw" />
            </div>
            <div {...k("AboutUsOriginStoryDesktop.TimelineSquareEl")} className={`aspect-square ${SQ_D}`}>
              <AboutMedia media={b} sizes="(min-width:1024px) 24vw, 50vw" />
            </div>
          </div>
          <div {...k("AboutUsOriginStoryDesktop.TimelineWideEl")} className={`aspect-[602/293] ${WIDE_D}`}>
            <AboutMedia media={c} sizes="(min-width:1024px) 48vw, 100vw" />
          </div>
        </>
      ) : (
        <div {...k("AboutUsOriginStoryDesktop.TimelineSplitEl")} className="flex w-full items-stretch justify-between gap-x-[1.25vw]">
          <div {...k("AboutUsOriginStoryDesktop.TimelineTallEl")} className={`aspect-[293/602] ${SQ_D}`}>
            <AboutMedia media={a} sizes="(min-width:1024px) 24vw, 50vw" />
          </div>
          <div {...k("AboutUsOriginStoryDesktop.TimelineStackEl")} className="flex min-w-0 flex-1 flex-col gap-[1.25vw]">
            <div {...k("AboutUsOriginStoryDesktop.TimelineSquareEl")} className={`w-full aspect-square ${SQ}`}>
              <AboutMedia media={b} sizes="(min-width:1024px) 24vw, 50vw" />
            </div>
            <div {...k("AboutUsOriginStoryDesktop.TimelineSquareEl")} className={`w-full aspect-square ${SQ}`}>
              <AboutMedia media={c} sizes="(min-width:1024px) 24vw, 50vw" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MediaCollageMobile({ row }: { row: Row }) {
  const [a, b, c] = row.media;
  const sq = "min-w-0 flex-1 overflow-hidden rounded-[12px] bg-ink/20";
  return (
    <div {...k("AboutUsOriginStoryMobile.TimelineCollageEl")} className="flex aspect-square w-full flex-col gap-[10px]">
      {row.layout === "squares" ? (
        <>
          <div {...k("AboutUsOriginStoryMobile.TimelineSquaresEl")} className="flex gap-[10px]">
            <div {...k("AboutUsOriginStoryMobile.TimelineSquareEl")} className={`aspect-square ${sq}`}>
              <AboutMedia media={a} sizes="(min-width:1024px) 1px, 42vw" />
            </div>
            <div {...k("AboutUsOriginStoryMobile.TimelineSquareEl")} className={`aspect-square ${sq}`}>
              <AboutMedia media={b} sizes="(min-width:1024px) 1px, 42vw" />
            </div>
          </div>
          <div {...k("AboutUsOriginStoryMobile.TimelineWideEl")} className="aspect-[330/160] w-full overflow-hidden rounded-[12px] bg-ink/20">
            <AboutMedia media={c} sizes="(min-width:1024px) 1px, 84vw" />
          </div>
        </>
      ) : (
        <div {...k("AboutUsOriginStoryMobile.TimelineSplitEl")} className="flex min-h-0 w-full flex-1 items-stretch gap-[10px]">
          <div {...k("AboutUsOriginStoryMobile.TimelineTallEl")} className={sq}>
            <AboutMedia media={a} sizes="(min-width:1024px) 1px, 42vw" />
          </div>
          <div {...k("AboutUsOriginStoryMobile.TimelineStackEl")} className="flex min-w-0 flex-1 flex-col gap-[10px]">
            <div {...k("AboutUsOriginStoryMobile.TimelineSquareEl")} className={`aspect-square ${sq}`}>
              <AboutMedia media={b} sizes="(min-width:1024px) 1px, 42vw" />
            </div>
            <div {...k("AboutUsOriginStoryMobile.TimelineSquareEl")} className={`aspect-square ${sq}`}>
              <AboutMedia media={c} sizes="(min-width:1024px) 1px, 42vw" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Milestone body: Aakaura copy plus a labelled filler of the reference length (the last row carries the italic word KSHM has). */
function StoryBody({ i }: { i: number }) {
  const [lead, em, tail] = aboutPage.origin.storyFill[i] ?? [];
  return (
    <>
      {STORY[i]?.p} {lead}
      {em && (
        <>
          {" "}
          <i>{em}</i> {tail}
        </>
      )}
    </>
  );
}

/** Milestone title split over two lines like the reference (first word, then the rest). */
function StoryTitle({ i }: { i: number }) {
  const [first, ...rest] = (STORY[i]?.h ?? "").split(" ");
  return (
    <>
      {first}
      <br />
      {rest.join(" ")}
    </>
  );
}

/** KSHM AboutUsOriginStory: intro + alternating timeline rows (desktop) and a snap track of cards (mobile). */
export function AboutOrigin() {
  const { origin } = aboutPage;
  const title = (
    <>
      {origin.title[0]}
      <br />
      {origin.title[1]}
    </>
  );
  return (
    <>
      <section {...k("AboutUsOriginStoryDesktop.OriginRootEl")} aria-label={origin.label} className="hidden w-full flex-col gap-[40px] p-[40px_30px] lg:flex">
        <div {...k("AboutUsOriginStoryDesktop.OriginIntroEl")} className="mx-auto flex max-w-[808px] flex-col items-center gap-[12px] text-center">
          <h2 {...k("AboutUsOriginStoryDesktop.OriginIntroTitleEl")} className="m-0 text-[clamp(26px,4vw,40px)] font-[450] leading-[1.2] text-ink">{title}</h2>
          <p {...k("AboutUsOriginStoryDesktop.OriginIntroBodyEl")} className="m-0 text-[18px] leading-[1.35] text-muted">{origin.body}</p>
        </div>
        <div {...k("AboutUsOriginStoryDesktop.TimelineListEl")} className="flex flex-col gap-[1.25vw]">
          {ROWS.map((row, i) => (
            <div key={i} {...k("AboutUsOriginStoryDesktop.TimelineRowEl")} className={`flex items-stretch gap-x-[1.25vw] ${i % 2 === 1 ? "flex-row-reverse" : ""}`}>
              <MediaCollageDesktop row={row} />
              <div {...k("AboutUsOriginStoryDesktop.TimelineCardEl")} className="flex min-w-0 flex-1 items-center justify-center rounded-[20px] border border-line p-[40px]">
                <div {...k("AboutUsOriginStoryDesktop.TimelineCardInnerEl")} className="flex max-w-[482px] flex-col gap-[18px]">
                  <span {...k("AboutUsOriginStoryDesktop.TimelineYearEl")} className="text-[16px] font-[500] leading-[1.35] text-muted">{STORY[i]?.year}</span>
                  <h3 {...k("AboutUsOriginStoryDesktop.TimelineTitleEl")} className="m-0 text-[clamp(24px,3vw,32px)] font-[450] leading-[1.2] text-ink"><StoryTitle i={i} /></h3>
                  <p {...k("AboutUsOriginStoryDesktop.TimelineBodyEl")} className="m-0 text-[18px] leading-[1.45] text-ink"><StoryBody i={i} /></p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section {...k("AboutUsOriginStoryMobile.OriginMobileRootEl")} aria-label={origin.label} className="flex w-full flex-col items-start gap-[32px] p-[30px_0] lg:hidden">
        <div {...k("AboutUsOriginStoryMobile.OriginMobileIntroEl")} className="flex flex-col items-center gap-[12px] px-[20px] text-center">
          <h2 {...k("AboutUsOriginStoryMobile.OriginMobileTitleEl")} className="m-0 max-w-[280px] text-[32px] font-normal leading-[1.2] text-ink">{title}</h2>
          <p {...k("AboutUsOriginStoryMobile.OriginMobileBodyEl")} className="m-0 text-[16px] leading-[1.35] text-muted">{origin.body}</p>
        </div>
        <div {...k("AboutUsOriginStoryMobile.TimelineTrackEl")} className="no-scrollbar flex w-full min-w-0 snap-x snap-mandatory items-stretch gap-[16px] overflow-x-auto scroll-pl-[20px] px-[20px] pb-[4px]">
          {ROWS.map((row, i) => (
            <article key={i} {...k("AboutUsOriginStoryMobile.TimelineCardEl")} className="flex w-[330px] max-w-[84vw] flex-none snap-start flex-col items-stretch gap-[10px]">
              <MediaCollageMobile row={row} />
              <div {...k("AboutUsOriginStoryMobile.TimelineTextCardEl")} className="flex min-h-0 flex-1 flex-col gap-[8px] overflow-hidden rounded-[20px] border border-line p-[30px_20px]">
                <span {...k("AboutUsOriginStoryMobile.TimelineYearEl")} className="text-[14px] font-[500] leading-[1.35] text-muted">{STORY[i]?.year}</span>
                <div {...k("AboutUsOriginStoryMobile.TimelineTextGroupEl")} className="flex flex-col gap-[12px]">
                  <h3 {...k("AboutUsOriginStoryMobile.TimelineCardTitleEl")} className="m-0 text-[28px] font-normal leading-[1.2] text-ink"><StoryTitle i={i} /></h3>
                  <p {...k("AboutUsOriginStoryMobile.TimelineCardBodyEl")} className="m-0 text-[16px] leading-[1.45] text-ink"><StoryBody i={i} /></p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
