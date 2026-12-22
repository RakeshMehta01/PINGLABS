"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { primaryNavItems } from "@/data/navigation";
import { Logo } from "@/components/ui/Logo";
import { LinkButton } from "@/components/ui/Button";
import { MobileDrawer } from "@/components/layout/MobileDrawer";

export function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 px-3 pt-2.5 sm:px-6 sm:pt-3.5 pointer-events-none">
        <div className="pointer-events-auto mx-auto flex h-12 sm:h-14 w-full max-w-6xl items-center justify-between gap-3 rounded-full border border-zinc-200/90 bg-white/95 px-4 sm:px-5 shadow-lg shadow-black/[0.08] backdrop-blur-md">
          <Logo size="md" priority />

          {/* Desktop Capsule Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-0.5 rounded-full border border-zinc-200/70 bg-zinc-100/85 p-1"
          >
            {primaryNavItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] whitespace-nowrap shrink-0 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pl-black ${
                    active
                      ? "bg-white text-pl-black font-semibold shadow-xs"
                      : "text-zinc-600 font-medium hover:text-pl-black"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden lg:block">
              <LinkButton href="/contact" variant="primary" size="sm">
                Enquire Now
              </LinkButton>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-label="Open navigation menu"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-100/80 px-3.5 py-1.5 text-xs font-semibold text-pl-black hover:bg-zinc-200/70 active:scale-95 transition lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pl-black"
            >
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
