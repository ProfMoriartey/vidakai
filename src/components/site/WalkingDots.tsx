"use client";

import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "~/lib/motion";

const DOTS: [number, number][] = [
  [0, 1],
  [1, 0],
  [3, 1],
  [4, 0],
];
const COLS = 6;
const ROWS = 2;
const CELL = 4.2;

/** Four dots, one per step, walking round a 6×2 grid without stopping: the sign for work that keeps running. */
export default function WalkingDots() {
  const [step, setStep] = useState(0);
  const root = useRef<SVGSVGElement>(null);

  // walks only while it is on screen
  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e?.isIntersecting) timer = window.setInterval(() => setStep((s) => s + 1), 900);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <svg ref={root} viewBox={`0 0 ${COLS * CELL} ${ROWS * CELL}`} className="walking-dots" aria-hidden="true">
      {DOTS.map(([c, r], i) => {
        const col = (c + step) % COLS;
        const row = (r + Math.floor((c + step) / COLS)) % ROWS;
        return (
          <rect
            key={i}
            width={CELL * 0.62}
            height={CELL * 0.62}
            style={{ transform: `translate(${col * CELL}px, ${row * CELL}px)` }}
          />
        );
      })}
    </svg>
  );
}
