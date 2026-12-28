import Image from "next/image";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import { brand } from "@/theme/tokens";
import aboutPage from "@/data/pages/about.json";

const CELLS = aboutPage.people.cells;
const WORDS = aboutPage.people.words;

function Cell({ value, variant }: { value: string; variant: "desktop" | "mobile" }) {
  const d = variant === "desktop";
  if (value.startsWith("word:")) {
    const word = WORDS[Number(value.slice(5))];
    return (
      <div
        {...k(d ? "AboutUsPeopleGridDesktop.PeopleWordCellEl" : "AboutUsPeopleGridMobile.PeopleMobileWordCellEl")}
        className={`${word.length > 2 ? "[grid-column:span_2]" : "[grid-column:span_1]"} flex items-center justify-center whitespace-nowrap font-[450] leading-[1.2] text-ink opacity-60 ${d ? "text-[clamp(40px,8vw,100px)]" : "text-[100px]"}`}
      >
        {word}
      </div>
    );
  }
  if (value === "logo") {
    return (
      <div {...k(d ? "AboutUsPeopleGridDesktop.PeopleLogoCellEl" : "AboutUsPeopleGridMobile.PeopleMobileLogoCellEl")} className="flex items-center justify-center [grid-column:span_2]">
        <span className={`whitespace-nowrap font-display font-normal text-ink ${d ? "text-[100px] leading-[100px]" : "text-[72px] leading-[97px]"}`}>{brand.name}</span>
      </div>
    );
  }
  return (
    <div {...k(d ? "AboutUsPeopleGridDesktop.PeopleImageCellEl" : "AboutUsPeopleGridMobile.PeopleMobileImageCellEl")} className={`overflow-hidden rounded-[12px] bg-ink/20 [grid-column:span_1] ${d ? "aspect-square" : ""}`}>
      {value && <Image src={imageUrl({ id: value }, 500, 500)} alt="" width={500} height={500} sizes={d ? "16vw" : "190px"} className="size-full max-w-none object-cover" />}
    </div>
  );
}

/** KSHM AboutUsPeopleGrid: a 6-column photo/word mosaic (scrolling track on mobile). */
export function AboutPeople() {
  const { people } = aboutPage;
  return (
    <>
      <section {...k("AboutUsPeopleGridDesktop.PeopleRootEl")} aria-label={people.words.join(" ")} className="hidden w-full p-[40px_30px] lg:block">
        <div {...k("AboutUsPeopleGridDesktop.PeopleGridEl")} className="grid grid-cols-6 gap-[16px]">
          {CELLS.map((value, i) => (
            <Cell key={i} value={value} variant="desktop" />
          ))}
        </div>
      </section>
      <section {...k("AboutUsPeopleGridMobile.PeopleMobileRootEl")} aria-label={people.words.join(" ")} className="block w-full p-[40px_0] lg:hidden">
        <div {...k("AboutUsPeopleGridMobile.PeopleScrollEl")} className="no-scrollbar overflow-x-auto px-[20px] pb-[4px]">
          <div {...k("AboutUsPeopleGridMobile.PeopleMobileGridEl")} className="grid w-max grid-cols-[repeat(6,190px)] auto-rows-[190px] gap-[16px]">
            {CELLS.map((value, i) => (
              <Cell key={i} value={value} variant="mobile" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
