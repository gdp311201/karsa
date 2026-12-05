"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Check, Loader2, Send } from "lucide-react";

type Attendance = "Hadir" | "Tidak Hadir";

export function RsvpForm({ slug }: { slug: string }) {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<Attendance>("Hadir");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Mohon isi nama Anda terlebih dahulu.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          name: name.trim(),
          attendance,
          guests: attendance === "Hadir" ? guests : 0,
          message: message.trim(),
        }),
      });
      if (!res.ok) throw new Error("Gagal mengirim");
      setDone(true);
      toast.success("Terima kasih! Ucapan & konfirmasi Anda terkirim.");
      // Notify parent components via a custom event so the wishes wall refreshes.
      window.dispatchEvent(new CustomEvent("karsa:rsvp-added"));
    } catch {
      toast.error("Maaf, terjadi kendala. Coba lagi sebentar.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border border-[var(--champagne)]/40 bg-white/[0.04] p-8 flex flex-col items-center text-center gap-3"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--champagne)] text-[var(--ink)]">
          <Check size={22} />
        </div>
        <h3 className="font-serif text-2xl text-[var(--cream)]">
          Terima kasih, {name.split(" ")[0]}!
        </h3>
        <p className="text-sm text-[var(--cream)]/70 max-w-sm">
          Konfirmasi kehadiran dan ucapan Anda sudah kami terima. Kami menanti
          kehadiran Anda di hari bahagia.
        </p>
        <button
          onClick={() => {
            setDone(false);
            setName("");
            setMessage("");
            setGuests(1);
          }}
          className="mt-2 text-xs uppercase tracking-[0.2em] text-[var(--champagne)] hover:underline"
        >
          Kirim ucapan lain
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-[var(--ink)]/12 bg-white p-6 sm:p-8 flex flex-col gap-5"
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--charcoal)]/70">
          Nama
        </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama Anda"
          className="w-full rounded-lg border border-[var(--ink)]/15 bg-[var(--cream)]/40 px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--terracotta)] focus:bg-white transition-colors"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--charcoal)]/70">
          Konfirmasi Kehadiran
        </label>
        <div className="grid grid-cols-2 gap-3">
          {(["Hadir", "Tidak Hadir"] as Attendance[]).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setAttendance(opt)}
              className={`rounded-lg px-4 py-3 text-sm font-medium border transition-all ${
                attendance === opt
                  ? "border-[var(--terracotta)] bg-[var(--terracotta)] text-[var(--cream)]"
                  : "border-[var(--ink)]/15 bg-[var(--cream)]/40 text-[var(--charcoal)] hover:border-[var(--terracotta)]/50"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {attendance === "Hadir" && (
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--charcoal)]/70">
            Jumlah Tamu
          </label>
          <input
            type="number"
            min={1}
            max={10}
            value={guests}
            onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
            className="w-full rounded-lg border border-[var(--ink)]/15 bg-[var(--cream)]/40 px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--terracotta)] focus:bg-white transition-colors"
          />
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--charcoal)]/70">
          Ucapan & Doa
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          placeholder="Sampaikan ucapan untuk mempelai..."
          className="w-full rounded-lg border border-[var(--ink)]/15 bg-[var(--cream)]/40 px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--terracotta)] focus:bg-white transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink)] text-[var(--cream)] px-6 py-3.5 text-sm font-semibold hover:bg-[var(--terracotta)] disabled:opacity-60 transition-all"
      >
        {submitting ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Mengirim...
          </>
        ) : (
          <>
            <Send size={16} /> Kirim Konfirmasi
          </>
        )}
      </button>
    </form>
  );
}
