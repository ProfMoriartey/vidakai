import { localizeProjects, type Project } from "~/data/projects";
import { localePath, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

export interface I18n {
  locale: Locale;
  /** Every word of the interface in this language. */
  t: Dictionary;
  /** The visible projects, with their text in this language. */
  projects: Project[];
  /** An internal link in this language: href("/work"). */
  href: (path: string) => string;
}

// Takes the dictionary rather than importing them all, so the browser only receives the current language.
export function buildI18n(locale: Locale, t: Dictionary): I18n {
  return { locale, t, projects: localizeProjects(t.projects), href: (path) => localePath(locale, path) };
}
