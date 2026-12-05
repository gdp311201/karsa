"use client";

import { Reveal } from "../reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type FAQItem = { q: string; a: string };

export function FAQList({
  items,
  variant = "dark",
}: {
  items: FAQItem[];
  variant?: "dark" | "light";
}) {
  const isLight = variant === "light";
  return (
    <Reveal delay={0.1}>
      <div className="mt-12 mx-auto max-w-3xl">
        <Accordion
          type="single"
          collapsible
          className={`w-full divide-y ${
            isLight
              ? "divide-[var(--ink)]/10 border-[var(--ink)]/10 bg-white"
              : "divide-[var(--cream)]/10 border-[var(--cream)]/10 bg-white/[0.03]"
          } rounded-2xl border px-2`}
        >
          {items.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              className="border-0 px-4"
            >
              <AccordionTrigger
                className={`text-left font-serif text-lg hover:no-underline py-6 ${
                  isLight
                    ? "text-[var(--ink)]"
                    : "text-[var(--cream)]"
                }`}
              >
                {f.q}
              </AccordionTrigger>
              <AccordionContent
                className={`text-sm sm:text-base leading-relaxed pb-6 ${
                  isLight ? "text-[var(--charcoal)]/75" : "text-[var(--cream)]/70"
                }`}
              >
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Reveal>
  );
}
