"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import type { InvitationData } from "@/data/invitation-template";
import { Envelope } from "./envelope";
import { MusicToggle } from "./music-toggle";
import { Countdown } from "./countdown";
import { RsvpForm } from "./rsvp-form";
import { WishesWall } from "./wishes-wall";
import { Amplop } from "./amplop";
import { Gallery } from "./gallery";
import {
  moveUp,
  fadeSlow,
  fadeIn,
  pulse,
  slideDown,
  revealProps,
  staggerContainer,
} from "./motion-variants";
import {
  CalendarPlus,
  MapPin,
  Clock,
  Sparkles,
  Shirt,
  Video,
  Gift,
  Heart,
} from "lucide-react";

function formatEnglishDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      weekday: "long",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function formatLongDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function buildGcalLink(data: InvitationData) {
  const ev = data.events[0];
  if (!ev) return "#";
  const start = new Date(ev.date);
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const fmt = (d: Date) =>
    d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const text = `Undangan Pernikahan ${data.couple.namesLine}`;
  const details = `${ev.title} — ${ev.time}`;
  const location = `${ev.venue}, ${ev.address}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    text,
  )}&dates=${fmt(start)}/${fmt(end)}&details=${encodeURIComponent(
    details,
  )}&location=${encodeURIComponent(location)}`;
}

// Granular nav matching ELIXIR's 17-section structure (spec §6c).
// Each id maps to a snap-start section so nav clicks glide to the
// right snap point under scroll-snap-type: y mandatory.
const NAV_ITEMS = [
  { id: "cover", label: "Home" },
  { id: "groom", label: "Groom" },
  { id: "bride", label: "Bride" },
  { id: "love-story", label: "Love Story" },
  { id: "countdown", label: "Countdown" },
  { id: "acara", label: "Acara" },
  { id: "rsvp", label: "RSVP" },
  { id: "wishes", label: "Ucapan" },
  { id: "galeri", label: "Galeri" },
  { id: "amplop", label: "Amplop" },
];

