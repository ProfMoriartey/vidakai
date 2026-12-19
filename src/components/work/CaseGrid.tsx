"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { clip, type Project } from "~/data/projects";
import LoopVideo from "~/components/motion/LoopVideo";
import PixelImage, { PixelFrame } from "~/components/motion/PixelImage";
import { Rise } from "~/components/motion/Rise";
import { useI18n } from "~/i18n/context";

/**
 * Case-study cards. Photos arrive in grain, the info lines rise with the same stagger.
 * Hovering the grid, a phone-sized preview of each site follows the cursor; every card
 * clips its own copy, so over a border you see half of each site.
 * "feature": three across, then one wide and one narrow. "even": three across.
 */
export default function CaseGrid({
  cases,
  layout = "feature",
  headingLevel = "h3",
}: {
  cases: Project[];
  layout?: "feature" | "even";
  headingLevel?: "h2" | "h3";
}) {
  const { href } = useI18n();
  const grid = useRef<HTMLDivElement>(null);
  // the phone clips that follow the cursor only play while it is over the grid
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const g = grid.current;
    if (!g || !window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
    const cards = [...g.querySelectorAll<HTMLElement>(".wk-media")];
    const prevs = cards.map((c) => c.querySelector<HTMLElement>(".wk-prev"));
    let mx = 0;
    let my = 0;
    let cx = 0;
    let cy = 0;
    let inside = false;
    let raf = 0;
    const tick = () => {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      cards.forEach((c, i) => {
        const p = prevs[i];
        if (!p) return;
        const r = c.getBoundingClientRect();
        p.style.transform = `translate3d(${(cx - r.left - p.offsetWidth / 2).toFixed(1)}px, ${(cy - r.top - p.offsetHeight / 2).toFixed(1)}px, 0)`;
      });
      if (inside || Math.abs(mx - cx) > 0.5 || Math.abs(my - cy) > 0.5) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const r = g.getBoundingClientRect();
      const now = mx >= r.left && mx <= r.right && my >= r.top && my <= r.bottom;
      if (now && !inside) {
        cx = mx;
        cy = my;
      }
      if (now !== inside) setHover(now);
      inside = now;
      g.classList.toggle("is-hover", inside);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const scroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <div ref={grid} className={`wk-grid wk-${layout}`}>
      {cases.map((p, i) => (
        <article key={p.id} className={`wk-card wk-${i}`}>
          <Link href={href(`/work/${p.id}`)} className="wk-link" data-no-scramble aria-label={`${p.title}: ${p.summary}`}>
            <div className="wk-media">
              {p.video ? (
                <PixelFrame className="wk-frame" delay={(i % 3) * 140}>
                  <LoopVideo src={clip(p, "desktop")} className="wk-img" />
                </PixelFrame>
              ) : (
                <PixelImage
                  src={p.desktopImages[0]!}
                  alt=""
                  fill
                  sizes={
                    layout === "even" || i < 3 ? "(min-width: 1024px) 32vw, 100vw" : "(min-width: 1024px) 66vw, 100vw"
                  }
                  className="wk-img"
                  frameClassName="wk-frame"
                  delay={(i % 3) * 140}
                />
              )}
              {p.video ? (
                <span className="wk-prev" aria-hidden="true">
                  <LoopVideo src={clip(p, "phone")} active={hover} />
                </span>
              ) : (
                p.mobileImages[0] && (
                  <span className="wk-prev" aria-hidden="true">
                    <Image src={p.mobileImages[0]} alt="" width={180} height={380} sizes="180px" />
                  </span>
                )
              )}
            </div>
            <div className="wk-info">
              <div>
                <Rise as={headingLevel} className="wk-name" delay={(i % 3) * 140}>
                  <span lang={p.titleLang}>{p.title}</span>
                </Rise>
                <Rise as="p" className="wk-meta" delay={(i % 3) * 140 + 60}>
                  {p.sector}
                </Rise>
              </div>
              <ul className="wk-tags" lang="en">
                {p.tags.slice(0, 6).map((t, k) => (
                  <Rise as="li" key={t} delay={(i % 3) * 140 + 80 + k * 40}>
                    {t}
                  </Rise>
                ))}
              </ul>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
