import { notFound } from "next/navigation";

// Any other path shows the not-found page inside the site's layout, in the visitor's language.
export default function CatchAll() {
  notFound();
}
