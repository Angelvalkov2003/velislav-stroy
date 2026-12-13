import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  id?: string;
  className?: string;
  tone?: "light" | "dark";
  /** Stagger offset for scroll reveals. */
  delay?: number;
};

export function SectionHeading({
  eyebrow,
  title,
  id,
  className = "",
  tone = "light",
  delay = 0,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <Reveal from="down" delay={delay} duration={760}>
        <p className={`eyebrow ${tone === "dark" ? "text-white/60" : ""}`}>{eyebrow}</p>
      </Reveal>
      <Reveal from="up" delay={delay + 120} duration={900}>
        <h2
          id={id}
          className={`display mt-5 text-[2rem] xs:text-[2.25rem] sm:text-5xl lg:text-[3.5rem] ${
            tone === "dark" ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
