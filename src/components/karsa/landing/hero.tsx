"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[var(--ink)]"
    >
      {/* Parallax background — CSS gradient + floral SVG motif (no remote dependency) */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,#1E3B33_0%,#0F1E1A_55%,#0A1512_100%)]" />
        <div className="absolute inset-0 opacity-50 bg-[radial-gradient(60%_60%_at_70%_30%,rgba(201,169,106,0.18)_0%,transparent_60%)]" />
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(50%_50%_at_20%_70%,rgba(181,99,74,0.22)_0%,transparent_55%)]" />

        {/* Floral SVG motif */}
        <svg
          className="absolute -right-20 top-10 w-[480px] h-[480px] opacity-[0.13] text-[var(--champagne)]"
          viewBox="0 0 200 200"
          fill="none"
        >
          <g stroke="currentColor" strokeWidth="0.6">
            {Array.from({ length: 12 }).map((_, i) => (
              <ellipse
                key={i}
                cx="100"
                cy="100"
                rx="12"
                ry="46"
                transform={`rotate(${i * 30} 100 100)`}
              />
            ))}
            <circle cx="100" cy="100" r="6" fill="currentColor" />
          </g>
        </svg>
        <svg
          className="absolute -left-24 bottom-0 w-[360px] h-[360px] opacity-[0.10] text-[var(--champagne)]"
          viewBox="0 0 200 200"
          fill="none"
        >
          <g stroke="currentColor" strokeWidth="0.6">
            {Array.from({ length: 8 }).map((_, i) => (
              <path
                key={i}
                d="M100 20 C 120 60, 120 140, 100 180 C 80 140, 80 60, 100 20 Z"
                transform={`rotate(${i * 45} 100 100)`}
              />
            ))}
          </g>
        </svg>

        {/* vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_50%,transparent_40%,rgba(10,21,18,0.6)_100%)]" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 min-h-[100svh] flex flex-col items-center justify-center text-center px-6"
      >
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-xs sm:text-sm font-medium uppercase tracking-[0.35em] text-[var(--champagne)] mb-6"
        >
          Karsa — Undangan yang mengerti hati
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[2.6rem] leading-[1.05] sm:text-6xl md:text-7xl lg:text-[5.2rem] text-[var(--cream)] max-w-4xl tracking-tight"
        >
          Undangan yang tamu Anda akan{" "}
          <em className="not-italic font-script italic text-[var(--champagne)] font-medium">
            ingat
          </em>
          .
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-7 max-w-xl text-base sm:text-lg text-[var(--cream)]/75 leading-relaxed"
        >
          Momen pertama dimulai saat tamu membuka undangan. Karsa membantu Anda
          menyampaikan cerita — bukan sekadar informasi acara.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            href="/#paket"
            className="group inline-flex items-center justify-center rounded-full bg-[var(--champagne)] text-[var(--ink)] px-8 py-4 text-sm font-semibold shadow-lg shadow-black/20 hover:bg-[var(--terracotta)] hover:text-[var(--cream)] transition-all"
          >
            Buat Undangan
          </Link>
          <Link
            href="/#koleksi"
            className="inline-flex items-center justify-center rounded-full border border-[var(--cream)]/30 text-[var(--cream)] px-8 py-4 text-sm font-medium hover:border-[var(--champagne)] hover:text-[var(--champagne)] transition-all backdrop-blur-sm"
          >
            Lihat Koleksi Desain
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[var(--cream)]/60"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Gulir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