export function InvitationExperience({ data }: { data: InvitationData }) {
  const [opened, setOpened] = useState(false);
  const [guestName, setGuestName] = useState<string | undefined>();
  const [activeSection, setActiveSection] = useState("cover");

  const coverRef = useRef<HTMLElement>(null);
  const { scrollYProgress: coverScroll } = useScroll({
    target: coverRef,
    offset: ["start start", "end start"],
  });
  // Cover parallax: background drifts down 0→150px, cover text fades out by 30% scroll.
  const coverBgY = useTransform(coverScroll, [0, 1], [0, 150]);
  const coverTextOpacity = useTransform(coverScroll, [0, 0.3], [1, 0]);
  const coverTextY = useTransform(coverScroll, [0, 0.3], [0, -40]);

  const immersive = data.tone === "immersive";
  const accentSym = data.accentSym ?? "&";

  // Elegant = pure black per Elixir Royal audit; Immersive keeps nature palette.
  const rootBg = immersive
    ? "bg-[radial-gradient(120%_120%_at_50%_-10%,#1E2620_0%,#0E1410_55%,#080C09_100%)]"
    : "bg-[#0A0A0A]";

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const to = params.get("to");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (to) setGuestName(decodeURIComponent(to));
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  // ELIXIR LIVE AUDIT (round 2, agent-browser computed styles):
  //   html.scrollSnapType  = "y mandatory"
  //   body.scrollSnapType  = "y mandatory"   ← both, not just html
  //   html.scrollBehavior  = "smooth"
  //   body.background      = rgb(0,0,0)       ← pure black
  //   section min-height   = 577px (NOT 100vh) — peek of next section visible
  //   section scroll-snap-align: start (17 sections)
  // We match exactly: y mandatory on BOTH html & body, no desktop proximity
  // relaxation (Elixir is mandatory everywhere). Applied only after envelope
  // opens so the envelope gate still works untouched.
  useEffect(() => {
    if (!opened || typeof window === "undefined") return;
    const html = document.documentElement;
    const body = document.body;
    const apply = () => {
      html.style.scrollSnapType = "y mandatory";
      html.style.scrollBehavior = "smooth";
      body.style.scrollSnapType = "y mandatory";
    };
    apply();
    return () => {
      html.style.scrollSnapType = "";
      html.style.scrollBehavior = "";
      body.style.scrollSnapType = "";
    };
  }, [opened]);

  useEffect(() => {
    if (!opened) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    NAV_ITEMS.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [opened]);

  const gcal = useMemo(() => buildGcalLink(data), [data]);

  return (
    <div className={`${rootBg} text-[var(--cream)] font-[family-name:var(--font-inter)]`}>
      <Envelope
        initials={data.couple.initials}
        guestName={guestName}
        onOpen={() => setOpened(true)}
      />

      {/* Body sections are always rendered so refs (e.g. coverRef for
          framer-motion useScroll) hydrate on first mount. The Envelope
          overlay (z-[60] fixed) covers everything until the user opens
          it; body overflow is locked to hidden until `opened` is true. */}
      {/* STICKY NAV */}
          <nav className="fixed top-0 inset-x-0 z-40 border-b border-[var(--cream)]/10 bg-black/70 backdrop-blur-md">
            <div className="mx-auto flex h-12 max-w-5xl items-center justify-between gap-2 px-4 sm:px-6">
              <Link
                href="#cover"
                className="font-[family-name:var(--font-cormorant)] text-sm tracking-tight text-[var(--champagne)]"
              >
                {data.couple.namesLine}
              </Link>
              <ul className="hidden md:flex items-center gap-5 overflow-x-auto">
                {NAV_ITEMS.map((n) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      className={`whitespace-nowrap font-[family-name:var(--font-metropolis)] text-[11px] uppercase tracking-[0.3em] transition-colors ${
                        activeSection === n.id
                          ? "text-[var(--champagne)]"
                          : "text-[var(--cream)]/55 hover:text-[var(--cream)]"
                      }`}
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#rsvp"
                className="md:hidden font-[family-name:var(--font-metropolis)] text-[11px] uppercase tracking-[0.3em] text-[var(--champagne)]"
              >
                RSVP
              </a>
            </div>
          </nav>

          {/* COVER — parallax + reveal flow matching Elixir Royal audit */}
          <section
            id="cover"
            ref={coverRef}
            className="relative min-h-[577px] snap-start flex flex-col items-center justify-center text-center px-6 overflow-hidden pt-12"
          >
            <motion.div
              style={{ y: coverBgY }}
              className="absolute inset-0 -z-10"
            >
              <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_30%,rgba(201,169,106,0.18)_0%,transparent_60%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_25%_75%,rgba(181,99,74,0.18)_0%,transparent_55%)]" />
              <svg
                className="absolute -right-16 top-10 w-[420px] h-[420px] opacity-[0.12] text-[var(--champagne)]"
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
                </g>
              </svg>
              {/* Full-bleed dark overlay for text legibility
                  (Elixir ::before bg-photo + scrim treatment, §6c) */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
            </motion.div>

            <motion.div
              style={{ opacity: coverTextOpacity, y: coverTextY }}
              className="flex flex-col items-center"
            >
              {/* THE WEDDING OF — Metropolis, letterspaced */}
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
                className="font-[family-name:var(--font-metropolis)] text-[12px] sm:text-[14px] uppercase tracking-[0.3em] text-[var(--cream)]/85"
              >
                The Wedding Of
              </motion.span>

              {/* Big Cormorant names + & */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 1, ease: "easeOut" }}
                className="mt-6 font-[family-name:var(--font-cormorant)] italic text-5xl sm:text-6xl md:text-7xl text-[var(--cream)] leading-none"
              >
                {data.couple.groom.nickname}
                <span className="text-[var(--champagne)]"> {accentSym} </span>
                {data.couple.bride.nickname}
              </motion.h1>

              {/* Date — Metropolis uppercase */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 1, ease: "easeOut" }}
                className="mt-6 font-[family-name:var(--font-metropolis)] text-[12px] sm:text-[13px] uppercase tracking-[0.3em] text-[var(--cream)]/75"
              >
                {formatEnglishDate(data.events[0].date)}
              </motion.p>

              {/* Dear, Guest + apology */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75, duration: 1 }}
                className="mt-6 font-[family-name:var(--font-cormorant)] italic text-lg text-[var(--champagne)]"
              >
                Dear, {guestName ?? "Guest"}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.85, duration: 1 }}
                className="mt-2 text-[10px] sm:text-[11px] text-[var(--cream)]/45 max-w-sm"
              >
                {data.apologyLine}
              </motion.p>

              {/* Big initials + hashtag */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                className="mt-8 flex items-center gap-4 sm:gap-8"
              >
                <span className="font-[family-name:var(--font-cormorant)] text-7xl sm:text-8xl text-[var(--cream)]/90 leading-none">
                  {data.couple.groom.bigInitial}
                </span>
                <span className="font-[family-name:var(--font-cormorant)] italic text-3xl sm:text-4xl text-[var(--champagne)]">
                  {accentSym}
                </span>
                <span className="font-[family-name:var(--font-cormorant)] text-7xl sm:text-8xl text-[var(--cream)]/90 leading-none">
                  {data.couple.bride.bigInitial}
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="mt-4 font-[family-name:var(--font-metropolis)] text-[11px] uppercase tracking-[0.3em] text-[var(--champagne)]/80"
              >
                {data.couple.hashtag}
              </motion.p>

              {/* Verse pull-quote — closing of cover flow */}
              <motion.blockquote
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 1, ease: "easeOut" }}
                className="mt-10 max-w-xl"
              >
                <p className="font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl leading-relaxed text-[var(--cream)]/85">
                  &ldquo;{data.openingVerse.text}&rdquo;
                </p>
                <footer className="mt-4 font-[family-name:var(--font-metropolis)] text-[10px] uppercase tracking-[0.3em] text-[var(--champagne)]">
                  — {data.openingVerse.source}
                </footer>
              </motion.blockquote>
            </motion.div>

            {/* Fixed music widget */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="fixed bottom-6 right-6 z-50"
            >
              <MusicToggle src={data.music.src} autoPlay />
            </motion.div>

            {/* CSS+SVG scroll indicator: thin gold line + diamond chevron, slideDown + pulse */}
            <ScrollIndicator />
          </section>

          {/* GROOM — own snap section (Elixir §6c: 1 person per section) */}
          <InvSection id="groom">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col items-center text-center gap-5 max-w-md mx-auto"
            >
              <motion.div
                variants={moveUp}
                className="h-32 w-32 rounded-full flex items-center justify-center font-[family-name:var(--font-cormorant)] text-5xl text-[var(--cream)] shadow-2xl"
                style={{ background: data.couple.groom.accent }}
              >
                {data.couple.groom.monogram}
              </motion.div>
              <motion.div variants={fadeSlow}>
                <span className="font-[family-name:var(--font-metropolis)] text-[12px] uppercase tracking-[0.3em] text-[var(--champagne)]">
                  The GROOM
                </span>
                <h2 className="mt-2 font-[family-name:var(--font-cormorant)] italic text-4xl text-[var(--cream)]">
                  {data.couple.groom.nickname}
                </h2>
                <p className="text-sm text-[var(--cream)]/60 mt-1">
                  {data.couple.groom.name}
                </p>
              </motion.div>
              <motion.p
                variants={fadeSlow}
                className="text-sm text-[var(--cream)]/70 leading-relaxed max-w-sm font-[family-name:var(--font-cormorant)]"
              >
                {data.couple.groom.bio}
              </motion.p>
              <motion.div
                variants={fadeSlow}
                className="text-xs text-[var(--cream)]/55 pt-4 border-t border-[var(--cream)]/10 w-full"
              >
                <p>{data.couple.groom.role} dari</p>
                <p className="text-[var(--cream)]/75 mt-1">{data.couple.groom.father}</p>
                <p className="text-[var(--cream)]/75">{data.couple.groom.mother}</p>
                {data.couple.groom.igHandle ? (
                  <p className="mt-2 text-[var(--champagne)]">{data.couple.groom.igHandle}</p>
                ) : null}
              </motion.div>
            </motion.div>
          </InvSection>

          {/* BRIDE — own snap section */}
          <InvSection id="bride">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col items-center text-center gap-5 max-w-md mx-auto"
            >
              <motion.div
                variants={moveUp}
                className="h-32 w-32 rounded-full flex items-center justify-center font-[family-name:var(--font-cormorant)] text-5xl text-[var(--cream)] shadow-2xl"
                style={{ background: data.couple.bride.accent }}
              >
                {data.couple.bride.monogram}
              </motion.div>
              <motion.div variants={fadeSlow}>
                <span className="font-[family-name:var(--font-metropolis)] text-[12px] uppercase tracking-[0.3em] text-[var(--champagne)]">
                  The BRIDE
                </span>
                <h2 className="mt-2 font-[family-name:var(--font-cormorant)] italic text-4xl text-[var(--cream)]">
                  {data.couple.bride.nickname}
                </h2>
                <p className="text-sm text-[var(--cream)]/60 mt-1">
                  {data.couple.bride.name}
                </p>
              </motion.div>
              <motion.p
                variants={fadeSlow}
                className="text-sm text-[var(--cream)]/70 leading-relaxed max-w-sm font-[family-name:var(--font-cormorant)]"
              >
                {data.couple.bride.bio}
              </motion.p>
              <motion.div
                variants={fadeSlow}
                className="text-xs text-[var(--cream)]/55 pt-4 border-t border-[var(--cream)]/10 w-full"
              >
                <p>{data.couple.bride.role} dari</p>
                <p className="text-[var(--cream)]/75 mt-1">{data.couple.bride.father}</p>
                <p className="text-[var(--cream)]/75">{data.couple.bride.mother}</p>
                {data.couple.bride.igHandle ? (
                  <p className="mt-2 text-[var(--champagne)]">{data.couple.bride.igHandle}</p>
                ) : null}
              </motion.div>
            </motion.div>
          </InvSection>

          {/* LOVE STORY — timeline with AI badge */}
          <InvSection id="love-story">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="text-center mb-12"
            >
              <motion.span
                variants={moveUp}
                className="font-[family-name:var(--font-metropolis)] text-[12px] uppercase tracking-[0.3em] text-[var(--champagne)]"
              >
                Love Story
              </motion.span>
              <motion.h2
                variants={moveUp}
                className="mt-5 font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl"
              >
                Bagaimana kami bertemu
              </motion.h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="relative max-w-2xl mx-auto"
            >
              <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--champagne)]/40 to-transparent sm:-translate-x-1/2" />
              <div className="space-y-12">
                {data.loveStoryChapters.map((ch, i) => (
                  <motion.article
                    key={ch.phase}
                    variants={fadeSlow}
                    className={`relative pl-12 sm:pl-0 sm:w-1/2 ${
                      i % 2 === 0
                        ? "sm:ml-auto sm:pl-12 sm:text-left"
                        : "sm:pr-12 sm:text-right"
                    }`}
                  >
                    <span
                      className={`absolute top-1 left-4 sm:left-auto h-3 w-3 rounded-full bg-[var(--champagne)] ring-4 ring-[var(--champagne)]/20 sm:-translate-x-1/2 ${
                        i % 2 === 0 ? "sm:-left-1" : "sm:-right-1 sm:translate-x-1/2"
                      }`}
                    />
                    <span className="font-[family-name:var(--font-metropolis)] text-[11px] uppercase tracking-[0.3em] text-[var(--champagne)]">
                      {ch.phase}
                    </span>
                    <h3 className="mt-1 font-[family-name:var(--font-cormorant)] italic text-2xl text-[var(--cream)]">
                      {ch.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--cream)]/75">
                      {ch.body}
                    </p>
                  </motion.article>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeSlow}
              {...revealProps}
              className="mt-10 flex flex-col items-center gap-3"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--champagne)]/30 bg-[var(--champagne)]/[0.08] px-4 py-2">
                <Sparkles size={14} className="text-[var(--champagne)]" />
                <span className="font-[family-name:var(--font-metropolis)] text-[10px] uppercase tracking-[0.25em] text-[var(--champagne)]">
                  Ditulis dengan AI Karsa
                </span>
              </div>
              <span className="font-[family-name:var(--font-metropolis)] text-[10px] uppercase tracking-[0.3em] text-[var(--cream)]/45">
                Scroll to read more
              </span>
            </motion.div>
          </InvSection>

          {/* COUNTDOWN — own snap section (split from old combined Acara) */}
          <InvSection id="countdown">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="text-center mb-8"
            >
              <motion.span
                variants={moveUp}
                className="font-[family-name:var(--font-metropolis)] text-[12px] uppercase tracking-[0.3em] text-[var(--champagne)]"
              >
                Almost time for our celebration
              </motion.span>
              <motion.h2
                variants={moveUp}
                className="mt-4 font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl"
              >
                Hitung mundur
              </motion.h2>
            </motion.div>
            <motion.div
              variants={fadeSlow}
              {...revealProps}
              className="rounded-3xl border border-[var(--cream)]/12 bg-white/[0.03] p-7 sm:p-10 max-w-2xl mx-auto"
            >
              <Countdown target={data.countdownTarget} />
            </motion.div>
          </InvSection>

          {/* EVENT DETAILS — own snap section */}
          <InvSection id="acara">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="text-center mb-10"
            >
              <motion.span
                variants={moveUp}
                className="font-[family-name:var(--font-metropolis)] text-[12px] uppercase tracking-[0.3em] text-[var(--champagne)]"
              >
                Save The Date
              </motion.span>
              <motion.h2
                variants={moveUp}
                className="mt-4 font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl"
              >
                Rangkaian acara
              </motion.h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-6 sm:grid-cols-2 max-w-3xl mx-auto"
            >
              {data.events.map((ev) => (
                <motion.article
                  key={ev.title}
                  variants={fadeSlow}
                  className="rounded-3xl border border-[var(--cream)]/10 bg-white/[0.03] p-7 flex flex-col gap-4"
                >
                  <h3 className="font-[family-name:var(--font-cormorant)] text-2xl text-[var(--champagne)]">
                    {ev.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-[var(--cream)]/80">
                    <CalendarPlus size={15} className="text-[var(--champagne)]" />
                    {formatLongDate(ev.date)}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[var(--cream)]/80">
                    <Clock size={15} className="text-[var(--champagne)]" />
                    {ev.time}
                  </div>
                  <div className="flex items-start gap-2 text-sm text-[var(--cream)]/80">
                    <MapPin size={15} className="text-[var(--champagne)] mt-0.5" />
                    <div>
                      <p className="font-medium">{ev.venue}</p>
                      <p className="text-xs text-[var(--cream)]/60">{ev.address}</p>
                    </div>
                  </div>
                  {ev.dresscode ? (
                    <div className="flex items-start gap-2 text-sm text-[var(--cream)]/80">
                      <Shirt size={15} className="text-[var(--champagne)] mt-0.5" />
                      <div>
                        <p className="font-[family-name:var(--font-metropolis)] text-[10px] uppercase tracking-[0.18em] text-[var(--cream)]/55">
                          Dresscode
                        </p>
                        <p>{ev.dresscode}</p>
                      </div>
                    </div>
                  ) : null}
                  {ev.colorPalette && ev.colorPalette.length > 0 ? (
                    <div className="flex items-center gap-2">
                      <span className="font-[family-name:var(--font-metropolis)] text-[10px] uppercase tracking-[0.18em] text-[var(--cream)]/55">
                        Palet
                      </span>
                      <div className="flex gap-1.5">
                        {ev.colorPalette.map((c) => (
                          <span
                            key={c}
                            className="h-4 w-4 rounded-full border border-[var(--cream)]/30"
                            style={{ background: c }}
                            title={c}
                          />
                        ))}
                      </div>
                    </div>
                  ) : null}
                  {ev.liveStreamUrl ? (
                    <a
                      href={ev.liveStreamUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[var(--champagne)] hover:underline mt-1"
                    >
                      <Video size={15} /> Tonton via Live Streaming
                    </a>
                  ) : null}
                  <div className="rounded-xl overflow-hidden border border-[var(--cream)]/10 h-44 mt-1">
                    <iframe
                      title={`Peta ${ev.venue}`}
                      src={ev.mapUrl}
                      className="h-full w-full"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </motion.article>
              ))}
            </motion.div>

            <motion.div
              variants={fadeSlow}
              {...revealProps}
              className="text-center mt-10"
            >
              <a
                href={gcal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--champagne)] text-[var(--ink)] px-6 py-3 text-sm font-semibold hover:bg-[var(--terracotta)] hover:text-[var(--cream)] transition-all"
              >
                <CalendarPlus size={16} /> Tambah ke Google Calendar
              </a>
            </motion.div>
          </InvSection>

          {/* RSVP FORM — own snap section */}
          <InvSection id="rsvp">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="max-w-xl mx-auto"
            >
              <motion.span
                variants={moveUp}
                className="font-[family-name:var(--font-metropolis)] text-[12px] uppercase tracking-[0.3em] text-[var(--champagne)]"
              >
                Will you attend?
              </motion.span>
              <motion.h2
                variants={moveUp}
                className="mt-4 font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl"
              >
                Konfirmasi kehadiran
              </motion.h2>
              <motion.p
                variants={fadeSlow}
                className="mt-3 text-sm text-[var(--cream)]/70 max-w-md"
              >
                Mohon konfirmasi kehadiran Anda dan sampaikan doa terbaik untuk
                kami. Kehadiran Anda adalah hadiah paling berarti.
              </motion.p>
              <motion.div variants={fadeSlow} className="mt-7">
                <RsvpForm slug={data.slug} />
              </motion.div>
            </motion.div>
          </InvSection>

          {/* WISHES WALL — own snap section */}
          <InvSection id="wishes">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="max-w-xl mx-auto"
            >
              <motion.span
                variants={moveUp}
                className="font-[family-name:var(--font-metropolis)] text-[12px] uppercase tracking-[0.3em] text-[var(--champagne)]"
              >
                Ucapan &amp; Doa
              </motion.span>
              <motion.h2
                variants={moveUp}
                className="mt-4 font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl"
              >
                Dinding doa
              </motion.h2>
              <motion.p
                variants={fadeSlow}
                className="mt-3 text-sm text-[var(--cream)]/70 max-w-md mb-6"
              >
                Setiap kata baik akan mendapat balasan otomatis dari mempelai,
                dirangkai oleh AI Karsa.
              </motion.p>
              <motion.div variants={fadeSlow}>
                <WishesWall slug={data.slug} />
              </motion.div>
            </motion.div>
          </InvSection>

          {/* GALERI */}
          <InvSection id="galeri">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="text-center mb-10"
            >
              <motion.span
                variants={moveUp}
                className="font-[family-name:var(--font-metropolis)] text-[12px] uppercase tracking-[0.3em] text-[var(--champagne)]"
              >
                Galeri
              </motion.span>
              <motion.h2
                variants={moveUp}
                className="mt-4 font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl"
              >
                Momen-momen kami
              </motion.h2>
            </motion.div>
            <motion.div variants={fadeIn} {...revealProps}>
              <Gallery images={data.gallery} />
            </motion.div>
          </InvSection>

          {/* AMPLOP */}
          <InvSection id="amplop">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="text-center mb-10"
            >
              <motion.span
                variants={moveUp}
                className="font-[family-name:var(--font-metropolis)] text-[12px] uppercase tracking-[0.3em] text-[var(--champagne)]"
              >
                Amplop Digital
              </motion.span>
              <motion.h2
                variants={moveUp}
                className="mt-4 font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl"
              >
                Hadiah terbaik adalah doa
              </motion.h2>
              <motion.p
                variants={fadeSlow}
                className="mt-3 text-sm text-[var(--cream)]/70 max-w-md mx-auto"
              >
                Namun jika ingin memberi tanda kasih, kami menyediakan amplop
                digital berikut.
              </motion.p>
            </motion.div>
            <motion.div variants={fadeIn} {...revealProps} className="max-w-3xl mx-auto">
              <Amplop banks={data.banks} qrisLabel={data.qrisLabel} />
              {data.giftAddress ? (
                <div className="mt-6 rounded-2xl border border-[var(--cream)]/10 bg-white/[0.03] p-5 flex items-start gap-3">
                  <Gift size={18} className="text-[var(--champagne)] mt-0.5" />
                  <div>
                    <p className="font-[family-name:var(--font-metropolis)] text-[10px] uppercase tracking-[0.18em] text-[var(--cream)]/55">
                      Kirim hadiah fisik
                    </p>
                    <p className="text-sm text-[var(--cream)]/80 mt-1">
                      {data.giftAddress}
                    </p>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </InvSection>

          {/* INSTAGRAM STORY TEMPLATE */}
          <InvSection>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="text-center mb-8"
            >
              <motion.span
                variants={moveUp}
                className="font-[family-name:var(--font-metropolis)] text-[12px] uppercase tracking-[0.3em] text-[var(--champagne)]"
              >
                Story Template
              </motion.span>
              <motion.h2
                variants={moveUp}
                className="mt-3 font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl"
              >
                Bagikan kebahagiaan ini
              </motion.h2>
              <motion.p
                variants={fadeSlow}
                className="mt-2 text-sm text-[var(--cream)]/65 max-w-md mx-auto"
              >
                Simpan template ini, unggah ke Instagram Story Anda, dan
                tag pasangan.
              </motion.p>
            </motion.div>
            <motion.div variants={fadeIn} {...revealProps} className="flex justify-center">
              <div
                className="relative aspect-[9/16] w-44 sm:w-52 overflow-hidden rounded-2xl border border-[var(--cream)]/15 shadow-2xl"
                style={{ background: data.igStory.gradient }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3 gap-2">
                  <span className="font-[family-name:var(--font-metropolis)] text-[9px] uppercase tracking-[0.3em] text-[var(--cream)]/70">
                    The Wedding Of
                  </span>
                  <p className="font-[family-name:var(--font-cormorant)] italic text-3xl text-[var(--cream)]">
                    {data.igStory.headline}
                  </p>
                  <p className="font-[family-name:var(--font-metropolis)] text-[10px] uppercase tracking-[0.18em] text-[var(--cream)]/80">
                    {data.igStory.sub}
                  </p>
                  <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-[var(--cream)]/15 px-3 py-1 text-[10px] text-[var(--cream)]">
                    <Heart size={10} className="fill-current text-[var(--terracotta)]" />
                    {data.igStory.hashtag}
                  </div>
                </div>
              </div>
            </motion.div>
          </InvSection>

          {/* FOOTER */}
          <footer className="relative min-h-[577px] snap-start flex items-center px-6 py-14 text-center border-t border-[var(--cream)]/10">
            <motion.div
              variants={fadeSlow}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="w-full"
            >
              <p className="font-[family-name:var(--font-cormorant)] italic text-4xl text-[var(--champagne)]">
                {data.couple.namesLine}
              </p>
              <p className="mt-3 text-sm text-[var(--cream)]/60">
                Merupakan suatu kehormatan bagi kami atas kehadiran dan doa restu
                Anda.
              </p>
              <div className="mt-8 flex flex-col items-center gap-2">
                <span className="font-[family-name:var(--font-metropolis)] text-[10px] uppercase tracking-[0.3em] text-[var(--cream)]/40">
                  Undangan digital oleh
                </span>
                <Link
                  href="/"
                  className="font-[family-name:var(--font-fraunces)] text-2xl text-[var(--cream)] hover:text-[var(--champagne)] transition-colors"
                >
                  Karsa<span className="text-[var(--terracotta)]">.</span>
                </Link>
              </div>
            </motion.div>
          </footer>
    </div>
  );
}

/**
 * Elixir Royal-style scroll indicator: thin 1px vertical gold line (~60px)
 * with a small gold diamond that combines `slideDown` (translateY 0→15) and
 * `pulse` (scale 0.9→1→0.9) loops. Word "Scroll" in Metropolis below.
 */
function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.6, duration: 1 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--champagne)]"
      aria-hidden="true"
    >
      <div className="relative h-[60px] w-px bg-[var(--champagne)]/40">
        <motion.div
          variants={slideDown}
          initial="animate"
          animate="animate"
          className="absolute left-1/2 top-0 -translate-x-1/2"
        >
          <motion.div
            variants={pulse}
            initial="animate"
            animate="animate"
            className="text-[var(--champagne)]"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
              <path d="M5 0 L10 5 L5 10 L0 5 Z" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
      <span className="font-[family-name:var(--font-metropolis)] text-[10px] uppercase tracking-[0.3em] text-[var(--champagne)]/70">
        Scroll
      </span>
    </motion.div>
  );
}

function InvSection({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  // ELIXIR LIVE AUDIT: each major section is `min-height: 577px` (NOT
  // 100vh) with `scroll-snap-align: start`. Shorter than full-viewport
  // = peek of next section is visible at the bottom, which is what
  // creates the "page-by-page" feel under `scroll-snap-type: y mandatory`.
  // Content-heavy sections (love-story, RSVP form, gallery) grow past
  // 577px naturally — `min-h` not `h`, so snap still aligns to start
  // without clipping. `flex items-center` vertically centers content
  // when section is exactly 577px.
  return (
    <section
      id={id}
      className="relative min-h-[577px] snap-start flex items-center scroll-mt-16"
    >
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        {children}
      </div>
    </section>
  );
}
