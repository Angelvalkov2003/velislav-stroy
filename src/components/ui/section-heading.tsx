import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  id?: string;
  className?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({ eyebrow, title, id, className = "", tone = "light" }: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className={`eyebrow ${tone === "dark" ? "text-white/60" : ""}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`display mt-5 text-[2rem] xs:text-[2.25rem] sm:text-5xl lg:text-[3.5rem] ${
          tone === "dark" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
