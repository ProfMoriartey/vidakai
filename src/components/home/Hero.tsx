"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import LoopVideo from "~/components/motion/LoopVideo";
import { clip } from "~/data/projects";
import { localeInfo } from "~/i18n/config";
import { useI18n } from "~/i18n/context";
import { decode, flicker, isDesktop, pixelDissolve, reducedMotion } from "~/lib/motion";

const INTERVAL = 6500;
// The client sites, in this order.
const HERO = ["winbrella", "menupedia", "hangflow", "tuzemen", "detour"];

// Where the labels sit on the 1440×800 composition (percent of the hero box),
// and which side their description plate opens to.
const LABELS = [
  { x: 7, y: 22, side: "right" },
  { x: 24, y: 63, side: "right" },
  { x: 63, y: 21, side: "right" },
  { x: 80, y: 58, side: "left" },
] as const;

type Media = HTMLImageElement | HTMLVideoElement;
const painted = (m: Media | null | undefined) =>
  m instanceof HTMLVideoElement ? m.readyState >= 2 : !!m?.complete && m.naturalWidth > 0;

function whenIntroReveals(fn: () => void) {
  if (document.documentElement.classList.contains("intro-running")) {
    window.addEventListener("vk:intro-reveal", fn, { once: true });
    return () => window.removeEventListener("vk:intro-reveal", fn);
  }
  fn();
  return () => undefined;
}

