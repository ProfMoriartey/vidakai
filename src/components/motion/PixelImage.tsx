"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef } from "react";
import { groundColor, pixelDissolve, reducedMotion } from "~/lib/motion";

/**
 * A picture that arrives in 3px grain: a cover of the background colour sits over its frame
 * and is taken away cell by cell when the frame comes into view.
 */
export default function PixelImage({
  frameClassName = "",
  delay = 0,
  duration = 850,
  ...img
}: ImageProps & {
  frameClassName?: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <PixelFrame className={frameClassName} delay={delay} duration={duration}>
      <Image {...img} alt={img.alt} />
    </PixelFrame>
  );
}

/** The same grain reveal around anything, such as a video. */
export function PixelFrame({
  className = "",
  delay = 0,
  duration = 850,
  children,
}: {
  className?: string;
  delay?: number;
  duration?: number;
  children: React.ReactNode;
}) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el || reducedMotion()) return;
    // A flat cover goes on straight away so the picture never flashes before its turn.
    const cover = document.createElement("div");
    cover.className = "px-hold";
    cover.style.cssText = "position:absolute;inset:0;z-index:2;background:var(--bg)";
    el.appendChild(cover);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        const color = groundColor(el.parentElement);
        void pixelDissolve(el, { source: color, delay, duration });
        cover.remove();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cover.remove();
    };
  }, [delay, duration]);

  return (
    <div ref={frame} className={`relative overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
