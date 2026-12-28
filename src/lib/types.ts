/** Domain types. These mirror KSHM's listing/PDP shapes (see docs/KSHM-SPEC.md § Data flow)
 *  re-expressed for Aakaura, so a real API/Prisma adapter only has to satisfy these. */

export type ImageRef = {
  /** Cloudinary public id (or any key the image loader understands) */
  id: string;
  version?: string;
  /** Cloudinary gravity used for placeholder crops */
  crop?: string;
  /** optional zoom factor used to vary placeholder crops */
  zoom?: string;
};

export type BadgeKey = "new" | "limited" | "firstTime" | "restocked" | "gift";

export type SizeOption = {
  label: string;
  detailIn: string;
  detailCm: string;
  available: boolean;
  /** Shopify variant (finish + size); absent on the local JSON catalogue. */
  merchandiseId?: string;
  /** Shopify option names and values, as they appear in linked product URLs. */
  selectedOptions?: { name: string; value: string }[];
  /** Set when sizes can be priced separately; otherwise the product price applies. */
  price?: number;
};

export type Variant = {
  id: string;
  name: string; // finish / colour name
  swatch: string;
  /** Listing card images per view: [primary, shown on hover]. KSHM: male / female listing images. */
  card: { product: [ImageRef, ImageRef]; styled: [ImageRef, ImageRef] };
  /** PDP gallery per view. KSHM: male / female gallery. */
  images: { product: ImageRef[]; styled: ImageRef[] };
  sizes: SizeOption[];
};

export type Rating = { average: number; count: number } | null;

export type Product = {
  id: string;
  handle: string;
  title: string;
  collection: string;
  category: string;
  chakra: string;
  summary: string;
  materialLine: string;
  price: number;
  /** true while price is a placeholder */
  priceTodo: boolean;
  tags: BadgeKey[];
  rating: Rating;
  createdAt: string;
  popularity: number;
  bestseller: boolean;
  variants: Variant[];
  details: { title: string; body: string }[];
  features: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

/** Variant-level listing row (KSHM's `/shop-all-product-list` row shape). */
export type ListingItem = {
  key: string;
  productId: string;
  handle: string;
  variantId: string;
  title: string;
  subtitle: string; // category on rails, finish name on PLPs
  colorLabel: string;
  price: number;
  priceTodo: boolean;
  primaryImage: ImageRef;
  secondaryImage: ImageRef;
  styledImage: ImageRef;
  styledSecondaryImage: ImageRef;
  tags: BadgeKey[];
  sizes: SizeOption[];
  rating: Rating;
  href: string;
  chakra: string;
  collection: string;
  createdAt: string;
  popularity: number;
};

export type Collection = {
  slug: string;
  name: string;
  category: string;
  descriptor: string;
  layout: "standard" | "grouped";
  hero: ImageRef;
  thumb: ImageRef;
  tagline: [string, string];
  description: string;
  products?: string[];
};

export type Chakra = {
  slug: string;
  name: string;
  sanskrit: string;
  color: string;
  line: string;
};

export type Drop = {
  number: number;
  edit: string;
  status: "in-stock" | "sold-out";
  month: string;
  pieces: number;
  product: string;
  description: string;
  /** Card photo; falls back to the product's styled image. */
  image?: ImageRef;
  /** Card accent as an "r, g, b" triplet (edit tag fill and frame gradient). */
  tint?: string;
};

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "img"; image: ImageRef; alt: string };

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  excerpt: string;
  cover: ImageRef;
  body: BlogBlock[];
};

export type SortKey = "whats-new" | "popularity" | "price-desc" | "price-asc";

export type ListingQuery = {
  collection?: string;
  chakra?: string[];
  colors?: string[];
  products?: string[];
  sort?: SortKey;
  bestsellers?: boolean;
  handles?: string[];
};

export type Review = { id: string; author: string; rating: number; title: string; body: string; date: string };

export type FacetKey = "products" | "colors" | "chakra";
export type Facet = { key: FacetKey; label: string; options: { value: string; label: string }[] };
export type FilterState = Record<FacetKey, string[]>;

/** What the bag drawer needs per cart line beyond the stored line: finish swatch and the finish's sizes. */
export type CartVariantInfo = { swatch: string; sizes: SizeOption[]; image: ImageRef };
