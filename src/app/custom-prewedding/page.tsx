import { SubNavbar } from "@/components/karsa/landing/sub-navbar";
import { Reveal } from "@/components/karsa/reveal";
import { FAQList, type FAQItem } from "@/components/karsa/landing/faq-list";
import Link from "next/link";
import {
  Sparkles,
  Boxes,
  Puzzle,
  ArrowRight,
  Star,
  CalendarHeart,
} from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Demo", href: "#demo" },
  { label: "Book Now", href: "#book" },
  { label: "FAQ", href: "#faq" },
];

const pillars = [
  {
    icon: Sparkles,
    title: "Personalized Invitation",
    body:
      "Setiap undangan dieksklusif dari foto prewedding Anda. Tidak ada dua undangan yang terlihat sama, karena tidak ada dua kisah yang sama. Tamu membuka momen, bukan template.",
  },
  {
    icon: Boxes,
    title: "Immersive Storytelling",
    body:
      "Scroll 3D yang membawa tamu menyusuri kisah Anda babak demi babak. Bukan galeri pasif — melainkan ruang yang bisa dijelajahi, dengan musik, gerakan, dan kedalaman.",
  },
  {
    icon: Puzzle,
    title: "Integrated Features",
    body:
      "RSVP, galeri, amplop digital, dan link personal per tamu — semua menyatu dalam satu pengalaman. Tanpa redirect, tanpa aplikasi terpisah.",
  },
];

const portfolio = [
  {
    couple: "Lia & Reza",
    tag: "Coastal · Soft",
    gradient: "linear-gradient(135deg,#1E3B33 0%,#5B8A77 55%,#E8D5C4 100%)",
  },
  {
    couple: "Naya & Bimo",
    tag: "Rustic · Warm",
    gradient: "linear-gradient(135deg,#3B2A1E 0%,#B5634A 55%,#C9A96A 100%)",
  },
  {
    couple: "Cinta & Dana",
    tag: "Blush · Romantic",
    gradient: "linear-gradient(135deg,#5C2A3E 0%,#B5634A 55%,#E8D5C4 100%)",
  },
  {
    couple: "Kira & Senna",
    tag: "Bold · Passionate",
    gradient: "linear-gradient(135deg,#2A0E10 0%,#B5634A 55%,#C9A96A 100%)",
  },
];

const faqs: FAQItem[] = [
  {
    q: "Bagaimana proses pembuatan undangan custom prewedding?",
    a: "Setelah booking, kami menjadwalkan sesi kreatif untuk memahami kisah dan mood Anda. Foto prewedding dikirim, lalu tim desain Karsa membangun pengalaman 3D eksklusif bersama Anda. Revisi tak terbatas sampai sempurna.",
  },
  {
    q: "Berapa lama waktu pengerjaan?",
    a: "Rata-rata 10–14 hari kerja setelah semua aset (foto prewed, detail acara) lengkap. Untuk tanggal mendesak, hubungi kami — kami akan berusaha menyesuaikan jadwal.",
  },
  {
    q: "Apakah ada batas revisi?",
    a: "Tidak ada batas revisi selama proses produksi berlangsung. Kami ingin undangan ini benar-benar terasa seperti Anda — sempurna di hari bahagia.",
  },
  {
    q: "Apa syarat foto prewedding yang dikirim?",
    a: "Minimal 12 foto resolusi tinggi (minimal 2000px sisi terpanjang), format JPG/PNG. Idealnya campuran close-up, full body, dan suasana lokasi. Panduan lengkap akan kami kirim setelah booking.",
  },
  {
    q: "Apakah harga sudah termasuk hosting & domain?",
    a: "Ya. Harga sudah termasuk hosting undangan selama 6 bulan, domain personal (subdomain karsa.id), RSVP digital, galeri, amplop digital, dan musik latar. Tanpa biaya tersembunyi.",
  },
];

