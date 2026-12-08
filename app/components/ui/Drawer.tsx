"use client";

import React, { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  /** Accessible name for the dialog. */
  label: string;
  side?: "right" | "left";
  /** Tailwind width classes for the panel. */
  widthClass?: string;
  header?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

/**
 * Off-canvas panel that slides in from the side over a dimmed backdrop.
 * Stays mounted so it can animate in and out; it is `inert` while closed.
 */
export default function Drawer({
  open,
  onClose,
  label,
  side = "right",
  widthClass = "w-full sm:max-w-md",
  header,
  children,
  footer,
}: DrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  // Esc to close, lock page scroll, and move focus into / back out of the panel.
  useEffect(() => {
    if (!open) return;
    lastFocused.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      panelRef.current
        ?.querySelector<HTMLElement>("input, button:not([data-drawer-close]), a")
        ?.focus();
    }, 320);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lastFocused.current?.focus?.();
    };
  }, [open, onClose]);

  const isRight = side === "right";
  const hiddenTranslate = isRight ? "translate-x-full" : "-translate-x-full";

  return (
    <div
      className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`}
      inert={!open}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-neutral-950/50 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={`absolute top-0 ${isRight ? "right-0" : "left-0"} flex h-full ${widthClass} flex-col bg-white shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${
          open ? "translate-x-0" : hiddenTranslate
        }`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-neutral-100 px-6 py-4">
          <div className="min-w-0 flex-1">{header}</div>
          <button
            type="button"
            data-drawer-close
            onClick={onClose}
            aria-label="Close"
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
          >
            <FiX className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">{children}</div>

        {footer && <div className="border-t border-neutral-100 bg-neutral-50 px-6 py-4">{footer}</div>}
      </div>
    </div>
  );
}
