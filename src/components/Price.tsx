import { formatPrice } from "@/lib/format";

/** Price with a visible TODO marker while the catalogue uses placeholder prices. */
export function Price({ value, todo, className = "" }: { value: number; todo?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-1 whitespace-nowrap ${className}`}>
      {formatPrice(value)}
      {todo && (
        <span className="rounded-sm bg-accent/15 px-1 font-sans text-[9px] font-semibold leading-[14px] tracking-wide text-accent" title="Placeholder price">
          TODO
        </span>
      )}
    </span>
  );
}
