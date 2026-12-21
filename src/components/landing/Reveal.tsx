"use client";

import { type CSSProperties, type ReactNode, useCallback } from "react";

type RevealTag = "div" | "h2" | "h3" | "p";

type RevealProps = {
  as?: RevealTag;
  index?: number;
  className?: string;
  children: ReactNode;
};

export function Reveal({ as = "div", index = 0, className = "", children }: RevealProps) {
  const Tag = as;
  const observe = useCallback((element: HTMLElement | null) => {
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={observe}
      className={`reveal ${className}`.trim()}
      style={{ "--index": index } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
