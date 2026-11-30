"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { useInView } from "./useInView";

/** A block of text that rises through its own mask when it comes into view. */
export function Rise({
  as: Tag = "div",
  children,
  delay = 0,
  className = "",
  id,
}: {
  as?: ElementType;
  children: ReactNode;
  delay?: number;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  return (
    <Tag ref={ref} id={id} className={`rise ${inView ? "is-in" : ""} ${className}`}>
      <span className="rise-in" style={{ "--d": `${delay}ms` } as React.CSSProperties}>
        {children}
      </span>
    </Tag>
  );
}

/**
 * Several lines that rise one after the other (85ms apart).
 * The lines are written out by hand so the composition is the same on every screen.
 */
export function RiseLines({
  as: Tag = "div",
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  step = 85,
  id,
  "aria-label": ariaLabel,
}: {
  as?: ElementType;
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  step?: number;
  id?: string;
  "aria-label"?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { rootMargin: "0px 0px -15% 0px" });
  return (
    <Tag ref={ref} id={id} className={className} aria-label={ariaLabel}>
      {lines.map((line, i) => (
        <span key={i} className={`rise ${inView ? "is-in" : ""} ${lineClassName}`}>
          <span className="rise-in" style={{ "--d": `${delay + (i + 1) * step}ms` } as React.CSSProperties}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** Fades and lifts small pieces of UI in when they come into view. */
export function Lift({
  as: Tag = "div",
  children,
  delay = 0,
  className = "",
}: {
  as?: ElementType;
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  return (
    <Tag ref={ref} className={`lift ${inView ? "is-in" : ""} ${className}`} style={{ "--d": `${delay}ms` } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
