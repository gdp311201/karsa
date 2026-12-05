"use client";

import { useEffect, useState } from "react";

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export function Countdown({ target }: { target: string }) {
  const targetDate = new Date(target).getTime();
  // Lazy initializer reads time only on the client (avoids SSR/CSR mismatch).
  // The effect only subscribes to the interval — no synchronous setState in body.
  const [now, setNow] = useState(() =>
    typeof window !== "undefined" ? Date.now() : 0,
  );

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const mounted = now > 0;
  const diff = Math.max(0, targetDate - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const units = [
    { label: "Hari", value: days },
    { label: "Jam", value: hours },
    { label: "Menit", value: minutes },
    { label: "Detik", value: seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-4">
      {units.map((u) => (
        <div
          key={u.label}
          className="rounded-2xl border border-[var(--champagne)]/30 bg-white/[0.04] backdrop-blur-sm py-5 flex flex-col items-center"
        >
          <span className="font-serif text-3xl sm:text-4xl text-[var(--cream)] tabular-nums">
            {mounted ? pad(u.value) : "--"}
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[var(--cream)]/60">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
