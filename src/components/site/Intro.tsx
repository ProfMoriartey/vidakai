"use client";

import { useEffect, useRef } from "react";
import { decode, pixelDissolve, reducedMotion } from "~/lib/motion";
import { site } from "~/data/site";
import Logo from "./Logo";

const KEY = "vk-intro-seen";

// Runs before the first paint: skip the intro on later visits in the same session,
// and mark the page while it plays so the header and hero wait for it.
const boot = `try{if(sessionStorage.getItem("${KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("intro-skip")}else{document.documentElement.classList.add("intro-running")}}catch(e){document.documentElement.classList.add("intro-skip")}`;

/**
 * First visit of a session: the screen is ink, the four dots arrive and give way to the mark, the name
 * types itself out, then the ink dissolves in loose 3px grain onto the hero.
 */
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const done = () => {
      html.classList.remove("intro-running");
      html.classList.add("intro-skip");
      window.dispatchEvent(new Event("vk:intro-done"));
    };
    if (!html.classList.contains("intro-running") || reducedMotion()) return done();
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    window.__lenis?.stop();
    window.scrollTo(0, 0);
    const el = root.current!;
    let cancelled = false;
    void (async () => {
      el.classList.add("is-dots");
      await new Promise((r) => setTimeout(r, 750));
      el.classList.add("is-mark");
      await new Promise((r) => setTimeout(r, 350));
      if (name.current) await decode(name.current, site.name.toUpperCase(), 900);
      await new Promise((r) => setTimeout(r, 500));
      if (cancelled) return;
      el.classList.add("is-leaving");
      const ink = getComputedStyle(el).backgroundColor;
      const p = pixelDissolve(el, { source: ink, duration: 900, mode: "random" });
      el.style.background = "transparent";
      el.classList.add("is-gone");
      window.dispatchEvent(new Event("vk:intro-reveal"));
      await p;
      window.__lenis?.start();
      done();
    })();
    return () => {
      cancelled = true;
      window.__lenis?.start();
    };
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: boot }} />
      <div ref={root} className="intro" aria-hidden="true">
        <span className="intro-mark">
          <span className="intro-dots">
            {[0, 1, 2, 3].map((i) => (
              <i key={i} style={{ "--i": i } as React.CSSProperties} />
            ))}
          </span>
          <Logo />
        </span>
        <span ref={name} className="mono intro-name" />
      </div>
    </>
  );
}
