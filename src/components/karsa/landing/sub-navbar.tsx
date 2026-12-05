"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowLeft, Menu, X } from "lucide-react";

type NavLink = { label: string; href: string };

export function SubNavbar({
  links,
  ctaLabel = "Konsultasi Gratis",
  ctaHref = "#consult",
}: {
  links: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-[var(--ink)]/95 backdrop-blur-md border-b border-[var(--cream)]/10"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 sm:h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="font-serif text-2xl sm:text-3xl tracking-tight text-[var(--cream)] inline-flex items-center gap-2"
          aria-label="Karsa beranda"
        >
          <ArrowLeft size={16} className="text-[var(--cream)]/60" />
          Karsa<span className="text-[var(--terracotta)]">.</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-sm font-medium text-[var(--cream)]/80 hover:text-[var(--champagne)] transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href={ctaHref}
            className="text-sm font-semibold bg-[var(--champagne)] text-[var(--ink)] px-5 py-2.5 rounded-full hover:bg-[var(--terracotta)] hover:text-[var(--cream)] transition-all shadow-sm"
          >
            {ctaLabel}
          </Link>
        </div>

        <button
          className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full text-[var(--cream)]"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-[var(--cream)]/10 bg-[var(--ink)]/98 backdrop-blur-md">
          <ul className="flex flex-col px-5 py-4 gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm font-medium text-[var(--cream)]/85 hover:text-[var(--champagne)]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href={ctaHref}
                onClick={() => setOpen(false)}
                className="block text-center rounded-full bg-[var(--champagne)] text-[var(--ink)] px-5 py-3 text-sm font-semibold"
              >
                {ctaLabel}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
