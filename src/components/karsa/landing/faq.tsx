"use client";

import { Section, SectionHeading } from "../section";
import { Reveal } from "../reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Bagaimana cara order?",
    a: "Anda bisa chat admin kami atau langsung memilih paket di halaman ini. Ikuti langkah yang tertera, lengkapi data acara, dan undangan Anda siap dibagikan.",
  },
  {
    q: "Berapa lama proses pembuatan?",
    a: "Undangan siap dalam hitungan menit setelah data acara lengkap. Untuk fitur AI love story, proses penulisan berlangsung secara langsung setelah Anda menjawab pertanyaan.",
  },
  {
    q: "Apakah AI benar-benar menulis love story saya?",
    a: "Ya. AI Karsa merangkai narasi dari jawaban Anda tentang bagaimana Anda berdua bertemu dan jatuh cinta. Anda bebas mengedit hasilnya kapan saja sampai benar-benar terasa seperti Anda.",
  },
  {
    q: "Apakah ada batas revisi?",
    a: "Tidak ada batas revisi selama akun Anda aktif. Kami ingin undangan Anda benar-benar sempurna di hari bahagia.",
  },
  {
    q: "Bisakah ganti musik latar?",
    a: "Tentu. Anda bebas memilih musik latar dari koleksi kami atau mengunggah pilihan Anda sendiri (dengan catatan lisensi).",
  },
  {
    q: "Bagaimana keamanan data tamu?",
    a: "Data tamu tersimpan aman dan hanya Anda yang dapat melihatnya. Setiap tamu menerima link personal unik, dan data tidak pernah dibagikan ke pihak ketiga.",
  },
];

export function FAQ() {
  return (
    <Section id="faq" tone="cream">
      <SectionHeading
        eyebrow="FAQ"
        title="Pertanyaan yang sering muncul."
        description="Jika ada yang belum terjawab, tim kami siap membantu via WhatsApp."
      />

      <Reveal delay={0.1}>
        <div className="mt-12 mx-auto max-w-3xl">
          <Accordion
            type="single"
            collapsible
            className="w-full divide-y divide-[var(--ink)]/10 rounded-2xl border border-[var(--ink)]/10 bg-white px-2"
          >
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-0 px-4"
              >
                <AccordionTrigger className="text-left font-serif text-lg text-[var(--ink)] hover:no-underline py-6">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm sm:text-base text-[var(--charcoal)]/75 leading-relaxed pb-6">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Reveal>
    </Section>
  );
}
