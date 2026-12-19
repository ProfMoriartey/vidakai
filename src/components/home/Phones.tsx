"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { clip } from "~/data/projects";
import { useI18n } from "~/i18n/context";
import { fmt } from "~/i18n/format";
import LoopVideo from "~/components/motion/LoopVideo";
import { reducedMotion } from "~/lib/motion";
import { Rise } from "~/components/motion/Rise";

const PICKS = ["menupedia", "tuzemen", "hangflow", "winbrella"];
// How much faster than the page each picture travels inside its frame
const K = [0.1, 0.16, 0.08, 0.13];

/**
 * Four phone screens. The frames open from the bottom when they come on screen; while
 * the row crosses the screen each picture travels inside its frame faster than the page.
 * Over a frame, a small plate follows the pointer.
 */
export default function Phones() {
  const { t, projects, href } = useI18n();
  const phones = PICKS.map((id) => projects.find((p) => p.id === id)).filter((p) => !!p && p.mobileImages[0]);
  const row = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLSpanElement>(null);
  const [over, setOver] = useState<number | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const frames = [...el.querySelectorAll<HTMLElement>(".ph-frame")];
    const pics = frames.map((f) => f.querySelector<HTMLElement>(".ph-pic"));
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    if (reducedMotion()) return () => io.disconnect();

    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      frames.forEach((f, i) => {
        const r = f.getBoundingClientRect();
        const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2)));
        const pic = pics[i];
        if (pic) pic.style.transform = `translate3d(0, ${(p * K[i]! * 100).toFixed(3)}%, 0)`;
      });
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);

    // the plate follows the pointer, eased
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let praf = 0;
    const follow = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      if (plate.current) plate.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      praf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(follow) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = e.clientX - r.left + 14;
      ty = e.clientY - r.top + 14;
      if (!praf) praf = requestAnimationFrame(follow);
    };
    el.addEventListener("pointermove", move);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(praf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      el.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={row} className={`phones ${inView ? "is-in" : ""}`} onPointerLeave={() => setOver(null)}>
      {phones.map((p, i) => (
        <Link
          key={p!.id}
          href={href(`/work/${p!.id}`)}
          className="ph"
          onPointerEnter={() => setOver(i)}
          data-no-scramble
          style={{ "--i": i } as React.CSSProperties}
        >
          <span className="ph-frame">
            <span className="ph-pic">
              {p!.video ? (
                <LoopVideo src={clip(p!, "phone")} />
              ) : (
                <Image
                  src={p!.mobileImages[0]!}
                  alt={fmt(t.work.phoneAlt, { title: p!.title })}
                  fill
                  sizes="(min-width: 1024px) 24vw, 50vw"
                />
              )}
            </span>
          </span>
          <Rise as="span" className="ph-title" delay={i * 80}>
            <span lang={p!.titleLang}>{p!.title}</span>
          </Rise>
          <Rise as="span" className="ph-sector" delay={60 + i * 80}>
            {p!.sector}
          </Rise>
        </Link>
      ))}
      <span ref={plate} className={`ph-plate mono ${over !== null ? "is-on" : ""}`} aria-hidden="true">
        <span>{t.hero.viewProject}</span>
        <span lang={over !== null ? phones[over]!.titleLang : undefined}>{over !== null ? phones[over]!.title : ""}</span>
      </span>
    </div>
  );
}
