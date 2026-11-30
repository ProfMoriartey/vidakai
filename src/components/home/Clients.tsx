"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { projects } from "~/data/projects";
import { site } from "~/data/site";
import { Lift, Rise } from "~/components/motion/Rise";

/**
 * The opening paragraph and every project in one list. One row lights up under the
 * pointer and the others step back. The row is picked from the pointer position, not
 * from mouseenter, so it stays right when the page scrolls under a still cursor.
 */
export default function Clients() {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = list.current;
    if (!ul || !window.matchMedia("(hover: hover)").matches) return;
    const rows = [...ul.querySelectorAll<HTMLElement>(".cl-row")];
    let mx = -1;
    let my = -1;
    let on: HTMLElement | null = null;
    const pick = () => {
      let hit: HTMLElement | null = null;
      if (mx >= 0)
        for (const r of rows) {
          const b = r.getBoundingClientRect();
          if (my >= b.top && my < b.bottom && mx >= b.left && mx < b.right) {
            hit = r;
            break;
          }
        }
      if (hit === on) return;
      on?.classList.remove("is-on");
      on = hit;
      hit?.classList.add("is-on");
      ul.classList.toggle("has-hover", !!hit);
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      pick();
    };
    const leave = () => {
      mx = my = -1;
      pick();
    };
    const scroll = () => requestAnimationFrame(pick);
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="cl-intro">
        <h2 id="clients-title" className="sr-only">
          Projects
        </h2>
        <Rise as="p" className="small cl-lead">
          {site.description}
        </Rise>
        <Rise as="p" className="mono cl-est" delay={120}>
          Bursa, Turkey
        </Rise>
        <Lift delay={300}>
          <Link href="/work" className="btn-ink">
            All projects
          </Link>
        </Lift>
      </div>

      <ul ref={list} className="cl-list">
        {projects.map((p, i) => (
          <li key={p.id} className="cl-row rule-draw">
            <Link href={`/work/${p.id}`} className="cl-link" data-no-scramble>
              <Rise as="span" className="cl-name" delay={i * 40}>
                {p.title}
              </Rise>
              <Rise as="span" className="cl-hl" delay={60 + i * 40}>
                {p.highlight}
              </Rise>
              <Rise as="span" className="cl-sector" delay={120 + i * 40}>
                {p.sector}
              </Rise>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
