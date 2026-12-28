/** Original line icons (24px grid, 1.5 stroke). Drawn for this template. */
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 20, children, ...rest }: P & { children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...rest}>
      {children}
    </svg>
  );
}

export const SearchIcon = (p: P) => (
  <Base {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </Base>
);
export const HeartIcon = ({ filled, ...p }: P & { filled?: boolean }) => (
  <Base {...p} fill={filled ? "currentColor" : "none"}>
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
  </Base>
);
export const BagIcon = (p: P) => (
  <Base {...p}>
    <path d="M5 8h14l-1 12H6L5 8Z" />
    <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
  </Base>
);
export const UserIcon = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="8.5" r="3.5" />
    <path d="M5 20c1.2-3.5 4-5 7-5s5.8 1.5 7 5" />
  </Base>
);
export const MenuIcon = (p: P) => (
  <Base {...p}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </Base>
);
export const CloseIcon = (p: P) => (
  <Base {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Base>
);
export const ChevronDown = (p: P) => (
  <Base {...p}>
    <path d="m6 9 6 6 6-6" />
  </Base>
);
export const ChevronRight = (p: P) => (
  <Base {...p}>
    <path d="m9 6 6 6-6 6" />
  </Base>
);
export const ChevronLeft = (p: P) => (
  <Base {...p}>
    <path d="m15 6-6 6 6 6" />
  </Base>
);
export const ArrowRight = (p: P) => (
  <Base {...p}>
    <path d="M5 12h14m-5-5 5 5-5 5" />
  </Base>
);
export const ArrowUp = (p: P) => (
  <Base {...p}>
    <path d="M12 19V5m-5 5 5-5 5 5" />
  </Base>
);
export const PlusIcon = (p: P) => (
  <Base {...p}>
    <path d="M12 5v14M5 12h14" />
  </Base>
);
export const MinusIcon = (p: P) => (
  <Base {...p}>
    <path d="M5 12h14" />
  </Base>
);
export const StarIcon = (p: P) => (
  <Base {...p} fill="currentColor" stroke="none">
    <path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8L12 3.5Z" />
  </Base>
);
export const FilterIcon = (p: P) => (
  <Base {...p}>
    <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
    <circle cx="16" cy="7" r="2" />
    <circle cx="10" cy="17" r="2" />
  </Base>
);
export const CopyIcon = (p: P) => (
  <Base {...p}>
    <rect x="8" y="8" width="11" height="11" rx="2" />
    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
  </Base>
);
export const TruckIcon = (p: P) => (
  <Base {...p}>
    <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
    <circle cx="7" cy="17.5" r="1.5" />
    <circle cx="17" cy="17.5" r="1.5" />
  </Base>
);
export const ReturnIcon = (p: P) => (
  <Base {...p}>
    <path d="M9 14 4 9l5-5" />
    <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
  </Base>
);
export const InstagramIcon = (p: P) => (
  <Base {...p}>
    <rect x="4" y="4" width="16" height="16" rx="5" />
    <circle cx="12" cy="12" r="3.5" />
    <circle cx="17" cy="7" r=".6" fill="currentColor" />
  </Base>
);
export const YoutubeIcon = (p: P) => (
  <Base {...p}>
    <rect x="3" y="6" width="18" height="12" rx="4" />
    <path d="m10.5 9.5 4 2.5-4 2.5v-5Z" fill="currentColor" />
  </Base>
);
export const XIcon = (p: P) => (
  <Base {...p}>
    <path d="M5 5l14 14M19 5 5 19" />
  </Base>
);
export const LinkIcon = (p: P) => (
  <Base {...p}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </Base>
);
export const RulerIcon = (p: P) => (
  <Base {...p}>
    <path d="M3 15 15 3l6 6L9 21z" />
    <path d="m7 11 2 2M10 8l2 2M13 5l2 2" />
  </Base>
);
export const SparkleIcon = (p: P) => (
  <Base {...p}>
    <path d="M10 3.5 11.8 9l5.2 2-5.2 2L10 18.5 8.2 13 3 11l5.2-2z" />
    <path d="M18.5 3v4M16.5 5h4M18.5 17v3M17 18.5h3" />
  </Base>
);
export const WhatsAppIcon = (p: P) => (
  <Base {...p}>
    <path d="M4 20l1.200-4.200A8 8 0 1 1 8.400 19z" />
    <path d="M9.200 8.600c-.3 2.800 3.200 6.300 6.200 6.200l.9-1.300-1.900-1-.8.8c-1-.4-1.900-1.300-2.300-2.300l.8-.8-1-1.900z" />
  </Base>
);
export const FacebookIcon = (p: P) => (
  <Base {...p}>
    <path d="M14 21v-8h3l.5-3.500H14V7.500c0-1 .5-1.500 1.600-1.500h1.900V3h-2.700c-2.500 0-4.300 1.600-4.300 4.200v2.300H8V13h2.500v8z" />
  </Base>
);
export const LinkedInIcon = (p: P) => (
  <Base {...p}>
    <rect x="3.500" y="3.500" width="17" height="17" rx="2.500" />
    <path d="M8 10.500v6M8 7.500v.1M12 16.500v-6M12 13a2.300 2.300 0 0 1 4.500 0v3.500" />
  </Base>
);
export const MailIcon = (p: P) => (
  <Base {...p}>
    <rect x="3" y="5.500" width="18" height="13" rx="2" />
    <path d="m4 7.500 8 6 8-6" />
  </Base>
);
export const PhoneIcon = (p: P) => (
  <Base {...p}>
    <path d="M6.500 3.500h3l1.500 4-2 1.500a11 11 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2 2A15.500 15.500 0 0 1 4.500 5.500a2 2 0 0 1 2-2z" />
  </Base>
);
export const ClockIcon = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="8.500" />
    <path d="M12 7.500V12l3 2" />
  </Base>
);
export const ArrowUpRight = (p: P) => (
  <Base {...p}>
    <path d="M7 17 17 7M9 7h8v8" />
  </Base>
);
export const ChevronsLeft = (p: P) => (
  <Base {...p}>
    <path d="m12 6-6 6 6 6M18 6l-6 6 6 6" />
  </Base>
);
export const ChevronsRight = (p: P) => (
  <Base {...p}>
    <path d="m6 6 6 6-6 6M12 6l6 6-6 6" />
  </Base>
);
export const CartIcon = (p: P) => (
  <Base {...p}>
    <path d="M3 4h2.5l2.2 10.5h10.8l2-7.5H6.5" />
    <circle cx="9" cy="19" r="1.4" />
    <circle cx="17" cy="19" r="1.4" />
  </Base>
);
export const LeafIcon = (p: P) => (
  <Base {...p}>
    <path d="M5 19c0-8 5-13 14-14 0 9-4.5 14-11 14-1.2 0-2.2-.1-3-.4Z" />
    <path d="M5 19c2-4 5-7 9-9" />
  </Base>
);
export const CheckCircleIcon = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.2 2.7 2.7L16 9.6" />
  </Base>
);
export const SortIcon = (p: P) => (
  <Base {...p}>
    <path d="M4 6h9M4 12h6M4 18h4M17 5v14m-3-3 3 3 3-3" />
  </Base>
);
export const CheckIcon = (p: P) => (
  <Base {...p}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </Base>
);
export const SunIcon = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" />
  </Base>
);
export const GridIcon = ({ cols, ...p }: P & { cols: number }) => (
  <Base {...p}>
    {Array.from({ length: cols }, (_, i) => {
      const w = 16 / cols;
      const x = 4 + i * w;
      return <rect key={i} x={x + 0.4} y="5" width={Math.max(w - 1.6, 1.2)} height="14" rx="1" />;
    })}
  </Base>
);
export const ChevronUp = (p: P) => (
  <Base {...p}>
    <path d="m6 15 6-6 6 6" />
  </Base>
);
export const ChevronsDown = (p: P) => (
  <Base {...p}>
    <path d="m6 6 6 6 6-6M6 12l6 6 6-6" />
  </Base>
);
