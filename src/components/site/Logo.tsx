"use client";

import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "~/lib/motion";

// The mark: four dots, one per step of the process, on their own 6×2 grid.
// On hover they walk one column to the right, again and again, wrapping round.
const DOTS: [number, number][] = [
  [0, 1],
  [1, 0],
  [3, 1],
  [4, 0],
];
const COLS = 6;
const ROWS = 2;
const CELL = 4.2;

export default function Logo({ className = "" }: { className?: string }) {
  const [step, setStep] = useState(0);
  const timer = useRef<number | null>(null);

  const start = () => {
    if (reducedMotion()) return;
    stop(false);
    setStep((s) => s + 1);
    timer.current = window.setInterval(() => setStep((s) => s + 1), 520);
  };
  const stop = (reset = true) => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    if (reset) setStep(0);
  };
  useEffect(() => () => stop(false), []);

  return (
    <span className={`logo ${className}`} onMouseEnter={start} onMouseLeave={() => stop()} aria-hidden="true">
      <svg viewBox={`0 0 ${COLS * CELL} ${ROWS * CELL}`} className="logo-mark">
        {DOTS.map(([c, r], i) => {
          const col = (c + step) % COLS;
          const row = (r + Math.floor((c + step) / COLS)) % ROWS;
          return (
            <rect
              key={i}
              x={0}
              y={0}
              width={CELL * 0.62}
              height={CELL * 0.62}
              style={{ transform: `translate(${col * CELL}px, ${row * CELL}px)` }}
            />
          );
        })}
      </svg>
    </span>
  );
}
