"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { navLinks, site } from "~/data/site";
import { useI18n } from "~/i18n/context";
import { fmt } from "~/i18n/format";
import { decode, isDesktop, reducedMotion } from "~/lib/motion";
import Logo from "./Logo";

// Circles open from the middle outwards: index in this list = order of appearance
const ORDER = [1, 2, 0, 3];

/**
 * The footer sits under the page like a curtain: as the page lifts off it, its content
 * barely moves, and the four process circles grow out of their line one after another.
 */
export default function SiteFooter() {
  const { locale, t, href } = useI18n();
  const steps = t.steps;
  // toLocaleUpperCase: Turkish capitals keep their dots (i → İ)
  const upper = (s: string) => s.toLocaleUpperCase(locale);
  const root = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const circles = useRef<(HTMLSpanElement | null)[]>([]);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = root.current;
    const box = inner.current;
    if (!el || !box) return;
    let raf = 0;
    let labelled = false;
    const step = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      const p = Math.max(0, Math.min(1, (h - r.top) / h));
      const motion = isDesktop() && !reducedMotion();
      box.style.transform = motion ? `translate3d(0, ${(-(1 - p) * h * 0.82).toFixed(1)}px, 0)` : "";
      circles.current.forEach((c, i) => {
        if (!c) return;
        const o = ORDER.indexOf(i);
        const k = motion ? Math.max(0, Math.min(1, (p - 0.25 - o * 0.07) / 0.45)) : 1;
        const e = 1 - Math.pow(1 - k, 3);
        c.style.scale = (0.15 + 0.85 * e).toFixed(4);
        c.style.opacity = Math.min(1, e * 1.4).toFixed(3);
      });
      if (!labelled && p > 0.8) {
        labelled = true;
        labels.current.forEach((l, i) => l && void decode(l, upper(steps[i]!.title), 600, i * 120));
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };
    step();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
    // the tree remounts when the language changes, so this runs once per language
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const year = new Date().getFullYear();
  return (
    <footer ref={root} className="site-footer">
      <div ref={inner} className="sf-inner">
        <div className="sf-top">
          <p className="display sf-cta">
            <span>{t.footer.cta[0]}</span>
            <span>{t.footer.cta[1]}</span>
          </p>
          <button type="button" className="btn-light" data-contact data-scramble>
            {t.nav.contact}
          </button>
        </div>

        <div className="sf-drawing" aria-hidden="true">
          {steps.map((s, i) => (
            <span key={s.title} className="sf-step">
              <span ref={(n) => void (circles.current[i] = n)} className="sf-circle" />
              <span ref={(n) => void (labels.current[i] = n)} className="mono sf-label">
                {upper(s.title)}
              </span>
            </span>
          ))}
        </div>

        <div className="sf-cols">
          <div className="sf-brand">
            <Link href={href("/")} className="sf-logo" aria-label={fmt(t.common.homeLabel, { name: site.name })} data-no-scramble>
              <Logo />
              <span>{site.name}</span>
            </Link>
            <p>{t.meta.description}</p>
          </div>
          <div>
            <p className="mono sf-h">{t.footer.index}</p>
            <ul>
              <li>
                <Link href={href("/")}>{t.footer.home}</Link>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={href(l.href)}>{t.nav[l.key]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono sf-h">{t.footer.contact}</p>
            <ul>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`}>{t.contact.email}</a>
                </li>
              )}
              {site.whatsapp && (
                <li>
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </li>
              )}
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="me noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono sf-h">{t.footer.studio}</p>
            <ul>
              <li>{t.footer.city}</li>
              <li>{t.footer.languages}</li>
            </ul>
          </div>
          <p className="sf-copy mono" lang="en">
            <bdi dir="ltr">
              ©{year} {site.name}
            </bdi>
          </p>
        </div>
      </div>
    </footer>
  );
}
