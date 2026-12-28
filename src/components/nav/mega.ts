import nav from "@/data/nav.json";
import type { Chakra, Collection, ImageRef } from "@/lib/types";

/** One destination of a mega menu: a picture card on desktop, a card or plain link in the mobile menu. */
export type MegaEntry = {
  href: string;
  /** desktop card: small line above the title, and the title */
  kicker: string;
  title: string;
  /** mobile card: bold lead word(s), lighter rest, and the line below */
  lead: string;
  rest: string;
  sub: string;
  image: ImageRef;
  mobileImage?: ImageRef;
  isNew: boolean;
};

export type MegaRailRow = { href: string; label: string; image: ImageRef };

export type MegaMenuData = {
  id: "chakra" | "collections";
  label: string;
  /** heading of the card group in the mobile menu */
  group: string;
  entries: MegaEntry[];
  railHeading: string;
  rail: MegaRailRow[];
};

const CARDS = 5;

/** KSHM's Women / Men menus re-expressed as "Shop by Chakra" / "Collections". */
export function buildMenus(chakras: Chakra[], collections: Collection[]): MegaMenuData[] {
  const { chakra, collections: coll } = nav.mega;
  const chakraHref = (slug: string) => `/collections?chakra=${slug}`;
  const short = (name: string) => name.replace(/ Chakra$/, "");
  return [
    {
      id: "chakra",
      label: chakra.label,
      group: chakra.group,
      entries: chakras.slice(0, CARDS).map((c, i) => ({
        href: chakraHref(c.slug),
        kicker: c.sanskrit,
        title: c.name,
        lead: short(c.name),
        rest: "Chakra",
        sub: c.sanskrit,
        image: chakra.cardImages[i],
        mobileImage: chakra.mobileCardImages[i],
        isNew: i === chakra.newIndex,
      })),
      railHeading: chakra.railHeading,
      rail: [...chakras.slice(CARDS).map((c) => ({ href: chakraHref(c.slug), label: short(c.name) })), { href: "/collections", label: "All Seven" }]
        .slice(0, chakra.railImages.length)
        .map((r, i) => ({ ...r, image: chakra.railImages[i] })),
    },
    {
      id: "collections",
      label: coll.label,
      group: coll.group,
      entries: collections.slice(0, CARDS).map((c, i) => ({
        href: `/collections/${c.slug}`,
        kicker: c.category,
        title: c.name,
        lead: c.name,
        rest: c.category,
        sub: c.descriptor,
        image: coll.cardImages[i],
        mobileImage: coll.mobileCardImages[i],
        isNew: i === coll.newIndex,
      })),
      railHeading: coll.railHeading,
      rail: collections
        .slice(CARDS, CARDS + coll.railImages.length)
        .map((c, i) => ({ href: `/collections/${c.slug}`, label: c.name, image: coll.railImages[i] })),
    },
  ];
}
