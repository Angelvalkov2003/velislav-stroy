"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

export type RevealDirection = "left" | "right" | "up" | "down" | "fade" | "scale";

type RevealProps = {
  children: ReactNode;
  from?: RevealDirection;
  delay?: number;
  duration?: number;
  className?: string;
  /** Animate on mount instead of waiting for scroll into view. */
  immediate?: boolean;
  once?: boolean;
  as?: ElementType;
  style?: CSSProperties;
};

export function Reveal({
  children,
  from = "up",
  delay = 0,
  duration = 820,
  className = "",
  immediate = false,
  once = true,
  as: Tag = "div",
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (immediate) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setVisible(true);
        if (once) observer.disconnect();
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, once]);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${from} ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={
        {
          "--reveal-delay": `${delay}ms`,
          "--reveal-duration": `${duration}ms`,
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
