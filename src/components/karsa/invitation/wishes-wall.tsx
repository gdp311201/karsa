"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Wish } from "@/data/invitations/wishes";
import { seedWishes } from "@/data/invitations/wishes";
import { Heart, Sparkles } from "lucide-react";

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return "baru saja";
  if (min < 60) return `${min} menit lalu`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} jam lalu`;
  const day = Math.floor(hr / 24);
  return `${day} hari lalu`;
}

export function WishesWall({ slug }: { slug: string }) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      const res = await fetch(`/api/rsvp?slug=${slug}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.wishes) && data.wishes.length > 0) {
          setWishes(data.wishes);
        } else {
          setWishes(seedWishes.filter((w) => w.slug === slug));
        }
      } else {
        setWishes(seedWishes.filter((w) => w.slug === slug));
      }
    } catch {
      setWishes(seedWishes.filter((w) => w.slug === slug));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
    const handler = () => refresh();
    window.addEventListener("karsa:rsvp-added", handler);
    return () => window.removeEventListener("karsa:rsvp-added", handler);
  }, [slug]);

  return (
    <div className="max-h-[28rem] overflow-y-auto karsa-scroll pr-1 space-y-4">
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-24 rounded-xl bg-white/40 animate-pulse"
            />
          ))}
        </div>
      ) : (
        <AnimatePresence initial={false}>
          {wishes.map((w) => (
            <motion.article
              key={w.id}
              layout
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-[var(--ink)]/10 bg-white p-5"
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--champagne)]/20 text-[var(--terracotta)]">
                    <Heart size={14} className="fill-current" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-[var(--ink)]">
                      {w.name}
                    </span>
                    <span className="text-[10px] text-[var(--charcoal)]/60">
                      {timeAgo(w.createdAt)}
                    </span>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.15em] px-2.5 py-1 rounded-full ${
                    w.attendance === "Hadir"
                      ? "bg-[var(--terracotta)]/15 text-[var(--terracotta)]"
                      : "bg-[var(--ink)]/8 text-[var(--charcoal)]/70"
                  }`}
                >
                  {w.attendance}
                  {w.attendance === "Hadir" && w.guests > 0
                    ? ` · ${w.guests}p`
                    : ""}
                </span>
              </div>
              <p className="text-sm text-[var(--charcoal)]/85 leading-relaxed">
                {w.message || "—"}
              </p>
              {w.aiReply ? (
                <div className="mt-3 rounded-xl border border-[var(--terracotta)]/25 bg-[var(--terracotta)]/[0.06] p-3">
                  <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-[var(--terracotta)]/15 px-2.5 py-0.5">
                    <Sparkles size={11} className="text-[var(--terracotta)]" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--terracotta)]">
                      Balasan AI
                    </span>
                  </div>
                  <p className="text-sm italic text-[var(--charcoal)]/80 leading-relaxed">
                    &ldquo;{w.aiReply}&rdquo;
                  </p>
                </div>
              ) : null}
            </motion.article>
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}
