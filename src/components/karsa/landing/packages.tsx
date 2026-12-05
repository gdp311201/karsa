"use client";

import Link from "next/link";
import { Section, SectionHeading } from "../section";
import { Reveal } from "../reveal";
import { Check, Star } from "lucide-react";

type Pkg = {
  name: string;
  price: string;
  oldPrice: string;
  badge?: string;
  features: string[];
  featured?: boolean;
};

const packages: Pkg[] = [
  {
    name: "Essential",
    price: "Rp 350.000",
    oldPrice: "Rp 425.000",
    features: [
      "Unlimited tamu",
      "Bebas pilih desain",
      "Maps & add to calendar",
      "Countdown acara",
      "RSVP & ucapan tamu",
      "Musik latar",
      "Galeri 10 foto",
      "Amplop digital",
      "Dashboard tamu",
      "Masa aktif 1 tahun",
    ],
  },
  {
    name: "Premium",
    price: "Rp 500.000",
    oldPrice: "Rp 650.000",
    badge: "Paling Laris",
    featured: true,
    features: [
      "Semua fitur Essential",
      "Galeri 20 foto",
      "Galeri video",
      "Video background",
      "AI Love Story Writer",
      "AI Ucapan Tamu Otomatis",
      "Dresscode acara",
      "Loading screen personal",
      "Masa aktif seumur hidup",
    ],
  },
  {
    name: "Royal",
    price: "Rp 950.000",
    oldPrice: "Rp 1.150.000",
    features: [
      "Semua fitur Premium",
      "Galeri 40 foto",
      "Rundown & sesi acara",
      "Advanced RSVP",
      "Acara tambahan (maks 2)",
      "Split undangan",
      "WA Blast tamu",
      "Masa aktif seumur hidup",
    ],
  },
];

export function Packages() {
  return (
    <Section id="paket" tone="cream">
      <SectionHeading
        eyebrow="Paket"
        title="Pilih paket Anda."
        description="Harga transparan, tanpa biaya tersembunyi. Semua paket sudah termasuk hosting & dashboard."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-3 items-stretch">
        {packages.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1}>
            <article
              className={`relative h-full flex flex-col rounded-3xl border p-7 sm:p-8 transition-all ${
                p.featured
                  ? "border-[var(--terracotta)]/50 bg-[var(--ink)] text-[var(--cream)] shadow-[0_30px_60px_-30px_rgba(15,30,26,0.6)] lg:-translate-y-3"
                  : "border-[var(--ink)]/10 bg-white text-[var(--ink)] hover:border-[var(--champagne)]/60"
              }`}
            >
              {p.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-[var(--champagne)] text-[var(--ink)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] shadow-md">
                  <Star size={12} className="fill-current" />
                  {p.badge}
                </span>
              )}

              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-2xl sm:text-3xl">{p.name}</h3>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-serif text-3xl sm:text-4xl">{p.price}</span>
                </div>
                <span className="text-sm line-through opacity-60">{p.oldPrice}</span>
              </div>

              <ul className="mt-7 flex flex-col gap-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check
                      size={16}
                      className={`mt-0.5 shrink-0 ${
                        p.featured ? "text-[var(--champagne)]" : "text-[var(--terracotta)]"
                      }`}
                    />
                    <span className={p.featured ? "text-[var(--cream)]/85" : "text-[var(--charcoal)]/80"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/#dashboard"
                className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                  p.featured
                    ? "bg-[var(--champagne)] text-[var(--ink)] hover:bg-[var(--terracotta)] hover:text-[var(--cream)]"
                    : "bg-[var(--ink)] text-[var(--cream)] hover:bg-[var(--terracotta)]"
                }`}
              >
                Pilih {p.name}
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
