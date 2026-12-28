"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown, PlusIcon, MinusIcon } from "./icons";

type Item = { title: ReactNode; content: ReactNode; defaultOpen?: boolean };

/**
 * Animated height container for any disclosure: collapses to 0 and back without measuring.
 * The trigger carries `aria-expanded` and `aria-controls={id}`.
 */
export function Collapse({ open, id, labelledBy, className = "", children }: { open: boolean; id?: string; labelledBy?: string; className?: string; children: ReactNode }) {
  return (
    <div
      id={id}
      role={labelledBy ? "region" : undefined}
      aria-labelledby={labelledBy}
      className={`grid transition-[grid-template-rows] duration-300 ease-drawer ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"} ${className}`}
    >
      <div className="min-h-0 overflow-hidden" inert={!open}>
        {children}
      </div>
    </div>
  );
}

/** Disclosure list (PDP details, FAQ, filter groups, mobile menu groups). */
export function Accordion({ items, icon = "chevron", className = "", itemClassName = "" }: { items: Item[]; icon?: "chevron" | "plus"; className?: string; itemClassName?: string }) {
  return (
    <div className={className}>
      {items.map((it, i) => (
        <AccordionItem key={i} {...it} icon={icon} className={itemClassName} />
      ))}
    </div>
  );
}

export function AccordionItem({ title, content, defaultOpen = false, icon = "chevron", className = "" }: Item & { icon?: "chevron" | "plus"; className?: string }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={`border-b border-line ${className}`}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-11 w-full items-center justify-between gap-3 py-3 text-left text-[15px] font-medium"
        >
          <span>{title}</span>
          {icon === "plus" ? (open ? <MinusIcon size={18} /> : <PlusIcon size={18} />) : <ChevronDown size={18} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />}
        </button>
      </h3>
      <Collapse open={open} id={`${id}-panel`} labelledBy={`${id}-btn`}>
        <div className="pb-4 text-[14px] leading-relaxed text-muted">{content}</div>
      </Collapse>
    </div>
  );
}
