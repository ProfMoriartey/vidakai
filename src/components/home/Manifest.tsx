"use client";

import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "~/lib/motion";

// The studio, written as a config file. It types itself out like a terminal once,
// when it comes into view. Comments (#) and keys are tinted; everything else is plain.
const SOURCE = `# studio.yml
# how a website gets made here

studio:
  name: Vidakai Studio
  city: Bursa, TR
  languages: [en, ar, tr]

offer:
  template_site: from 1 week
  custom_build: from 3 weeks

steps:
  - brief     # day 1
  - design    # days 2–3
  - build     # days 3–6
  - launch    # day 7

included:
  - design, build, hosting, launch
  - phones, tablets, desktops
  - contact form, email, whatsapp
  - titles, descriptions, sitemap
  - arabic and rtl on request

contact: one point, brief to launch`;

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
            {m[4]}
          </>
        ) : (
          code
        )}
        {note && <span className="yml-note">{note}</span>}
        {"\n"}
      </span>
    );
  });
}

export default function Manifest() {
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
  }, []);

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
  }, [started]);

  const done = n >= SOURCE.length;
  return (
    <div className="yml-wrap">
      <pre className="yml" aria-hidden="true" ref={ref}>
        {paint(SOURCE.slice(0, n))}
        {!done && <span className="yml-cursor" />}
      </pre>
      <p className="sr-only">
        Vidakai Studio, Bursa, Turkey. Languages: English, Arabic, Turkish. Template site from 1 week, custom build from 3
        weeks. Steps: brief, design, build, launch.
      </p>
    </div>
  );
}
