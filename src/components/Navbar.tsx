"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Map, Menu, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Explore", href: "/explore" },
  { label: "Eat & Drink", href: "/eat" },
  { label: "Experiences", href: "/experiences" },
  { label: "Culture", href: "/culture" },
  { label: "What's On", href: "/whats-on" },
  { label: "Travel Guide", href: "/guide" },
  { label: "Beyond", href: "/beyond" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-serif text-3xl font-bold tracking-tight text-ink hover:text-terracotta transition-colors"
        >
          kolkata<span className="text-terracotta">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors",
                  active
                    ? "text-terracotta"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/map"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-medium transition-colors",
              pathname === "/map"
                ? "border-ink bg-ink text-ivory"
                : "bg-ivory text-ink hover:border-ink"
            )}
            title="The Kolkata Map"
          >
            <Map className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Map</span>
          </Link>

          <Link
            href="/search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-ivory text-ink hover:border-ink transition-colors"
            aria-label="Search Kolkata"
          >
            <Search className="h-3.5 w-3.5" />
          </Link>

          <Link
            href="/plan"
            className="hidden sm:inline-flex items-center rounded-full bg-terracotta px-4 py-2 text-xs font-semibold tracking-wide text-ivory hover:bg-terracotta-dark transition-colors"
          >
            Plan My Trip
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-line bg-ivory text-ink"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-line bg-cream px-4 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-parchment text-terracotta"
                      : "text-ink hover:bg-parchment"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/durga-puja"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-terracotta hover:bg-parchment"
            >
              Durga Puja Guide
            </Link>
            <Link
              href="/plan"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-terracotta px-4 py-2.5 text-center text-sm font-semibold text-ivory"
            >
              Plan My Trip
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
