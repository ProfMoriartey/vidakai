import type { MetadataRoute } from "next";
import { projects } from "~/data/projects";
import { site } from "~/data/site";
import { languageAlternates, localePath, locales } from "~/i18n/config";

// Every page in every language, each listing its translations.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/work", priority: 0.7 },
    ...projects.map((p) => ({ path: `/work/${p.id}`, priority: 0.6 })),
  ];
  return pages.flatMap(({ path, priority }) =>
    locales.map((l) => ({
      url: site.url + (localePath(l, path) === "/" ? "" : localePath(l, path)),
      priority,
      alternates: { languages: languageAlternates(path, site.url) },
    })),
  );
}
