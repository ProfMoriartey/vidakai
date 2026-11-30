"use client";

import { useActionState } from "react";
import { sendContactEmail, type ContactFormState } from "~/actions/contact";

const initial: ContactFormState = { status: "idle", message: "" };

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendContactEmail, initial);
  const err = state.fieldErrors ?? {};

  if (state.status === "success") {
    return (
      <div role="status" className="cf-done">
        <p className="small">Message sent.</p>
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="cf">
      {(["name", "email"] as const).map((n) => (
        <div key={n} className="cf-field">
          <label htmlFor={`contact-${n}`} className="mono">
            {n === "name" ? "Your name*" : "Email*"}
          </label>
          <input
            id={`contact-${n}`}
            name={n}
            type={n === "email" ? "email" : "text"}
            autoComplete={n}
            required
            maxLength={n === "name" ? 100 : 200}
            aria-invalid={!!err[n]}
            aria-describedby={err[n] ? `contact-${n}-error` : undefined}
          />
          {err[n] && (
            <p id={`contact-${n}-error`} className="cf-error">
              {err[n]}
            </p>
          )}
        </div>
      ))}
      <div className="cf-field">
        <label htmlFor="contact-message" className="mono">
          About your business and the site you need*
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          maxLength={5000}
          aria-invalid={!!err.message}
          aria-describedby={err.message ? "contact-message-error" : undefined}
        />
        {err.message && (
          <p id="contact-message-error" className="cf-error">
            {err.message}
          </p>
        )}
      </div>
      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="cf-hp">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={pending} className="btn-light" data-scramble>
        {pending ? "Sending…" : "Send message"}
      </button>
      <p aria-live="polite" className={state.status === "error" ? "cf-error" : "sr-only"}>
        {state.status === "error" ? state.message : ""}
      </p>
    </form>
  );
}
