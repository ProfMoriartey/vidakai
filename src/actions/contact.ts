"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { env } from "~/env";
import { isLocale, localeInfo } from "~/i18n/config";
import type { ContactMessage } from "~/i18n/dictionaries";
import { contactEmailHtml, contactSchema, isRateLimited } from "~/lib/contact";

// Messages are codes (keys of contact.messages in the dictionaries); the form shows them in the visitor's language.
export interface ContactFormState {
  status: "idle" | "success" | "error";
  message?: ContactMessage;
  fieldErrors?: Partial<Record<"name" | "email" | "message", ContactMessage>>;
}

export async function sendContactEmail(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    message: formData.get("message") ?? "",
    company: formData.get("company") ?? "",
  });

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;
    // A filled honeypot gets a quiet fake success so bots learn nothing.
    if (errors.company) return { status: "success", message: "quietSuccess" };
    const code = (e?: string[]) => e?.[0] as ContactMessage | undefined;
    return {
      status: "error",
      message: "checkFields",
      fieldErrors: { name: code(errors.name), email: code(errors.email), message: code(errors.message) },
    };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? h.get("x-real-ip") ?? "unknown";
  if (isRateLimited(ip)) {
    return { status: "error", message: "rateLimited" };
  }

  if (!env.EMAIL_USER || !env.EMAIL_PASS) {
    console.error("Contact form: EMAIL_USER or EMAIL_PASS is not set");
    return { status: "error", message: "notConfigured" };
  }

  // Which version of the site the message came from, so the reply can be in the same language.
  const raw = formData.get("locale");
  const locale = typeof raw === "string" ? raw : "";
  const language = isLocale(locale) ? localeInfo[locale].name : undefined;

  const { name, email, message } = parsed.data;
  try {
    await nodemailer
      .createTransport({ service: "gmail", auth: { user: env.EMAIL_USER, pass: env.EMAIL_PASS } })
      .sendMail({
        from: env.EMAIL_USER,
        to: env.EMAIL_USER,
        replyTo: email,
        subject: `New enquiry from ${name.replace(/[\r\n]+/g, " ")}`,
        text: `Name: ${name}\nEmail: ${email}${language ? `\nSite language: ${language}` : ""}\n\n${message}`,
        html: contactEmailHtml(parsed.data, language),
      });
    return { status: "success", message: "success" };
  } catch (error) {
    console.error("Contact form: send failed", error);
    return { status: "error", message: "failed" };
  }
}
