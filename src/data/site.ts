// Empty strings hide the matching link instead of rendering a dead one.
// Words shown on the site live in the dictionaries under ~/i18n/dictionaries.

export const site: {
  name: string;
  url: string;
  owner: string;
  email: string;
  whatsapp: string;
  social: { label: string; href: string }[];
} = {
  name: "Vidakai Studio",
  url: "https://vidakai.com",
  // Shown in each section's title block as "Drawn and built by"
  owner: "Vidakai Studio",
  email: "ahmed.a.alhusaini@gmail.com",
  // International format, digits only
  whatsapp: "905406987368",
  social: [],
};

// Labels are in the dictionaries under nav.
export const navLinks = [
  { key: "services", href: "/#services" },
  { key: "work", href: "/work" },
  { key: "process", href: "/#process" },
  { key: "about", href: "/#about" },
] as const;

// The studio designs, shown as live demos. Each one is a separate repository (template-01 … template-10) deployed on Vercel.
// Their names and one-line summaries are in the dictionaries under templates, by id.
// `video: true` means its preview clips are in public/templates/<id>/ as
// <id>-phone and <id>-desktop (.webm, .mp4 and a .jpg poster). See docs/template-video-prompt.md.
export const templates: { id: string; url: string; video?: boolean }[] = [
  { id: "template-01", url: "https://vidakai-design-01.vercel.app", video: true },
  { id: "template-02", url: "https://vidakai-design-02.vercel.app", video: true },
  { id: "template-03", url: "https://vidakai-design-03.vercel.app", video: true },
  { id: "template-04", url: "https://vidakai-design-04.vercel.app", video: true },
  { id: "template-05", url: "https://vidakai-design-05.vercel.app", video: true },
  { id: "template-06", url: "https://vidakai-design-06.vercel.app", video: true },
  { id: "template-07", url: "https://vidakai-design-07.vercel.app", video: true },
  { id: "template-08", url: "https://vidakai-design-08.vercel.app", video: true },
  { id: "template-09", url: "https://vidakai-design-09.vercel.app", video: true },
  { id: "template-10", url: "https://vidakai-design-10.vercel.app" },
];
