"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "~/data/site";
import { reducedMotion } from "~/lib/motion";
import Logo from "./Logo";

/**
 * Fixed header. Light over the hero film, then it takes the page colour.
 * On every page it comes down from above the screen in cascade: the logo first,
 * then the entries left to right, Contact last. The home page waits for its intro.
 */
export default function Header() {
  const pathname = usePathname();
  const [overDark, setOverDark] = useState(false);
  const [entered, setEntered] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // light over the hero
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) {
      setOverDark(false);
      return;
    }
    const check = () => setOverDark(window.scrollY < hero.offsetHeight - 24);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  // entrance
  useEffect(() => {
    setEntered(false);
    setMenu(false);
    if (reducedMotion()) return setEntered(true);
    const html = document.documentElement;
    let raf = 0;
    const go = () => {
      raf = requestAnimationFrame(() => (raf = requestAnimationFrame(() => setEntered(true))));
    };
    if (html.classList.contains("intro-running")) {
      window.addEventListener("vk:intro-done", go, { once: true });
      return () => window.removeEventListener("vk:intro-done", go);
    }
    go();
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  // phone menu: Escape closes, the page underneath stays put
  useEffect(() => {
    if (!menu) return;
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [menu]);

  const items = [...navLinks];
  return (
    <header className={`site-header ${overDark && !menu ? "is-over-dark" : ""} ${entered ? "is-in" : ""} ${menu ? "menu-open" : ""}`}>
      <nav aria-label="Main" className="site-header-row">
        <Link href="/" className="hd-item hd-brand" style={{ "--i": 0 } as React.CSSProperties} aria-label={`${site.name}, home`} data-no-scramble>
          <Logo />
          <span className="hd-word">{site.name}</span>
        </Link>

        <ul className="hd-links">
          {items.map((l, i) => (
            <li key={l.href} className="hd-item" style={{ "--i": i + 1 } as React.CSSProperties}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>

        <button type="button" className="hd-item hd-contact" data-contact data-scramble style={{ "--i": items.length + 1 } as React.CSSProperties}>
          Contact
        </button>

        <button
          ref={menuBtn}
          type="button"
          className="hd-item hd-menu-btn"
          style={{ "--i": 1 } as React.CSSProperties}
          aria-expanded={menu}
          aria-controls="phone-menu"
          onClick={() => setMenu((v) => !v)}
        >
          {menu ? "Close" : "Menu"}
        </button>
      </nav>

      <div id="phone-menu" className="phone-menu" hidden={!menu}>
        <ul>
          {items.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setMenu(false)}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <button type="button" data-contact onClick={() => setMenu(false)}>
              Contact
            </button>
          </li>
        </ul>
        <p className="mono">{site.email}</p>
      </div>
    </header>
  );
}
