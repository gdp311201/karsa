"use client";

import { Section } from "../section";
import { Reveal } from "../reveal";
import { Sparkles, HeartHandshake, Wand2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Pillar = {
  icon: LucideIcon;
  title: string;
  desc: string;
  highlight?: boolean;
};

const pillars: Pillar[] = [
  {
    icon: HeartHandshake,
    title: "Cerita Sebelum Hari-H",
    desc: "Setiap undangan ditulis untuk menyampaikan cerita pasangan, bukan hanya jadwal acara.",
  },
  {
    icon: Sparkles,
    title: "Detail yang Bernyawa",
    desc: "Animasi yang mengikuti scroll, musik pilihan, dan visual yang benar-benar bercerita.",
  },
  {
    icon: Wand2,
    title: "Personalisasi Berbasis AI",
    desc: "Karsa menulis ucapan unik untuk setiap tamu, seolah mempelai sendiri yang menulis.",
    highlight: true,
  },
];

export function Beliefs() {
  return (
    <Section tone="ink" className="karsa-grain">
      <Reveal>
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--champagne)]">
          Apa yang kami percayai
        </span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-5 font-serif text-3xl sm:text-4xl md:text-5xl max-w-3xl leading-tight">
          Sebuah undangan bukan sekadar pemberitahuan. Ia adalah{" "}
          <em className="not-italic font-script italic text-[var(--champagne)]">
            sapaan pertama
          </em>{" "}
          dari hati Anda.
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="mt-6 max-w-2xl text-[var(--cream)]/70 text-base sm:text-lg leading-relaxed">
          Kami percaya kesan pertama menentukan bagaimana tamu merasakan hari
          bahagia Anda. Karsa hadir agar setiap undangan terasa hangat,
          personal, dan layak dikenang.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={0.15 + i * 0.1}>
            <article
              className={`h-full rounded-2xl border p-7 sm:p-8 flex flex-col gap-5 transition-colors ${
                p.highlight
                  ? "border-[var(--champagne)]/40 bg-[var(--champagne)]/8"
                  : "border-[var(--cream)]/12 bg-white/[0.03]"
              }`}
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--champagne)]/15 text-[var(--champagne)]">
                <p.icon size={22} />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-[var(--cream)]">
                {p.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--cream)]/70 leading-relaxed">
                {p.desc}
              </p>
              {p.highlight && (
                <span className="mt-auto text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--terracotta)]">
                  Pembeda Karsa
                </span>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
