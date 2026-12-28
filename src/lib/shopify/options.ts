export const isSizeOption = (name: string) => /^(size|capacity|volume)$/i.test(name.trim());

/**
 * Stable id for a finish; it is what `?variant=` carries in product URLs. Characters other than a-z, 0-9
 * and spaces are written as code points, so "Rose Gold", "Rose-Gold" and non-Latin names stay distinct.
 */
export function finishId(handle: string, finish: string) {
  const slug = finish.toLowerCase().replace(/[^a-z0-9 ]/gu, (c) => `_${c.codePointAt(0)!.toString(16)}_`);
  return `${handle}--${slug.replaceAll(" ", "-")}`;
}