export default function CustomPreweddingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--ink)] text-[var(--cream)]">
      <SubNavbar links={navLinks} ctaLabel="Konsultasi & Booking" ctaHref="#book" />

      {/* HERO */}
      <section className="relative min-h-[92svh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,#2A1A2E_0%,#0E1410_60%,#080C09_100%)]" />
          <div className="absolute inset-0 opacity-50 bg-[radial-gradient(60%_60%_at_70%_30%,rgba(201,169,106,0.18)_0%,transparent_60%)]" />
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(50%_50%_at_20%_75%,rgba(181,99,74,0.22)_0%,transparent_55%)]" />
        </div>

        <Reveal>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight text-[var(--cream)] max-w-4xl">
            More Than an Invitation. It&apos;s Your{" "}
            <em className="text-[var(--champagne)] font-script italic">Love Story.</em>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-xl text-base sm:text-lg text-[var(--cream)]/70 leading-relaxed">
            Undangan 3D immersive yang eksklusif dan sangat personal dari momen preweddingmu.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="#book"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--champagne)] text-[var(--ink)] px-7 py-3.5 text-sm font-semibold hover:bg-[var(--terracotta)] hover:text-[var(--cream)] transition-all"
            >
              Konsultasi &amp; Booking <ArrowRight size={16} />
            </Link>
            <Link
              href="#demo"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--cream)]/25 text-[var(--cream)] px-7 py-3.5 text-sm font-semibold hover:bg-[var(--cream)]/5 transition-all"
            >
              Lihat Demo
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ABOUT / PILLARS */}
      <section id="about" className="px-5 sm:px-8 py-20 sm:py-28 max-w-6xl mx-auto scroll-mt-20">
        <Reveal>
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-[var(--champagne)]">
              About
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              An Invitation That Feels{" "}
              <em className="font-script italic text-[var(--champagne)]">Personal</em>
            </h2>
          </div>
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="h-full rounded-2xl border border-[var(--cream)]/10 bg-white/[0.03] p-7 flex flex-col gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--terracotta)]/15 text-[var(--terracotta)]">
                  <p.icon size={20} />
                </span>
                <h3 className="font-serif text-2xl text-[var(--cream)]">{p.title}</h3>
                <p className="text-sm text-[var(--cream)]/70 leading-relaxed">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* DEMO / PORTFOLIO */}
      <section id="demo" className="px-5 sm:px-8 py-20 sm:py-28 max-w-6xl mx-auto scroll-mt-20">
        <Reveal>
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-[var(--champagne)]">
              Demo
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Try the <em className="font-script italic text-[var(--champagne)]">Experience.</em>
            </h2>
            <p className="mt-3 text-sm text-[var(--cream)]/65 max-w-xl mx-auto">
              Empat pasangan, empat mood — masing-masing dibangun eksklusif dari
              momen prewedding mereka.
            </p>
          </div>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {portfolio.map((p, i) => (
            <Reveal key={p.couple} delay={i * 0.08}>
              <article
                className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--cream)]/10"
                style={{ background: p.gradient }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_50%_120%,rgba(0,0,0,0.5),transparent)]" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 gap-2">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--cream)]/70">
                    The Wedding Of
                  </span>
                  <h3 className="font-script italic text-4xl text-[var(--cream)]">
                    {p.couple}
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--cream)]/60 border border-[var(--cream)]/25 rounded-full px-3 py-0.5 mt-1">
                    {p.tag}
                  </span>
                </div>
                <div className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-[var(--cream)]/90 text-[var(--ink)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em]">
                  <Star size={11} className="fill-current text-[var(--champagne)]" />
                  Portfolio
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className="px-5 sm:px-8 py-20 sm:py-28 max-w-4xl mx-auto text-center scroll-mt-20">
        {/* Promo banner */}
        <Reveal>
          <div className="mb-10 inline-flex flex-col sm:flex-row items-center gap-3 rounded-2xl border border-[var(--terracotta)]/30 bg-[var(--terracotta)]/10 px-6 py-4">
            <CalendarHeart size={20} className="text-[var(--terracotta)]" />
            <p className="text-sm text-[var(--cream)]">
              <span className="font-semibold text-[var(--terracotta)]">June Delights ✨</span>{" "}
              Booking sekarang &amp; dapatkan{" "}
              <span className="font-semibold text-[var(--champagne)]">FREE Digital Guestbook</span>.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight">
            Siap wujudkan{" "}
            <em className="font-script italic text-[var(--champagne)]">undangan spesialmu?</em>
          </h2>
          <p className="mt-5 text-lg text-[var(--cream)]/70">
            Mulai dari <span className="text-[var(--champagne)] font-semibold">Rp950.000</span>. Slot terbatas setiap bulan.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="https://wa.me/6280000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--champagne)] text-[var(--ink)] px-7 py-3.5 text-sm font-semibold hover:bg-[var(--terracotta)] hover:text-[var(--cream)] transition-all"
            >
              Konsultasi &amp; Booking <ArrowRight size={16} />
            </Link>
            <Link
              href="/digital-guestbook"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--cream)]/25 text-[var(--cream)] px-7 py-3.5 text-sm font-semibold hover:bg-[var(--cream)]/5 transition-all"
            >
              Pelajari e-Guestbook
            </Link>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-5 sm:px-8 py-20 sm:py-28 max-w-6xl mx-auto scroll-mt-20">
        <Reveal>
          <div className="text-center mb-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[var(--champagne)]">
              FAQ
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Pertanyaan seputar custom prewedding.
            </h2>
          </div>
        </Reveal>
        <FAQList items={faqs} variant="dark" />
      </section>

      <footer className="px-6 py-10 border-t border-[var(--cream)]/10 text-center">
        <Link href="/" className="font-serif text-2xl text-[var(--cream)]">
          Karsa<span className="text-[var(--terracotta)]">.</span>
        </Link>
        <p className="mt-2 text-xs text-[var(--cream)]/45">
          Undangan yang mengerti hati · {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
