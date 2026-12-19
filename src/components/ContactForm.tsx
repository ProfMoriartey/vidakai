"use client";

import { useActionState } from "react";
import { sendContactEmail, type ContactFormState } from "~/actions/contact";
import { useI18n } from "~/i18n/context";

const initial: ContactFormState = { status: "idle" };

export default function ContactForm() {
  const { locale, t } = useI18n();
  const [state, action, pending] = useActionState(sendContactEmail, initial);
  // The server answers with message codes; the words come from this language's dictionary.
  const say = (code?: keyof typeof t.contact.messages) => (code ? t.contact.messages[code] : undefined);
  const err = {
    name: say(state.fieldErrors?.name),
    email: say(state.fieldErrors?.email),
    message: say(state.fieldErrors?.message),
  };

  if (state.status === "success") {
    return (
      <div role="status" className="cf-done">
        <p className="small">{t.contact.sent}</p>
        <p>{say(state.message)}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="cf">
      <input type="hidden" name="locale" value={locale} />
      {(["name", "email"] as const).map((n) => (
        <div key={n} className="cf-field">
          <label htmlFor={`contact-${n}`} className="mono">
            {n === "name" ? t.contact.name : t.contact.emailField}
          </label>
          <input
            id={`contact-${n}`}
            name={n}
            type={n === "email" ? "email" : "text"}
            autoComplete={n}
            required
            maxLength={n === "name" ? 100 : 200}
            dir={n === "email" ? "ltr" : "auto"}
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
          {t.contact.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          maxLength={5000}
          dir="auto"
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
        {pending ? t.contact.sending : t.contact.send}
      </button>
      <p aria-live="polite" className={state.status === "error" ? "cf-error" : "sr-only"}>
        {state.status === "error" ? say(state.message) : ""}
      </p>
    </form>
  );
}
