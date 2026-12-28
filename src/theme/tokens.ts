/**
 * Brand theme: the ONE file to edit to re-skin the template.
 * Tailwind reads `colors`, `fonts`, `radius`, `shadow`, `motion`, `layout` from here
 * (tailwind.config.ts), and components read `brand` for copy-level identity.
 */

export const brand = {
  name: "Aakaura",
  mark: "आ♡",
  tagline: "आकार to your aura",
  eyebrow: "Hand-shaped in India",
  footerTagline: "आकार to your aura.",
  legalName: "Aakaura", // TODO: registered company name
  cin: null as string | null, // TODO: CIN, shown in footer legal row when set
  instagramHandle: "@aakaura.in",
  social: {
    instagram: "https://www.instagram.com/aakaura.in",
    youtube: "https://www.youtube.com/@TheAakauraStudio",
    x: "https://x.com/_Aakaura_",
    linktree: "https://linktr.ee/aakaura0508",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3100",
  currency: "INR",
  locale: "en-IN",
} as const;

/** Raw palette. Semantic roles below map onto these. */
export const palette = {
  ink: "#27190B",
  gold: "#BD9958",
  sand: "#F5E6D3",
  cream: "#FFE5B6",
  paper: "#FFFBF5",
  white: "#FFFFFF",
} as const;

/** Semantic colour roles used by components (never use raw hex in components). */
export const colors = {
  ink: palette.ink, // primary text, dark blocks
  accent: palette.gold, // CTAs, active states, accent words
  "accent-ink": palette.ink, // text on accent
  surface: palette.paper, // page background
  card: palette.white, // product cards, drawers
  sand: palette.sand, // tinted sections, footer outer
  cream: palette.cream, // highlights, hero placeholder tint
  muted: "rgba(39, 25, 11, 0.6)",
  line: "rgba(39, 25, 11, 0.1)",
  hairline: "rgba(39, 25, 11, 0.06)",
  scrim: "rgba(39, 25, 11, 0.45)",
  "scrim-strong": "rgba(39, 25, 11, 0.8)",
  success: "#4E6B2F",
  danger: "#9A2A1C",
} as const;

/** Badge presets: listing data references these by key. */
export const badgeStyles = {
  new: { bg: palette.cream, fg: palette.ink },
  limited: { bg: palette.ink, fg: palette.cream },
  firstTime: { bg: palette.gold, fg: palette.ink },
  restocked: { bg: palette.sand, fg: palette.ink },
  gift: { bg: "#E9D3C2", fg: palette.ink },
} as const;

/** Gradient inks for the two highlighted nav links (KSHM: sale and drops labels). */
export const gradients = {
  "nav-ember": `linear-gradient(90deg, ${colors.danger}, ${palette.gold})`,
  "nav-gold": "linear-gradient(90deg, #BD9958, #7A5B1E)",
} as const;

export const fonts = {
  /** next/font variables set in app/layout.tsx */
  display: ["var(--font-display)", "Cormorant Garamond", "Georgia", "serif"],
  sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
} as const;

export const radius = {
  img: "6px",
  chip: "8px",
  card: "12px",
  panel: "20px",
  hero: "26px",
  section: "40px",
} as const;

export const shadow = {
  drawer: "0 0 24px rgba(39, 25, 11, 0.12)",
  bar: "0 6px 24px rgba(39, 25, 11, 0.08)",
} as const;

export const motion = {
  /** header hide/show on scroll */
  header: { duration: "420ms", easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
  /** drawers and side panels */
  drawer: { duration: "400ms", easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)" },
  overlay: { duration: "350ms", easing: "ease" },
  ui: { duration: "200ms", easing: "ease" },
} as const;

export const layout = {
  gutterMobile: "20px",
  gutterDesktop: "30px",
  maxContent: "1440px",
  prose: "840px",
  tickerHeight: "32px",
  headerHeight: "68px",
} as const;

export const tokens = { brand, palette, colors, badgeStyles, gradients, fonts, radius, shadow, motion, layout };
export default tokens;