export default function Hero() {
  const { locale, t, projects, href } = useI18n();
  const steps = t.steps;
  const slides = useMemo(() => HERO.map((id) => projects.find((p) => p.id === id)).filter((p) => !!p), [projects]);
  const [current, setCurrent] = useState(0);
  const [entered, setEntered] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const imgs = useRef<(Media | null)[]>([]);
  const phoneImgs = useRef<(Media | null)[]>([]);
  const labelEls = useRef<(HTMLSpanElement | null)[]>([]);
  const bar = useRef<HTMLSpanElement>(null);
  const held = useRef(false);
  const elapsed = useRef(0);
  const busy = useRef(false);

  // entrance: after the intro has started to dissolve (or at once)
  useEffect(
    () =>
      whenIntroReveals(() => {
        setEntered(true);
        labelEls.current.forEach((l, i) => l && void decode(l, steps[i]!.title.toLocaleUpperCase(locale), 650, 250 + i * 140));
      }),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const next = useCallback(() => {
    const host = stage.current;
    const from = (isDesktop() ? imgs : phoneImgs).current[current];
    if (busy.current || !host) return;
    const to = (current + 1) % slides.length;
    if (from && painted(from) && !reducedMotion()) {
      busy.current = true;
      // The leaving slide is copied onto a canvas over the stage, then taken away in a
      // diagonal front of 3px cells while the next slide is already underneath.
      void pixelDissolve(host, {
        source: from,
        mode: "diagonal",
        duration: 1100,
        wash: 0.55,
      }).then(() => (busy.current = false));
    }
    setCurrent(to);
  }, [current, slides.length]);

  // the countdown: the card's bar fills over the interval; hovering the card holds it
  useEffect(() => {
    if (reducedMotion()) return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (!held.current && !document.hidden) elapsed.current += dt;
      const k = Math.min(1, elapsed.current / INTERVAL);
      if (bar.current) bar.current.style.transform = `scaleX(${k})`;
      if (k >= 1) {
        elapsed.current = 0;
        next();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [next]);

  // idle: now and then one label flickers through random glyphs and settles back
  useEffect(() => {
    if (reducedMotion()) return;
    let still = 0;
    const move = () => (still = performance.now());
    window.addEventListener("pointermove", move, { passive: true });
    const t = window.setInterval(() => {
      if (performance.now() - still < 2500 || window.scrollY > 200) return;
      const l = labelEls.current[Math.floor(Math.random() * labelEls.current.length)];
      if (l) flicker(l);
    }, 3200);
    return () => {
      window.removeEventListener("pointermove", move);
      window.clearInterval(t);
    };
  }, []);

  const p = slides[current]!;
  return (
    <section id="hero" className={`hero ${entered ? "is-in" : ""}`} aria-labelledby="hero-title">
      <div ref={stage} className="hero-stage" aria-hidden="true">
        {slides.map((s, i) =>
          s.video ? (
            <LoopVideo
              key={s.id}
              ref={(n) => void (imgs.current[i] = n)}
              src={clip(s, "desktop")}
              active={i === current}
              restart
              className={`hero-slide hero-slide-d ${i === current ? "is-on" : ""}`}
            />
          ) : (
            <Image
              key={s.id}
              ref={(n) => void (imgs.current[i] = n)}
              src={s.desktopImages[0]!}
              alt=""
              fill
              sizes="(min-width: 1024px) 100vw, 1px"
              priority={i === 0}
              className={`hero-slide hero-slide-d ${i === current ? "is-on" : ""}`}
            />
          ),
        )}
        {slides.map((s, i) =>
          s.video ? (
            <LoopVideo
              key={`${s.id}-m`}
              ref={(n) => void (phoneImgs.current[i] = n)}
              src={clip(s, "phone")}
              active={i === current}
              restart
              className={`hero-slide hero-slide-m ${i === current ? "is-on" : ""}`}
            />
          ) : (
            <Image
              key={`${s.id}-m`}
              ref={(n) => void (phoneImgs.current[i] = n)}
              src={s.mobileImages[0] ?? s.desktopImages[0]!}
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 1px"
              className={`hero-slide hero-slide-m ${i === current ? "is-on" : ""}`}
            />
          ),
        )}
        <span className="hero-wash" />
      </div>

      <h1 id="hero-title" className="display hero-title">
        <span className="rise">
          <span className="rise-in" style={{ "--d": "120ms" } as React.CSSProperties}>
            {t.hero.title[0]}
          </span>
        </span>
        <span className="rise">
          <span className="rise-in" style={{ "--d": "220ms" } as React.CSSProperties}>
            {t.hero.title[1]}
          </span>
        </span>
      </h1>

      <ul className="hero-labels" aria-label={t.hero.labels}>
        {steps.map((s, i) => {
          const pos = LABELS[i]!;
          // Right to left, the composition is mirrored: the same distance from the right edge, plates opening the other way.
          const rtl = localeInfo[locale].dir === "rtl";
          const side = rtl ? (pos.side === "right" ? "left" : "right") : pos.side;
          return (
            <li
              key={s.title}
              className={`hl ${open === i ? "is-open" : ""} hl-${side}`}
              style={rtl ? { right: `${pos.x}%`, top: `${pos.y}%` } : { left: `${pos.x}%`, top: `${pos.y}%` }}
              onMouseEnter={() => {
                setOpen(i);
                const l = labelEls.current[i];
                if (l) flicker(l);
              }}
              onMouseLeave={() => setOpen(null)}
            >
              <a
                href="#process"
                className="hl-link"
                onFocus={() => setOpen(i)}
                onBlur={() => setOpen(null)}
                data-no-scramble
              >
                <span className="hl-dot" />
                <span className="mono hl-num">0{i + 1}</span>
                <span ref={(n) => void (labelEls.current[i] = n)} className="mono hl-text">
                  {s.title.toLocaleUpperCase(locale)}
                </span>
              </a>
              <span className="hl-plate">
                <span className="mono">{s.duration}</span>
                <span className="hl-body">{s.body}</span>
              </span>
            </li>
          );
        })}
      </ul>

      <div className="hero-foot">
        <a href="#work" className="mono hero-scroll">
          {t.hero.scroll}
        </a>
      </div>

      <aside
        className="hero-card"
        aria-label={t.hero.nowShowing}
        onMouseEnter={() => (held.current = true)}
        onMouseLeave={() => (held.current = false)}
      >
        <div className="hc-top mono">
          <span>{t.hero.nowShowing}</span>
          <span>
            {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
        </div>
        <Link href={href(`/work/${p.id}`)} className="hc-body" data-no-scramble>
          <span className="hc-thumb">
            {p.video ? (
              <LoopVideo key={p.id} src={clip(p, "phone")} restart className="hc-img" />
            ) : (
              p.mobileImages[0] && (
                <Image key={p.id} src={p.mobileImages[0]} alt="" width={160} height={340} className="hc-img" />
              )
            )}
          </span>
          <span className="hc-text">
            <span className="hc-title" lang={p.titleLang}>{p.title}</span>
            <span className="hc-sector">{p.sector}</span>
            <span className="mono hc-cta">{t.hero.viewProject}</span>
          </span>
        </Link>
        <span className="hc-bar" aria-hidden="true">
          <span ref={bar} />
        </span>
      </aside>
    </section>
  );
}
