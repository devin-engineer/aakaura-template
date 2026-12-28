/** KSHM's fractal-noise grain tile (hero shells, craft clip, explore cards), as a CSS `url(...)` value. */
export const GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cfilter%20id%3D%22g%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.78%22%20numOctaves%3D%224%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E\")";

/** Grain painted by a `::before` (or `::after`) over the shell; the element sets `--grain` to GRAIN_SVG. */
export const GRAIN_BEFORE =
  "before:pointer-events-none before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:bg-[length:160px_160px] before:bg-repeat before:mix-blend-soft-light before:content-[''] before:[background-image:var(--grain)]";
export const GRAIN_AFTER =
  "after:pointer-events-none after:absolute after:inset-0 after:z-0 after:rounded-[inherit] after:bg-[length:160px_160px] after:bg-repeat after:mix-blend-soft-light after:content-[''] after:[background-image:var(--grain)]";
/** KSHM PageHeroShellMobile `::before`: soft top glow. */
export const GLOW_BEFORE =
  "before:pointer-events-none before:absolute before:inset-0 before:z-0 before:content-[''] before:[background:radial-gradient(82%_54%_at_50%_8%,rgba(255,255,255,0.24)_0%,rgba(255,255,255,0)_68%),linear-gradient(rgba(255,255,255,0.06)_0%,rgba(34,48,16,0.04)_100%)]";
