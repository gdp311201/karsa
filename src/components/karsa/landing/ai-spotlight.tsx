"use client";

import { Section } from "../section";
import { Reveal } from "../reveal";
import {
  PenLine,
  MessagesSquare,
  Palette,
  Mic,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
  soon?: boolean;
};

const features: Feature[] = [
  {
    icon: PenLine,
    title: "AI Love Story Writer",
    desc: "Ceritakan bagaimana Anda berdua bertemu. Karsa merangkainya jadi narasi sinematik untuk undangan.",
  },
  {
    icon: MessagesSquare,
    title: "AI Ucapan Tamu Otomatis",
    desc: "Setiap tamu menerima salaman personal seolah dari Anda sendiri — bukan teks generik.",
  },
  {
    icon: Palette,
    title: "AI Design Match",
    desc: "Quiz singkat soal kepribadian Anda, AI rekomendasikan desain yang paling cocok.",
  },
  {
    icon: Mic,
    title: "Voice Memo Mempelai",
    desc: "Sapa tamu dengan suara Anda sendiri, tersembunyi di balik animasi pembuka.",
    soon: true,
  },
];

export function AISpotlight() {
  return (
    <Section id="ai" tone="blush" className="karsa-grain">
      <Reveal>
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--terracotta)]">
          Yang membuat Karsa berbeda
        </span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-5 font-serif text-3xl sm:text-4xl md:text-5xl max-w-3xl leading-tight text-[var(--ink)]">
          AI yang mengerti hati, bukan sekadar mengisi formulir.
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="mt-6 max-w-2xl text-base sm:text-lg text-[var(--charcoal)]/70 leading-relaxed">
          Di balik setiap ucapan ada niat baik yang ingin disampaikan. Karsa
          membantu merangkainya menjadi kata-kata yang terasa hangat dan
          tulus untuk setiap tamu yang Anda undang.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={0.15 + i * 0.1}>
            <article className="group h-full rounded-2xl bg-[var(--cream)] border border-[var(--ink)]/8 p-7 sm:p-8 flex flex-col gap-5 hover:border-[var(--terracotta)]/50 hover:shadow-[0_18px_40px_-22px_rgba(181,99,74,0.5)] transition-all">
              <div className="flex items-center justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--terracotta)]/12 text-[var(--terracotta)] group-hover:bg-[var(--terracotta)] group-hover:text-[var(--cream)] transition-colors">
                  <f.icon size={22} />
                </div>
                {f.soon && (
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[var(--champagne)]/20 text-[var(--charcoal)] border border-[var(--champagne)]/40">
                    coming soon
                  </span>
                )}
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-[var(--ink)]">
                {f.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--charcoal)]/70 leading-relaxed">
                {f.desc}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
