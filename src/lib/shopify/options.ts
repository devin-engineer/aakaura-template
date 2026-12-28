export const isSizeOption = (name: string) => /^(size|capacity|volume)$/i.test(name.trim());

/** Stable id for a finish; it is what `?variant=` carries in product URLs. */
export function finishId(handle: string, finish: string) {
  return `${handle}--${finish.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")}`;
}
