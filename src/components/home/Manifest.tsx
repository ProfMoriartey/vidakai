"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "~/i18n/context";
import { reducedMotion } from "~/lib/motion";

// The studio, written as a config file (manifest.source in the dictionaries). It types itself out
// like a terminal once, when it comes into view. Comments (#) and keys are tinted; everything else is plain.

// Arabic phrases (with the digits and spaces inside them) are isolated, so in the left-to-right
// code each one reads right to left in its place instead of reordering the whole line.
const ARABIC_RUN = /([\u0600-\u06FF](?:[\u0600-\u06FF\s0-9–]*[\u0600-\u06FF0-9])?)/;
const iso = (text: string) =>
  text.split(ARABIC_RUN).map((part, i) => (i % 2 ? <bdi key={i}>{part}</bdi> : part));

function paint(text: string) {
  return text.split("\n").map((line, i) => {
    const hash = line.indexOf("#");
    const code = hash >= 0 ? line.slice(0, hash) : line;
    const note = hash >= 0 ? line.slice(hash) : "";
    const m = /^(\s*-?\s*)([a-z_]+)(:)(.*)$/.exec(code);
    return (
      <span key={i} className="yml-line">
        {m ? (
          <>
            {m[1]}
            <span className="yml-key">{m[2]}</span>
            {m[3]}
            {iso(m[4]!)}
          </>
        ) : (
          iso(code)
        )}
        {note && <span className="yml-note">{iso(note)}</span>}
        {"\n"}
      </span>
    );
  });
}

export default function Manifest() {
  const { t } = useI18n();
  const SOURCE = t.manifest.source;
  const ref = useRef<HTMLPreElement>(null);
  const [n, setN] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (reducedMotion()) return setN(SOURCE.length);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!started) return;
    let raf = 0;
    let i = 0;
    let pause = 0;
    const tick = (now: number) => {
      if (now < pause) {
        raf = requestAnimationFrame(tick);
        return;
      }
      // a few characters a frame; a short breath at the end of each line, longer at blank lines
      i = Math.min(SOURCE.length, i + 3);
      if (SOURCE[i - 1] === "\n") pause = now + (SOURCE[i] === "\n" ? 140 : 35);
      setN(i);
      if (i < SOURCE.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started]); // eslint-disable-line react-hooks/exhaustive-deps

  const done = n >= SOURCE.length;
  return (
    <div className="yml-wrap">
      <pre className="yml" aria-hidden="true" ref={ref} dir="ltr">
        {paint(SOURCE.slice(0, n))}
        {!done && <span className="yml-cursor" />}
      </pre>
      <p className="sr-only">{t.manifest.summary}</p>
    </div>
  );
}
