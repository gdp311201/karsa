"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, QrCode, X } from "lucide-react";
import type { BankAccount } from "@/data/invitations/senja-arya-rani";
import { toast } from "sonner";

export function Amplop({
  banks,
  qrisLabel,
}: {
  banks: BankAccount[];
  qrisLabel: string;
}) {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (bank: BankAccount) => {
    navigator.clipboard
      .writeText(bank.number)
      .then(() => {
        setCopied(bank.bank);
        toast.success(`Nomor ${bank.bank} disalin.`);
        setTimeout(() => setCopied(null), 1800);
      })
      .catch(() => toast.error("Gagal menyalin."));
  };

  return (
    <div className="grid gap-5 sm:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-3">
        {banks.map((b) => (
          <div
            key={b.bank}
            className="rounded-2xl border border-[var(--ink)]/12 bg-white p-5 flex items-center justify-between gap-4"
          >
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--charcoal)]/60">
                {b.bank}
              </span>
              <span className="font-serif text-2xl text-[var(--ink)] tabular-nums tracking-wide">
                {b.number}
              </span>
              <span className="text-xs text-[var(--charcoal)]/70 mt-0.5">
                a.n. {b.holder}
              </span>
            </div>
            <button
              onClick={() => copy(b)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)]/15 px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--cream)] transition-all"
            >
              {copied === b.bank ? (
                <>
                  <Check size={14} /> Disalin
                </>
              ) : (
                <>
                  <Copy size={14} /> Salin
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      <QrisCard label={qrisLabel} />
    </div>
  );
}

function QrisCard({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-2xl border border-[var(--champagne)]/40 bg-gradient-to-br from-[var(--ink)] to-[#16302A] p-5 flex flex-col items-center justify-center gap-3 text-center hover:border-[var(--champagne)] transition-all"
      >
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-white/10 text-[var(--champagne)]">
          <QrCode size={32} />
        </div>
        <span className="text-sm font-medium text-[var(--cream)]">
          Scan QRIS
        </span>
        <span className="text-[10px] text-[var(--cream)]/60">{label}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="rounded-3xl bg-[var(--cream)] p-8 max-w-xs w-full flex flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-44 w-44 rounded-2xl bg-white border border-[var(--ink)]/10 p-3 flex items-center justify-center">
                {/* Stylized QR placeholder */}
                <svg viewBox="0 0 100 100" className="h-full w-full text-[var(--ink)]">
                  <rect x="0" y="0" width="100" height="100" fill="white" />
                  <g fill="currentColor">
                    {Array.from({ length: 64 }).map((_, i) => {
                      const x = (i % 8) * 12 + 2;
                      const y = Math.floor(i / 8) * 12 + 2;
                      const filled = (i * 7 + 3) % 3 !== 0;
                      return filled ? (
                        <rect key={i} x={x} y={y} width="11" height="11" rx="2" />
                      ) : null;
                    })}
                  </g>
                  <g fill="none" stroke="currentColor" strokeWidth="3">
                    <rect x="4" y="4" width="26" height="26" rx="4" />
                    <rect x="70" y="4" width="26" height="26" rx="4" />
                    <rect x="4" y="70" width="26" height="26" rx="4" />
                  </g>
                  <rect x="38" y="38" width="24" height="24" rx="4" fill="#B5634A" />
                </svg>
              </div>
              <p className="text-sm text-center text-[var(--charcoal)]">
                {label}
              </p>
              <button
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 text-xs text-[var(--charcoal)]/60 hover:text-[var(--terracotta)]"
              >
                <X size={14} /> Tutup
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
