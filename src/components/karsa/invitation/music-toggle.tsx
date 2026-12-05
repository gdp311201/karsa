"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Karsa music widget — Elixir Royal-style floating control.
 * 44px circle, 1px gold border, music-note SVG that rotates slowly
 * (8s linear infinite) while playing; click toggles a subtle scale pulse.
 */
export function MusicToggle({
  src,
  className,
  autoPlay = false,
}: {
  src: string;
  className?: string;
  autoPlay?: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.volume = 0.45;
    if (autoPlay) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {
          // Autoplay blocked by browser — wait for user gesture. Toggle still works.
          setPlaying(false);
        });
    }
  }, [autoPlay]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setFailed(true));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} preload="none" onError={() => setFailed(true)} />
      <motion.button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Matikan musik" : "Putar musik"}
        whileTap={{ scale: 0.88 }}
        animate={playing ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          playing
            ? { duration: 2.4, ease: "easeInOut", repeat: Infinity }
            : { duration: 0.2 }
        }
        className={cn(
          "inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md shadow-lg transition-colors",
          playing
            ? "border-[var(--champagne)] bg-[var(--champagne)]/15 text-[var(--champagne)]"
            : "border-[var(--champagne)]/60 bg-black/40 text-[var(--champagne)] hover:border-[var(--champagne)]",
          className,
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {playing ? (
            <motion.span
              key="on"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, rotate: 360 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.2 },
                rotate: { duration: 8, ease: "linear", repeat: Infinity },
              }}
              className="relative flex items-center justify-center"
            >
              <MusicNoteIcon />
            </motion.span>
          ) : (
            <motion.span
              key="off"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Music size={18} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
      {failed && (
        <span className="sr-only" role="status">
          Catatan: berkas audio tidak dapat dimuat di lingkungan ini, tombol
          tetap dapat ditekan untuk efek visual.
        </span>
      )}
    </>
  );
}

/** Single gold music-note glyph (filled), sized to fit the 44px circle. */
function MusicNoteIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9 17V5l10-2v12" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="6.5" cy="17" r="2.6" />
      <circle cx="16.5" cy="15" r="2.6" />
    </svg>
  );
}
