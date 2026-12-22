"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import { footerColumns, primaryNavItems } from "@/data/navigation";
import { LinkButton } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden lg:hidden ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
      role="dialog"
      aria-modal={open}
      aria-hidden={!open}
      inert={!open ? true : undefined}
      aria-label="Mobile navigation"
    >
      {/* Smooth GPU-composited backdrop (no mobile blur jank) */}
      <button
        type="button"
        aria-label="Close navigation menu"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ease-out ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Smooth GPU slide-in / slide-out drawer */}
      <div
        className={`absolute right-0 top-0 flex h-[100dvh] w-[86vw] max-w-[320px] flex-col justify-between bg-white shadow-2xl will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 h-14 shrink-0">
          <Logo size="sm" />
          <button
            type="button"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            aria-label="Close menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-pl-black hover:bg-zinc-100 active:scale-95 transition"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable links */}
        <nav
          aria-label="Mobile"
          className="flex-1 overflow-y-auto px-4 py-4 space-y-1"
        >
          <Link
            href="/"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition ${
              pathname === "/"
                ? "bg-zinc-100 text-pl-black font-semibold"
                : "text-zinc-700 hover:bg-zinc-50 active:bg-zinc-100"
            }`}
          >
            <span>Home</span>
            <ArrowRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
          </Link>
          {primaryNavItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                tabIndex={open ? 0 : -1}
                className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-zinc-100 text-pl-black font-semibold"
                    : "text-zinc-700 hover:bg-zinc-50 active:bg-zinc-100"
                }`}
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        {/* Bottom CTA & Legal */}
        <div className="border-t border-zinc-200 p-4 space-y-3 shrink-0 bg-zinc-50/70">
          <LinkButton
            href="/contact"
            size="lg"
            className="w-full"
            onClick={onClose}
          >
            Enquire Now
          </LinkButton>
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11px] text-zinc-500">
            {footerColumns.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                tabIndex={open ? 0 : -1}
                className="hover:text-pl-black hover:underline"
              >
                {item.label.replace(" and Cancellation Policy", "")}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
