"use client";

import type { Variants, Transition } from "framer-motion";

/**
 * Karsa motion-variants — re-implemented from the 5 CSS keyframes
 * extracted from Elixir Royal's live stylesheet (spec §6b).
 *
 * Source keyframes (envelope.id / Elixir):
 *   @keyframes move-up   { 0%{top:6rem;opacity:0} 100%{top:0;opacity:1} }
 *   @keyframes fadeInOut { 0%{opacity:0} 20%{opacity:1} 80%{opacity:1} 100%{opacity:0} }
 *   @keyframes fadeIn    { 0%{opacity:0} 100%{opacity:1} }
 *   @keyframes slideDown { 0%{transform:translate(-50%,-50%)} 100%{transform:translate(-50%,calc(-50% + 15px))} }
 *   @keyframes pulse     { 0%{transform:scale(0.9)} 50%{transform:scale(1)} 100%{transform:scale(0.9)} }
 *
 * These are NOT copied code — they are Framer Motion Variants that reproduce
 * the same visual motion (opacity, translateY, scale) for use with
 * `whileInView` / `animate` across the invitation + landing experience.
 */

const EASE_OUT: Transition["ease"] = "easeOut";

/**
 * Viewport config matching Elixir's IntersectionObserver trigger.
 * amount 0.2 (not 0.3) because Karsa sections are full-viewport
 * (`min-h-[100svh]`) and enter the viewport earlier than Elixir's
 * 844px sections — 0.2 fires the reveal at the right moment under
 * scroll-snap. `once: true` so reveals don't re-fire on scroll-back.
 */
export const viewportOnce = { once: true, amount: 0.2 } as const;

/**
 * 6rem = 96px. Elixir uses `top:6rem` → we map to `y: 96`.
 * Reserved for HEADINGS / big names / section labels only —
 * the `move-up` keyframe is Elixir's *variation*, not its primary
 * reveal. Duration 1s (matches the keyframe).
 */
export const moveUp: Variants = {
  hidden: { opacity: 0, y: 96 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: EASE_OUT },
  },
};

/**
 * SLOW pure-opacity fade — THE premium reveal per spec §6c.
 * Elixir's live page puts `.fade.reanimate` on 92 elements with
 * `transition: opacity 2s` and NO slide direction. The 2-second
 * duration is what makes it feel elegant. Use this for body
 * widgets, paragraphs, couple cards, articles, galleries —
 * everything that is not a heading.
 */
export const fadeSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 2, ease: EASE_OUT },
  },
};

/** Plain opacity reveal (1s) — kept for backwards-compat / fast fades. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1, ease: EASE_OUT },
  },
};

/** Breathing scale loop (matches `pulse`). */
export const pulse: Variants = {
  animate: {
    scale: [0.9, 1, 0.9],
    transition: { duration: 2.4, ease: "easeInOut", repeat: Infinity },
  },
};

/** Opacity in→out cycle (matches `fadeInOut`). Used for scroll hints. */
export const fadeInOut: Variants = {
  animate: {
    opacity: [0, 1, 1, 0],
    transition: { duration: 2.4, ease: "easeInOut", repeat: Infinity, times: [0, 0.2, 0.8, 1] },
  },
};

/** 15px downward nudge loop (matches `slideDown`). Combined with pulse for the scroll chevron. */
export const slideDown: Variants = {
  animate: {
    y: [0, 15, 0],
    transition: { duration: 1.8, ease: "easeInOut", repeat: Infinity },
  },
};

/**
 * Container that staggers its children's reveals by 0.2s each,
 * matching Elixir's slow 2s reveals grouped under one observer.
 */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

/** Convenience: props to spread on a `motion.*` element for a one-shot whileInView reveal. */
export const revealProps = {
  initial: "hidden" as const,
  whileInView: "visible" as const,
  viewport: viewportOnce,
};
