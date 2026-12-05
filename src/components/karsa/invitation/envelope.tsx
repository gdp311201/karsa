"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function Envelope({
  initials,
  guestName,
  onOpen,
}: {
  initials: string;
  guestName?: string;
  onOpen: () => void;
}) {
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(false);

  const handleOpen = () => {
    if (opening || done) return;
    setOpening(true);
    // After flap + card animation, hand off.
    setTimeout(() => {
      setDone(true);
      onOpen();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 bg-[radial-gradient(120%_120%_at_50%_-10%,#1E3B33_0%,#0F1E1A_55%,#0A1512_100%)]"
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-[0.3em] text-[var(--champagne)] mb-3"
          >
            Karsa
          </motion.p>
          {guestName && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-sm text-[var(--cream)]/70 mb-8 text-center"
            >
              Kepada Yth. <span className="text-[var(--cream)]">{guestName}</span>
            </motion.p>
          )}

          {/* Envelope */}
          <motion.button
            type="button"
            onClick={handleOpen}
            aria-label="Buka undangan"
            className="relative h-64 w-72 sm:h-72 sm:w-80 select-none focus:outline-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Envelope body */}
            <div className="absolute inset-0 rounded-b-2xl rounded-t-md bg-gradient-to-b from-[#C9A96A] to-[#B08F4E] shadow-2xl shadow-black/40 overflow-hidden">
              {/* inner card (slides up) */}
              <motion.div
                className="absolute inset-x-3 bottom-3 top-10 rounded-lg bg-[var(--cream)] shadow-inner"
                animate={
                  opening
                    ? { y: -140, opacity: 1, rotate: 0 }
                    : { y: 0, opacity: 1 }
                }
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: opening ? 0.35 : 0 }}
              >
                <div className="flex h-full flex-col items-center justify-center gap-2 text-[var(--ink)]">
                  <span className="font-script text-5xl italic text-[var(--terracotta)]">
                    {initials}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--charcoal)]/60">
                    Undangan Pernikahan
                  </span>
                </div>
              </motion.div>

              {/* Flap (top triangle) */}
              <motion.div
                className="absolute inset-x-0 top-0 h-0"
                style={{
                  borderBottom: "92px solid #C9A96A",
                  borderLeft: "144px solid transparent",
                  borderRight: "144px solid transparent",
                  transformOrigin: "top center",
                }}
                animate={opening ? { rotateX: 180 } : { rotateX: 0 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              />

              {/* Wax seal */}
              <motion.div
                className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 h-14 w-14 rounded-full bg-[var(--terracotta)] flex items-center justify-center text-[var(--cream)] font-serif text-lg shadow-lg"
                animate={
                  opening
                    ? { opacity: 0, scale: 0.6 }
                    : { opacity: 1, scale: 1 }
                }
                transition={{ duration: 0.3 }}
              >
                {initials.charAt(0)}
              </motion.div>
            </div>
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ delay: 1 }}
            className="mt-10 text-sm text-[var(--cream)]/80 flex items-center gap-2"
          >
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              <ChevronDown size={16} />
            </motion.span>
            Ketuk untuk membuka
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
