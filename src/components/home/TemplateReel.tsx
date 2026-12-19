"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { templates } from "~/data/site";
import { useI18n } from "~/i18n/context";
import { fmt } from "~/i18n/format";
import { isDesktop, reducedMotion } from "~/lib/motion";
import { Rise } from "~/components/motion/Rise";

const withVideo = templates.filter((t) => t.video);
const src = (id: string, size: "phone" | "desktop", ext: string) => `/templates/${id}/${id}-${size}.${ext}`;
const num = (id: string) => id.replace("template-", "");

/**
 * The studio designs as playing previews: a desktop recording in a browser frame with the phone
 * recording standing in front of it. The clips play muted, only while the reel is on screen,
 * and move on to the next design when they end. With reduced motion nothing plays until
 * the visitor presses Play. Only the visible size is ever downloaded (preload="none").
 */
export default function TemplateReel() {
  const { t: tr } = useI18n();
  const name = (id: string) => tr.templates[id]?.title ?? id;
  const root = useRef<HTMLDivElement>(null);
  const desk = useRef<HTMLVideoElement>(null);
  const phone = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(true);

  const t = withVideo[active];
  const single = withVideo.length < 2;

  // The clip that drives progress and "ended": the one that is visible at this width.
  const lead = useCallback(() => (isDesktop() ? desk.current : phone.current), []);

  useEffect(() => {
    if (reducedMotion()) setPlaying(false);
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(!!e?.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Play or pause whatever is visible; the hidden size stays untouched (and undownloaded).
  useEffect(() => {
    const run = inView && playing;
    const vids = isDesktop() ? [desk.current, phone.current] : [phone.current];
    for (const v of vids) {
      if (!v) continue;
      if (run) v.play().catch(() => undefined); // blocked autoplay just leaves the poster
      else v.pause();
    }
    if (!run) return;
    let raf = 0;
    const tick = () => {
      const v = lead();
      if (v && bar.current && v.duration) bar.current.style.transform = `scaleX(${(v.currentTime / v.duration).toFixed(4)})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, inView, playing, lead]);

  // When the visible clip ends, the next design takes over (a single one just loops).
  const onEnded = () => {
    if (single) return;
    setActive((a) => (a + 1) % withVideo.length);
  };

  if (!t) return null;
  const url = t.url.replace(/^https?:\/\//, "");

  return (
    <div ref={root} className={`reel ${inView ? "is-in" : ""}`}>
      <div className="reel-info">
        <Rise as="h3" className="mono offer-h">
          {tr.reel.heading}
        </Rise>
        <p className="mono reel-num">
          <span dir="ltr">
            D-{num(t.id)} <span className="reel-of">/ {String(templates.length).padStart(2, "0")}</span>
          </span>
        </p>
        <p key={t.id} className="display reel-title">
          {name(t.id)}
        </p>
        <p className="reel-desc">{tr.templates[t.id]?.summary}</p>
        <div className="reel-actions">
          <a className="mono reel-link" href={t.url} target="_blank" rel="noopener noreferrer">
            {tr.reel.open} <span aria-hidden="true">↗</span>
            <span className="sr-only">{tr.common.newTab}</span>
          </a>
          <button type="button" className="mono reel-toggle" onClick={() => setPlaying((p) => !p)} data-no-scramble>
            {playing ? tr.reel.pause : tr.reel.play}
          </button>
        </div>
      </div>

      <a
        className="reel-stage"
        href={t.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={fmt(tr.reel.stageLabel, { title: name(t.id) }) + tr.common.newTab}
        data-no-scramble
      >
        <span className="reel-desk">
          <span className="reel-chrome" aria-hidden="true">
            <i />
            <i />
            <i />
            <span className="mono reel-url" lang="en" dir="ltr">{url}</span>
          </span>
          <video
            key={`${t.id}-desktop`}
            ref={desk}
            className="reel-video"
            muted
            playsInline
            loop={single}
            preload="none"
            poster={src(t.id, "desktop", "jpg")}
            onEnded={() => isDesktop() && onEnded()}
            aria-hidden="true"
          >
            <source src={src(t.id, "desktop", "webm")} type="video/webm" />
            <source src={src(t.id, "desktop", "mp4")} type="video/mp4" />
          </video>
        </span>
        <span className="reel-phone">
          <video
            key={`${t.id}-phone`}
            ref={phone}
            className="reel-video"
            muted
            playsInline
            loop={single}
            preload="none"
            poster={src(t.id, "phone", "jpg")}
            onEnded={() => !isDesktop() && onEnded()}
            aria-hidden="true"
          >
            <source src={src(t.id, "phone", "webm")} type="video/webm" />
            <source src={src(t.id, "phone", "mp4")} type="video/mp4" />
          </video>
        </span>
      </a>

      <ol className="reel-strip" aria-label={tr.reel.strip}>
        {templates.map((x) => {
          const i = withVideo.indexOf(x);
          const on = i === active;
          return (
            <li key={x.id}>
              <button
                type="button"
                className={`reel-pick ${on ? "is-on" : ""}`}
                disabled={i < 0}
                aria-pressed={on}
                onClick={() => {
                  setActive(i);
                  if (!reducedMotion()) setPlaying(true);
                }}
                data-no-scramble
              >
                <span className="mono" dir="ltr">D-{num(x.id)}</span>
                <span className="reel-pick-name">{name(x.id)}</span>
                {i < 0 && <span className="mono reel-soon">{tr.reel.soon}</span>}
                {on && <span ref={bar} className="reel-bar" aria-hidden="true" />}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
