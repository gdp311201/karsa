"use client";

import { useState } from "react";
import Link from "next/link";
import { Section, SectionHeading } from "../section";
import { Reveal } from "../reveal";
import { ArrowUpRight, Sparkles } from "lucide-react";

type Series = "ELEGANT" | "IMMERSIVE";

type Design = {
  name: string;
  series: Series;
  tags: string[];
  badge?: "NEW" | "BEST SELLER";
  href: string;
  live?: boolean;
  gradient: string;
  monogram: string;
};

// Spec §3 catalog — 13 designs across 2 series.
const designs: Design[] = [
  // ELEGANT SERIES (Royal / Majestic / Classic) — 5
  {
    name: "Heritage",
    series: "ELEGANT",
    tags: ["Majestic", "Classic", "Timeless"],
    badge: "NEW",
    href: "/invitation/arya-andrea",
    live: true,
    gradient: "linear-gradient(135deg,#0E1410 0%,#2A2620 45%,#C9A96A 100%)",
    monogram: "A&A",
  },
  {
    name: "Elixir",
    series: "ELEGANT",
    tags: ["Majestic", "Classic", "Timeless"],
    badge: "NEW",
    href: "#",
    gradient: "linear-gradient(135deg,#161D17 0%,#3B2A1E 55%,#C9A96A 100%)",
    monogram: "E",
  },
  {
    name: "Velvet",
    series: "ELEGANT",
    tags: ["Majestic", "Classic", "Timeless"],
    badge: "NEW",
    href: "/invitation/velvet-royal",
    live: true,
    gradient: "linear-gradient(135deg,#1A0E1A 0%,#3D1F3D 45%,#C9A96A 100%)",
    monogram: "V",
  },
  {
    name: "Sora",
    series: "ELEGANT",
    tags: ["Majestic", "Classic", "Timeless"],
    badge: "NEW",
    href: "#",
    gradient: "linear-gradient(135deg,#0E1410 0%,#1E3B33 55%,#C9A96A 100%)",
    monogram: "S",
  },
  {
    name: "Zen",
    series: "ELEGANT",
    tags: ["Majestic", "Classic", "Timeless"],
    badge: "NEW",
    href: "#",
    gradient: "linear-gradient(135deg,#1A1F1B 0%,#4A5240 55%,#C9A96A 100%)",
    monogram: "Z",
  },
  // IMMERSIVE SERIES (3D / Dreamy / Nature) — 8
  {
    name: "Arcana",
    series: "IMMERSIVE",
    tags: ["Nature", "Lush", "Dreamy"],
    badge: "BEST SELLER",
    href: "/invitation/senja-arya-rani",
    live: true,
    gradient: "linear-gradient(135deg,#3B2A1E 0%,#B5634A 55%,#C9A96A 100%)",
    monogram: "⟡",
  },
  {
    name: "Harmony",
    series: "IMMERSIVE",
    tags: ["Elegant", "Warm", "Rustic"],
    badge: "BEST SELLER",
    href: "/invitation/harmony-demo",
    live: true,
    gradient: "linear-gradient(135deg,#2A2520 0%,#5B8A77 55%,#E8D5C4 100%)",
    monogram: "H",
  },
  {
    name: "Sunny",
    series: "IMMERSIVE",
    tags: ["Vibrant", "Outdoor", "Cheerful"],
    badge: "NEW",
    href: "#",
    gradient: "linear-gradient(135deg,#C9A96A 0%,#D08A6F 55%,#F6F0E6 100%)",
    monogram: "S",
  },
  {
    name: "Paradise",
    series: "IMMERSIVE",
    tags: ["Dreamy", "Coastal", "Soft"],
    href: "#",
    gradient: "linear-gradient(135deg,#1E3B33 0%,#5B8A77 55%,#E8D5C4 100%)",
    monogram: "P",
  },
  {
    name: "Roseline",
    series: "IMMERSIVE",
    tags: ["Romantic", "Blush", "Soft"],
    badge: "NEW",
    href: "/invitation/roseline-demo",
    live: true,
    gradient: "linear-gradient(135deg,#4A2F35 0%,#B76E79 55%,#F5E1E0 100%)",
    monogram: "R",
  },
  {
    name: "Sienna",
    series: "IMMERSIVE",
    tags: ["Majestic", "Classic", "Timeless"],
    href: "#",
    gradient: "linear-gradient(135deg,#2A1A14 0%,#6B4A35 55%,#C9A96A 100%)",
    monogram: "S",
  },
  {
    name: "Aether Blue",
    series: "IMMERSIVE",
    tags: ["Fresh", "Airy", "Breezy"],
    href: "#",
    gradient: "linear-gradient(135deg,#0E1410 0%,#2A4540 55%,#A8C5B8 100%)",
    monogram: "A",
  },
  {
    name: "Aether Red",
    series: "IMMERSIVE",
    tags: ["Romantic", "Bold", "Passionate"],
    href: "#",
    gradient: "linear-gradient(135deg,#2A0E10 0%,#B5634A 55%,#E8D5C4 100%)",
    monogram: "A",
  },
];

