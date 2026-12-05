"use client";

import Link from "next/link";
import { Section } from "../section";
import { Reveal } from "../reveal";

export function FinalCTA() {
  return (
    <Section tone="terracotta" className="overflow-hidden">
      <div className="relative text-center">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--cream)]/80">
            Saatnya berbagi cerita Anda
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-5 font-serif text-3xl sm:text-5xl md:text-6xl max-w-3xl mx-auto leading-tight text-[var(--cream)]">
            Kesan pertama yang layak{" "}
            <em className="not-italic font-script italic">dikenang</em>.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl mx-auto text-base sm:text-lg text-[var(--cream)]/80 leading-relaxed">
            Mulai dari paket yang paling cocok, atau ngobrol dulu dengan tim
            kami. Gratis, tanpa komitmen.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/#paket"
              className="inline-flex items-center justify-center rounded-full bg-[var(--cream)] text-[var(--ink)] px-8 py-4 text-sm font-semibold hover:bg-[var(--champagne)] transition-all"
            >
              Buat Undangan
            </Link>
            <Link
              href="/#dashboard"
              className="inline-flex items-center justify-center rounded-full border border-[var(--cream)]/40 text-[var(--cream)] px-8 py-4 text-sm font-medium hover:border-[var(--cream)] transition-all"
            >
              Konsultasi Gratis
            </Link>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
