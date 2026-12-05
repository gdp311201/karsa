"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { GalleryImage } from "@/data/invitations/senja-arya-rani";

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<GalleryImage | null>(null);

  return (
    <>
      <div className="columns-2 sm:columns-3 gap-4 [&>*]:mb-4">
        {images.map((img, i) => (
          <motion.button
            key={img.id}
            onClick={() => setActive(img)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            className="group relative block w-full overflow-hidden rounded-2xl border border-[var(--ink)]/10"
            style={{ breakInside: "avoid" }}
          >
            <div
              className="aspect-[3/4] w-full"
              style={{ background: img.gradient }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <span className="text-xs text-white/90 font-medium">
                {img.alt}
              </span>
            </div>
            <span className="absolute top-3 left-3 text-[10px] uppercase tracking-[0.2em] text-white/70 font-semibold">
              {String(i + 1).padStart(2, "0")}
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl"
              style={{ background: active.gradient }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute inset-0 flex items-end p-6 bg-gradient-to-t from-black/40 to-transparent">
                <span className="text-white font-serif text-lg">{active.alt}</span>
              </div>
              <button
                onClick={() => setActive(null)}
                className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                aria-label="Tutup"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