const tabs: { label: Series; sub: string }[] = [
  { label: "ELEGANT", sub: "Royal · Majestic · Classic" },
  { label: "IMMERSIVE", sub: "3D · Dreamy · Nature" },
];

export function DesignCollection() {
  const [active, setActive] = useState<Series>("ELEGANT");
  const list = designs.filter((d) => d.series === active);

  return (
    <Section id="koleksi" tone="ink" className="karsa-grain">
      <SectionHeading
        eyebrow="Koleksi Desain"
        title="Visual yang bercerita."
        description="Setiap desain punya nyawa dan suasana hati sendiri. Dua seri, tiga belas desain — pilih yang paling Anda, atau biarkan AI Karsa merekomendasikan yang paling cocok."
      />

      {/* Tab switcher */}
      <div className="mt-12 flex flex-col items-center gap-4">
        <div className="inline-flex rounded-full border border-[var(--cream)]/15 bg-white/[0.03] p-1">
          {tabs.map((t) => {
            const isActive = active === t.label;
            return (
              <button
                key={t.label}
                onClick={() => setActive(t.label)}
                className={`relative px-5 sm:px-7 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] rounded-full transition-all ${
                  isActive
                    ? "bg-[var(--champagne)] text-[var(--ink)]"
                    : "text-[var(--cream)]/70 hover:text-[var(--cream)]"
                }`}
                aria-pressed={isActive}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--cream)]/45">
          {tabs.find((t) => t.label === active)?.sub}
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((d, i) => (
          <Reveal key={d.name} delay={i * 0.06}>
            <article className="group relative h-full overflow-hidden rounded-2xl border border-[var(--cream)]/10 bg-white/[0.02] transition-transform duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)]">
              <div
                className="relative aspect-[4/5] w-full overflow-hidden"
                style={{ background: d.gradient }}
              >
                {/* decorative monogram */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-script italic text-white/25 text-6xl tracking-wide">
                    {d.monogram}
                  </span>
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_50%_120%,rgba(0,0,0,0.45),transparent)]" />

                {/* badge top-right */}
                {d.badge ? (
                  <span
                    className={`absolute top-4 right-4 inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] ${
                      d.badge === "BEST SELLER"
                        ? "bg-[var(--terracotta)] text-[var(--cream)]"
                        : "bg-[var(--champagne)] text-[var(--ink)]"
                    }`}
                  >
                    {d.badge}
                  </span>
                ) : null}

                {/* status top-left */}
                {d.live ? (
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--cream)]/95 text-[var(--ink)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--terracotta)] animate-pulse" />
                    Live demo
                  </span>
                ) : (
                  <span className="absolute top-4 left-4 inline-flex items-center rounded-full border border-[var(--cream)]/30 bg-black/25 text-[var(--cream)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] backdrop-blur-sm">
                    segera hadir
                  </span>
                )}

                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-[var(--cream)]">
                      {d.name}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {d.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] uppercase tracking-[0.12em] text-[var(--cream)]/80 border border-[var(--cream)]/25 rounded-full px-2 py-0.5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  {d.live ? (
                    <Link
                      href={d.href}
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--cream)] text-[var(--ink)] px-3 py-2 text-xs font-semibold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all"
                    >
                      Preview <ArrowUpRight size={14} />
                    </Link>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <p className="mt-10 text-center text-xs text-[var(--cream)]/45 inline-flex items-center gap-1.5 justify-center w-full">
        <Sparkles size={13} className="text-[var(--champagne)]" />
        Lima desain sudah live sebagai demo; sisanya segera hadir.
      </p>
    </Section>
  );
}
