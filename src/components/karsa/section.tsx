import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionProps = {
  children: ReactNode;
  className?: string;
  /** background theme variant */
  tone?: "cream" | "ink" | "blush" | "terracotta" | "transparent";
  id?: string;
  containerClassName?: string;
};

const toneMap: Record<NonNullable<SectionProps["tone"]>, string> = {
  cream: "bg-[var(--cream)] text-[var(--charcoal)]",
  ink: "bg-[var(--ink)] text-[var(--cream)]",
  blush: "bg-[var(--blush)] text-[var(--charcoal)]",
  terracotta: "bg-[var(--terracotta)] text-[var(--cream)]",
  transparent: "bg-transparent",
};

export function Section({
  children,
  className,
  tone = "cream",
  id,
  containerClassName,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full px-5 sm:px-8 py-20 sm:py-28",
        toneMap[tone],
        className,
      )}
    >
      <div className={cn("mx-auto w-full max-w-6xl", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div
        className={cn(
          "flex flex-col gap-3",
          align === "center" ? "items-center text-center" : "items-start text-left",
          className,
        )}
      >
        {eyebrow && (
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--terracotta)]">
            {eyebrow}
          </span>
        )}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="max-w-2xl text-base sm:text-lg text-current/70 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}
