import type { ImageRef } from "./types";

const CLOUD = "https://res.cloudinary.com/dkhsnhjrh/image/upload";

/**
 * Build an image URL. An absolute URL or root path in `id` passes through unchanged; that is how the placeholder
 * catalogue references its borrowed reference-store imagery. Any other `id` is an Aakaura Cloudinary
 * public id, filled to `w`×`h`; `crop` (gravity) and `zoom` pick the framing.
 */
export function imageUrl(img: ImageRef, w: number, h?: number) {
  if (/^(https?:\/)?\//.test(img.id)) return img.id;
  const gravity = img.crop ?? "g_center";
  const size = `w_${w}${h ? `,h_${h}` : ""}`;
  const steps = [];
  if (img.zoom) {
    const f = (1 / Number(img.zoom)).toFixed(2);
    steps.push(`c_crop,${gravity},w_${f},h_${f}`);
  }
  steps.push(`c_fill,${gravity},${size}`, "f_auto,q_auto");
  return `${CLOUD}/${steps.join("/")}/${img.version ? `${img.version}/` : ""}${img.id}.jpg`;
}

export function formatPrice(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}
