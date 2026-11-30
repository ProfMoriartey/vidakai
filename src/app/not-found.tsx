import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page notfound" aria-labelledby="page-title">
      <p className="mono">404</p>
      <h1 id="page-title" className="display">
        This page isn’t here.
      </h1>
      <p className="small">The page you were looking for doesn’t exist or has moved.</p>
      <Link href="/" className="btn-ink">
        Back to home
      </Link>
    </section>
  );
}
