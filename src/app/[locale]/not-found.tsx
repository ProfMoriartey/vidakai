"use client";

import Link from "next/link";
import { useI18n } from "~/i18n/context";

// Not-found pages get no params, so the language comes from the layout's provider.
export default function NotFound() {
  const { t, href } = useI18n();
  return (
    <section className="page notfound" aria-labelledby="page-title">
      <p className="mono">404</p>
      <h1 id="page-title" className="display">
        {t.notFound.title}
      </h1>
      <p className="small">{t.notFound.body}</p>
      <Link href={href("/")} className="btn-ink">
        {t.notFound.back}
      </Link>
    </section>
  );
}
