import { SubNavbar } from "@/components/karsa/landing/sub-navbar";
import { Reveal } from "@/components/karsa/reveal";
import {
  QrCode,
  Search,
  Edit3,
  LayoutDashboard,
  Crown,
  Sparkles,
  ArrowRight,
  Check,
} from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "#why" },
  { label: "The Process", href: "#steps" },
  { label: "Free Consult", href: "#consult" },
];

const whyPoints = [
  {
    icon: QrCode,
    title: "Seamless Check-in",
    body:
      "Tiga mekanisme check-in yang fleksibel untuk setiap tamu. Pilih satu, atau gabungkan ketiganya — tamu Anda tetap merasa dihormati, bukan diadministrasikan.",
    sub: [
      { icon: QrCode, label: "Scan QR", desc: "Tamu pindai QR di undangan, check-in < 2 detik." },
      { icon: Search, label: "Cari Nama", desc: "Cari nama tamu di daftar, ketuk untuk konfirmasi." },
      { icon: Edit3, label: "Input Manual", desc: "Walk-in tamu? Daftar langsung di meja, tetap rapi." },
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Real-time & Integrated",
    body:
      "Satu dashboard untuk semua: jumlah pax live, tamu VIP, nomor meja, hingga pendataan angpao. Panitia Anda tidak perlu lagi berlarian dengan clipboard.",
  },
  {
    icon: Crown,
    title: "Modern & Elegant Touch",
    body:
      "Antarmuka yang tenang dan berkelas. Tablet di meja tamu terasa seperti bagian dari dekorasi, bukan mesin kasir. Setiap interaksi terasa seperti disambut.",
  },
];

const steps = [
  {
    n: "01",
    title: "Undangan Terkirim",
    body:
      "Tamu menerima undangan digital Karsa. Setiap undangan membawa QR unik per tamu — siap dipindai di hari-H.",
  },
  {
    n: "02",
    title: "RSVP Otomatis",
    body:
      "Tamu mengonfirmasi kehadiran dari dalam undangan. Daftar tamu tersusun otomatis, lengkap dengan jumlah pax.",
  },
  {
    n: "03",
    title: "Check-in Hari-H",
    body:
      "Panitia di gerbang memindai QR / mencari nama / input manual. Status hadir terupdate real-time ke dashboard utama.",
  },
  {
    n: "04",
    title: "Live Dashboard",
    body:
      "Nomor meja, tamu VIP, pendataan angpao, dan statistik kehadiran — semua dalam satu layar yang bisa Anda pantau dari mana pun.",
  },
];

export default function DigitalGuestbookPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--ink)] text-[var(--cream)]">
      <SubNavbar links={navLinks} ctaLabel="Konsultasi Gratis" ctaHref="#consult" />

      {/* HERO */}
      <section className="relative min-h-[92svh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,#1E2620_0%,#0E1410_60%,#080C09_100%)]" />
          <div className="absolute inset-0 opacity-50 bg-[radial-gradient(60%_60%_at_70%_30%,rgba(201,169,106,0.18)_0%,transparent_60%)]" />
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(50%_50%_at_20%_75%,rgba(181,99,74,0.2)_0%,transparent_55%)]" />
        </div>

        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--champagne)]/30 bg-[var(--champagne)]/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--champagne)]">
            <Sparkles size={12} /> e-Guestbook by Karsa
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-6 font-serif text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight text-[var(--cream)]">
            A perfect <em className="text-[var(--champagne)] not-italic font-script italic">entrance</em> for your wedding
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-5 max-w-xl text-base sm:text-lg text-[var(--cream)]/70 leading-relaxed">
            Registrasi tamu yang cepat, akurat, dan elegan untuk hari spesialmu.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="#consult"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--champagne)] text-[var(--ink)] px-7 py-3.5 text-sm font-semibold hover:bg-[var(--terracotta)] hover:text-[var(--cream)] transition-all"
            >
              Konsultasi Gratis <ArrowRight size={16} />
            </Link>
            <Link
              href="/#koleksi"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--cream)]/25 text-[var(--cream)] px-7 py-3.5 text-sm font-semibold hover:bg-[var(--cream)]/5 transition-all"
            >
              Lihat Koleksi Desain
            </Link>
          </div>
        </Reveal>
      </section>

      {/* WHY */}
      <section id="why" className="px-5 sm:px-8 py-20 sm:py-28 max-w-6xl mx-auto scroll-mt-20">
        <Reveal>
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-[var(--champagne)]">
              Why e-Guestbook
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Check-in yang terasa seperti disambut.
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {whyPoints.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="h-full rounded-2xl border border-[var(--cream)]/10 bg-white/[0.03] p-7 flex flex-col gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--champagne)]/15 text-[var(--champagne)]">
                  <p.icon size={20} />
                </span>
                <h3 className="font-serif text-2xl text-[var(--cream)]">{p.title}</h3>
                <p className="text-sm text-[var(--cream)]/70 leading-relaxed">{p.body}</p>
                {p.sub ? (
                  <ul className="mt-2 space-y-3 border-t border-[var(--cream)]/10 pt-4">
                    {p.sub.map((s) => (
                      <li key={s.label} className="flex items-start gap-3">
                        <s.icon size={16} className="text-[var(--terracotta)] mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-[var(--cream)]">{s.label}</p>
                          <p className="text-xs text-[var(--cream)]/60">{s.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STEPS */}
      <section id="steps" className="px-5 sm:px-8 py-20 sm:py-28 max-w-6xl mx-auto scroll-mt-20 bg-white/[0.02] rounded-3xl border border-[var(--cream)]/10">
        <Reveal>
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-[var(--champagne)]">
              The Process
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Step-by-step, dari undangan ke hari-H.
            </h2>
          </div>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <article className="rounded-2xl border border-[var(--cream)]/10 bg-[var(--ink)]/40 p-6 flex flex-col gap-3 h-full">
                <span className="font-serif text-4xl text-[var(--champagne)]/40">{s.n}</span>
                <h3 className="font-serif text-xl text-[var(--cream)]">{s.title}</h3>
                <p className="text-sm text-[var(--cream)]/65 leading-relaxed">{s.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONSULT */}
      <section id="consult" className="px-5 sm:px-8 py-20 sm:py-28 max-w-4xl mx-auto text-center scroll-mt-20">
        <Reveal>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight">
            Siap buat <em className="font-script italic text-[var(--champagne)]">kesan modern</em> untuk hari spesialmu?
          </h2>
          <p className="mt-5 text-lg text-[var(--cream)]/70">
            Mulai dari <span className="text-[var(--champagne)] font-semibold">Rp1.050.000</span>, sudah termasuk undangan digital gratis.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="https://wa.me/6280000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--champagne)] text-[var(--ink)] px-7 py-3.5 text-sm font-semibold hover:bg-[var(--terracotta)] hover:text-[var(--cream)] transition-all"
            >
              Konsultasi Gratis <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>

        {/* Cross-links */}
        <Reveal delay={0.15}>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 text-left">
            <Link
              href="/custom-prewedding"
              className="group rounded-2xl border border-[var(--cream)]/10 bg-white/[0.03] p-6 hover:border-[var(--champagne)]/40 transition-all"
            >
              <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--champagne)]">Lihat juga</p>
              <p className="mt-1 font-serif text-xl text-[var(--cream)]">Custom Prewedding</p>
              <p className="mt-1 text-sm text-[var(--cream)]/60">Undangan 3D immersive dari momen preweddingmu.</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm text-[var(--champagne)] group-hover:gap-2 transition-all">
                Pelajari <ArrowRight size={14} />
              </span>
            </Link>
            <Link
              href="/#koleksi"
              className="group rounded-2xl border border-[var(--cream)]/10 bg-white/[0.03] p-6 hover:border-[var(--champagne)]/40 transition-all"
            >
              <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--champagne)]">Lihat juga</p>
              <p className="mt-1 font-serif text-xl text-[var(--cream)]">Signature Design Collection</p>
              <p className="mt-1 text-sm text-[var(--cream)]/60">Tiga belas desain, dua seri — ELEGANT & IMMERSIVE.</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm text-[var(--champagne)] group-hover:gap-2 transition-all">
                Pelajari <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </Reveal>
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
