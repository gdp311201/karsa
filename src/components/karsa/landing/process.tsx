"use client";

import { Section, SectionHeading } from "../section";
import { Reveal } from "../reveal";

const steps = [
  {
    n: "01",
    title: "Pilih paket & desain",
    desc: "Sesuaikan vibes acara Anda dengan koleksi desain kami. Dari hangat-rustic hingga sinematik-mistis.",
  },
  {
    n: "02",
    title: "Ceritakan kisah Anda",
    desc: "Jawab beberapa pertanyaan santai. AI Karsa merangkai love story dan menulis ucapan personal untuk tiap tamu.",
  },
  {
    n: "03",
    title: "Bagikan & pantau",
    desc: "Kirim link personal ke tamu. Pantau RSVP dan ucapan dalam satu dashboard yang rapi.",
  },
];

export function Process() {
  return (
    <Section id="proses" tone="cream">
      <SectionHeading
        eyebrow="Cara Kerja"
        title="Tiga langkah, undangan siap dibagikan."
        description="Sederhana, cepat, dan terasa personal sejak detik pertama."
      />

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.12}>
            <article className="relative h-full rounded-2xl bg-white border border-[var(--ink)]/8 p-7 sm:p-8 flex flex-col gap-4 hover:border-[var(--champagne)]/60 transition-colors shadow-[0_8px_30px_-18px_rgba(15,30,26,0.25)]">
              <span className="font-serif text-5xl text-[var(--champagne)]/90 leading-none">
                {s.n}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-[var(--ink)]">
                {s.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--charcoal)]/70 leading-relaxed">
                {s.desc}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
