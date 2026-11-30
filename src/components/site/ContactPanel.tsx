"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import ContactForm from "~/components/ContactForm";
import { site } from "~/data/site";

/**
 * The contact card. Anything marked data-contact, or any link to #contact, opens it:
 * the page blurs and darkens, the card comes in from the right and its content follows
 * in cascade. Scrolling stops underneath. Escape or the backdrop closes it.
 */
export default function ContactPanel() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as Element).closest?.("[data-contact], a[href='#contact'], a[href='/#contact']");
      if (!t) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      opener.current = t as HTMLElement;
      setOpen(true);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const html = document.documentElement;
    if (!open) {
      setShown(false);
      html.classList.remove("contact-open");
      window.__lenis?.start();
      opener.current?.focus?.();
      return;
    }
    html.classList.add("contact-open");
    window.__lenis?.stop();
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true }), 650);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      // keep focus inside the card
      if (e.key === "Tab" && panel.current) {
        const f = [...panel.current.querySelectorAll<HTMLElement>("a[href], button, input, textarea")].filter((el) => !el.hasAttribute("disabled") && el.tabIndex >= 0);
        if (!f.length) return;
        const first = f[0]!;
        const last = f[f.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`contact ${open ? "is-open" : ""} ${shown ? "is-in" : ""}`} inert={!open}>
      <div className="contact-veil" onClick={() => setOpen(false)} aria-hidden="true" />
      <div ref={panel} className="contact-card" role="dialog" aria-modal="true" aria-labelledby="contact-title">
        <div className="contact-top cc-item" style={{ "--k": 0 } as React.CSSProperties}>
          <span className="mono">Contact</span>
          <button type="button" className="mono contact-close" onClick={() => setOpen(false)}>
            Close
          </button>
        </div>
        <h2 id="contact-title" className="display contact-title">
          <span className="rise">
            <span className="rise-in" style={{ "--d": "180ms" } as React.CSSProperties}>
              Start your
            </span>
          </span>
          <span className="rise">
            <span className="rise-in" style={{ "--d": "260ms" } as React.CSSProperties}>
              website.
            </span>
          </span>
        </h2>
        <p className="contact-lead cc-item" style={{ "--k": 2 } as React.CSSProperties}>
          Describe your business and what the site needs to do. Every message gets a personal reply.
        </p>
        <div className="cc-item" style={{ "--k": 3 } as React.CSSProperties}>
          <ContactForm />
        </div>
        <dl className="contact-direct cc-item" style={{ "--k": 4 } as React.CSSProperties}>
          {site.email && (
            <div>
              <dt className="mono">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
          )}
          {site.whatsapp && (
            <div>
              <dt className="mono">WhatsApp</dt>
              <dd>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  +{site.whatsapp}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}
