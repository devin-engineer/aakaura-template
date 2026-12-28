"use client";

import { useEffect, useEffectEvent, useRef, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { k } from "@/lib/parity";

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';

let lockCount = 0;
function lockScroll() {
  if (lockCount++ === 0) {
    const sb = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.paddingRight = sb ? `${sb}px` : "";
  }
}
function unlockScroll() {
  if (--lockCount === 0) {
    document.documentElement.style.overflow = "";
    document.documentElement.style.paddingRight = "";
  }
}

const noopSubscribe = () => () => {};

type Placement = "right" | "left" | "center" | "bottom" | "full";

type Props = {
  open: boolean;
  onClose: () => void;
  /** accessible name of the dialog */
  label: string;
  /** Where the panel sits from 1024px up: "right"/"left" side panel, "center" modal, "bottom" sheet, "full" screen. */
  placement?: Placement;
  /** Where it sits below 1024px (KSHM turns most desktop modals into bottom sheets). Defaults to `placement`. */
  mobile?: Placement;
  /** panel classes: size, radius, inset from the viewport edge (`lg:` / `max-lg:` per breakpoint) */
  className?: string;
  /** backdrop classes; defaults to the standard scrim */
  backdropClassName?: string;
  /** parity names (src/lib/parity.ts) of the KSHM panel and backdrop this overlay mirrors */
  kPanel?: string;
  kBackdrop?: string;
  children: ReactNode;
  initialFocus?: React.RefObject<HTMLElement | null>;
};

// Anchor edge and closed-state transform per placement, written out per breakpoint so Tailwind sees every class.
// A desktop side panel floats 20px inside the viewport, as KSHM's cart, search and filter drawers do.
const POS: Record<Placement, [mobile: string, desktop: string]> = {
  right: ["max-lg:inset-y-0 max-lg:right-0", "lg:inset-y-5 lg:right-5"],
  left: ["max-lg:inset-y-0 max-lg:left-0", "lg:inset-y-0 lg:left-0"],
  center: ["max-lg:inset-0 max-lg:m-auto max-lg:h-fit max-lg:max-h-[90vh]", "lg:inset-0 lg:m-auto lg:h-fit lg:max-h-[90vh]"],
  bottom: ["max-lg:inset-x-0 max-lg:bottom-0", "lg:inset-x-0 lg:bottom-0"],
  full: ["max-lg:inset-0", "lg:inset-0"],
};
const CLOSED: Record<Placement, [mobile: string, desktop: string]> = {
  right: ["max-lg:translate-x-[calc(100%+40px)]", "lg:translate-x-[calc(100%+40px)]"],
  left: ["max-lg:-translate-x-full", "lg:-translate-x-full"],
  center: ["max-lg:scale-95 max-lg:opacity-0", "lg:scale-95 lg:opacity-0"],
  bottom: ["max-lg:translate-y-full", "lg:translate-y-full"],
  full: ["max-lg:opacity-0", "lg:opacity-0"],
};

/**
 * Modal behaviour for a surface: while `open` it locks page scroll, moves focus into the panel, traps
 * Tab inside it, closes on Esc and returns focus to the opener on close. <Overlay> uses it; a panel
 * that grows in place instead of sliding in (KSHM's mobile menu) can call it directly.
 */
export function useModal(open: boolean, onClose: () => void, panelRef: RefObject<HTMLElement | null>, initialFocus?: RefObject<HTMLElement | null>) {
  const close = useEffectEvent(onClose);
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    lockScroll();
    const panel = panelRef.current;
    const t = setTimeout(() => {
      const target = initialFocus?.current ?? panel?.querySelector<HTMLElement>(FOCUSABLE) ?? panel;
      target?.focus({ preventScroll: true });
    }, 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        close();
      } else if (e.key === "Tab" && panel) {
        const nodes = [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((n) => n.offsetParent !== null);
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      unlockScroll();
      opener?.focus?.({ preventScroll: true });
    };
  }, [open, panelRef, initialFocus]);
}

/**
 * Overlay primitive: portal, backdrop and the modal behaviour above.
 * Backdrop and panel are two fixed siblings (as KSHM renders its drawers), always mounted so the
 * slide/fade transition runs both ways; the panel is `inert` while closed.
 */
export function Overlay({ open, onClose, label, placement = "right", mobile = placement, className = "", backdropClassName = "bg-scrim", kPanel, kBackdrop, children, initialFocus }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  useModal(open, onClose, panelRef, initialFocus);

  if (!mounted) return null;

  const pos = `${POS[mobile][0]} ${POS[placement][1]}`;
  const hidden = `${CLOSED[mobile][0]} ${CLOSED[placement][1]}`;

  return createPortal(
    <>
      <div
        {...(kBackdrop ? k(kBackdrop) : undefined)}
        className={`fixed inset-0 z-[300] transition-opacity duration-overlay ${backdropClassName} ${open ? "" : "pointer-events-none opacity-0"}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        {...(kPanel ? k(kPanel) : undefined)}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        aria-hidden={!open}
        inert={!open}
        tabIndex={-1}
        className={`fixed z-[300] flex flex-col bg-card text-ink shadow-drawer outline-none transition-[transform,opacity] duration-drawer ease-drawer ${pos} ${open ? "" : `pointer-events-none ${hidden}`} ${className}`}
      >
        {children}
      </div>
    </>,
    document.body,
  );
}
