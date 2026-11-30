"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { reducedMotion, scramble } from "~/lib/motion";

declare global {
  interface Window {
    __lenis?: Lenis | null;
  }
}

/** Scroll to the top or to a hash, through Lenis when it is running. */
export function scrollToTarget(target: string | number, immediate = false) {
  const l = window.__lenis;
  if (l) l.scrollTo(target, { immediate, offset: 0, duration: 1.2 });
  else if (typeof target === "number") window.scrollTo({ top: target });
  else document.querySelector(target)?.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
}

/**
 * Effects shared by every page:
 *  - smooth scroll (Lenis), held while a panel is open
 *  - leaving a page: it fades out (.4s), then the next one opens and makes its own entrance
 *  - every short text link shuffles its letters on hover
 *  - sections marked data-tone change the page colour while they cross the middle of the screen
 *  - list rules marked .rule-draw draw themselves when they come on screen
 */
export default function SiteEffects() {
  const router = useRouter();
  const pathname = usePathname();

  // ---- smooth scroll
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.4, autoRaf: true });
    window.__lenis = lenis;
    return () => {
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  // ---- page passage
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href]");
      if (!a || a.getAttribute("target") === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href")!;
      if (href.startsWith("mailto:") || href.startsWith("tel:")) return;
      let url: URL;
      try {
        url = new URL(href, location.href);
      } catch {
        return;
      }
      if (url.origin !== location.origin) return;
      e.preventDefault();
      e.stopPropagation();
      // Same page: just scroll to the anchor (or the top).
      if (url.pathname === location.pathname) {
        if (url.hash) scrollToTarget(url.hash);
        else scrollToTarget(0);
        history.replaceState(null, "", url.pathname + url.hash);
        return;
      }
      const go = () => router.push(url.pathname + url.search + url.hash);
      if (reducedMotion()) return go();
      document.documentElement.classList.add("is-leaving");
      window.setTimeout(go, 420);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // ---- arriving on a page
  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove("is-leaving");
    document.body.dataset.tone = "";
    const hash = location.hash;
    requestAnimationFrame(() => {
      if (hash && document.querySelector(hash)) scrollToTarget(hash, true);
      else scrollToTarget(0, true);
      window.__lenis?.resize();
    });
  }, [pathname]);

  // ---- letter shuffle on links
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const SEL = "a, button[data-scramble]";
    const eligible = (el: HTMLElement) => {
      const t = (el.textContent ?? "").trim();
      return (
        t.length > 1 &&
        t.length <= 48 &&
        !el.hasAttribute("data-no-scramble") &&
        !el.querySelector("img, video, canvas, svg, input, textarea")
      );
    };
    const over = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>(SEL);
      if (!el || !eligible(el)) return;
      if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
      scramble(el);
    };
    const focus = (e: FocusEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>(SEL);
      if (el && eligible(el) && el.matches(":focus-visible")) scramble(el);
    };
    document.addEventListener("mouseover", over, true);
    document.addEventListener("focusin", focus, true);
    return () => {
      document.removeEventListener("mouseover", over, true);
      document.removeEventListener("focusin", focus, true);
    };
  }, []);

  // ---- page colour from the section in the middle of the screen
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("main [data-tone]")];
    if (!sections.length) return;
    const live = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => live.set(e.target, e.isIntersecting));
        const on = sections.find((s) => live.get(s));
        document.body.dataset.tone = on?.dataset.tone === "ground" ? "" : (on?.dataset.tone ?? "");
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  // ---- rules draw in, one after the other
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(".rule-draw:not(.is-in)")];
    if (!els.length) return;
    let queue: HTMLElement[] = [];
    let raf = 0;
    const flush = () => {
      raf = 0;
      queue
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)
        .forEach((el, i) => {
          el.style.setProperty("--ld", `${Math.min(i, 24) * 38}ms`);
          el.classList.add("is-in");
        });
      queue = [];
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          queue.push(e.target as HTMLElement);
        });
        if (!raf) raf = requestAnimationFrame(flush);
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
