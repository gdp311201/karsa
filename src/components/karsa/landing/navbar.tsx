"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Cara Kerja", href: "/#proses" },
  { label: "Paket", href: "/#paket" },
  { label: "Koleksi Desain", href: "/#koleksi" },
  { label: "Testimoni", href: "/#testimoni" },
  { label: "FAQ", href: "/#faq" },
];

export function Navbar() {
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
          ? "bg-[var(--cream)]/90 backdrop-blur-md border-b border-[var(--ink)]/10 shadow-[0_8px_30px_-12px_rgba(15,30,26,0.18)]"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 sm:h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="font-serif text-2xl sm:text-3xl tracking-tight text-[var(--ink)]"
          aria-label="Karsa beranda"
        >
          Karsa
          <span className="text-[var(--terracotta)]">.</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-sm font-medium text-[var(--charcoal)]/80 hover:text-[var(--terracotta)] transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/#dashboard"
            className="text-sm font-medium text-[var(--ink)]/80 hover:text-[var(--terracotta)] transition-colors px-4 py-2"
          >
            Masuk Dashboard
          </Link>
          <Link
            href="/#paket"
            className="text-sm font-semibold bg-[var(--champagne)] text-[var(--ink)] px-5 py-2.5 rounded-full hover:bg-[var(--terracotta)] hover:text-[var(--cream)] transition-all shadow-sm hover:shadow-md"
          >
            Buat Undangan
          </Link>
        </div>

        <button
          className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full text-[var(--ink)]"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-[max-height] duration-300 bg-[var(--cream)] border-b border-[var(--ink)]/10",
          open ? "max-h-[480px]" : "max-h-0",
        )}
      >
        <div className="px-5 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 text-base font-medium text-[var(--charcoal)] border-b border-[var(--ink)]/5"
            >
              {l.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-4">
            <Link
              href="/#dashboard"
              onClick={() => setOpen(false)}
              className="text-center text-sm font-medium text-[var(--ink)]/80 px-4 py-2.5 rounded-full border border-[var(--ink)]/15"
            >
              Masuk Dashboard
            </Link>
            <Link
              href="/#paket"
              onClick={() => setOpen(false)}
              className="text-center text-sm font-semibold bg-[var(--champagne)] text-[var(--ink)] px-5 py-3 rounded-full"
            >
              Buat Undangan
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
