"use client";

import { Section, SectionHeading } from "../section";
import { Reveal } from "../reveal";
import { Quote } from "lucide-react";

type Testi = {
  couple: string;
  pkg: string;
  message: string;
};

const testimonials: Testi[] = [
  {
    couple: "Raka & Nadia",
    pkg: "Premium",
    message:
      "Love story yang ditulis AI Karsa bikin tamu kami sampai baper. Banyak yang kirim pesan bilang undangannya kayak baca novel pendek.",
  },
  {
    couple: "Dimas & Sari",
    pkg: "Royal",
    message:
      "Ucapan otomatis untuk tiap tamu itu sih sihir. Tetangga sampai minta dibuatkan juga karena merasa dipanggil namanya langsung.",
  },
  {
    couple: "Bima & Tara",
    pkg: "Essential",
    message:
      "Harga ramah di kantong, tapi kesannya mahal banget. Animasi pembuka amplopnya bikin tamu betah berlama-lama.",
  },
  {
    couple: "Yoga & Kirana",
    pkg: "Premium",
    message:
      "Dashboard RSVP-nya bikin kami tenang. Semua ucapan tersimpan rapi, dan AI love story-nya beneran nangkap chemistry kami.",
  },
];

export function Testimonials() {
  return (
    <Section id="testimoni" tone="blush" className="karsa-grain">
      <SectionHeading
        eyebrow="Testimoni"
        title="Kata mereka yang sudah berbagi kebahagiaan."
        description="Ratusan pasangan mempercayakan momen pertama mereka pada Karsa."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal key={t.couple} delay={i * 0.1}>
            <figure className="h-full rounded-2xl bg-[var(--cream)] border border-[var(--ink)]/8 p-7 sm:p-8 flex flex-col gap-5">
              <Quote className="text-[var(--terracotta)]" size={26} />
              <blockquote className="font-serif text-lg sm:text-xl leading-relaxed text-[var(--ink)]">
                &ldquo;{t.message}&rdquo;
              </blockquote>
              <figcaption className="mt-auto flex items-center justify-between pt-4 border-t border-[var(--ink)]/8">
                <span className="font-medium text-[var(--ink)]">{t.couple}</span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[var(--champagne)]/20 text-[var(--charcoal)] border border-[var(--champagne)]/40">
                  Paket {t.pkg}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
