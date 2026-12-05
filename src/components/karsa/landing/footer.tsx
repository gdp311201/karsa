import Link from "next/link";
import { Instagram, Music2, MessageCircle } from "lucide-react";

const cols = [
  {
    title: "Produk",
    items: [
      { label: "Undangan Digital", href: "/#paket" },
      { label: "e-Guestbook", href: "/digital-guestbook" },
      { label: "Custom Prewedding", href: "/custom-prewedding" },
      { label: "Koleksi Desain", href: "/#koleksi" },
      { label: "AI Features", href: "/#ai" },
    ],
  },
  {
    title: "Perusahaan",
    items: [
      { label: "Tentang", href: "/#" },
      { label: "Testimoni", href: "/#testimoni" },
      { label: "FAQ", href: "/#faq" },
      { label: "Kontak", href: "/#" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Syarat & Ketentuan", href: "/#" },
      { label: "Kebijakan Privasi", href: "/#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--cream)] mt-auto">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <span className="font-serif text-3xl tracking-tight">
              Karsa<span className="text-[var(--champagne)]">.</span>
            </span>
            <p className="text-sm text-[var(--cream)]/70 max-w-xs leading-relaxed">
              Undangan yang mengerti hati. Platform undangan pernikahan digital
              dengan personalisasi AI untuk setiap tamu.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                aria-label="Instagram Karsa"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--cream)]/20 hover:border-[var(--champagne)] hover:text-[var(--champagne)] transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                aria-label="TikTok Karsa"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--cream)]/20 hover:border-[var(--champagne)] hover:text-[var(--champagne)] transition-colors"
              >
                <Music2 size={18} />
              </a>
              <a
                href="#"
                aria-label="WhatsApp Karsa"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--cream)]/20 hover:border-[var(--champagne)] hover:text-[var(--champagne)] transition-colors"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="flex flex-col gap-3">
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--champagne)]">
                {c.title}
              </h4>
              <ul className="flex flex-col gap-2">
                {c.items.map((it) => (
                  <li key={it.label}>
                    <Link
                      href={it.href}
                      className="text-sm text-[var(--cream)]/70 hover:text-[var(--cream)] transition-colors"
                    >
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-[var(--cream)]/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--cream)]/50">
            &copy; {new Date().getFullYear()} Karsa. Dibuat dengan hati di Indonesia.
          </p>
          <p className="text-xs text-[var(--cream)]/50">
            karsa.id — Undangan yang mengerti hati.
          </p>
        </div>
      </div>
    </footer>
  );
}
