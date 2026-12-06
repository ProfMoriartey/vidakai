// Empty strings hide the matching link instead of rendering a dead one.

export const site: {
  name: string;
  url: string;
  description: string;
  owner: string;
  email: string;
  whatsapp: string;
  social: { label: string; href: string }[];
} = {
  name: "Vidakai Studio",
  url: "https://vidakai.com",
  description:
    "Websites and web apps for a wide range of businesses and organisations: designed, built, hosted and maintained.",
  // Shown in each section's title block as "Drawn and built by"
  owner: "Vidakai Studio",
  email: "ahmed.a.alhusaini@gmail.com",
  // International format, digits only
  whatsapp: "905406987368",
  social: [],
};

export const navLinks = [
  { label: "Work", href: "/work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
] as const;

// The live demos. Each one is a separate repository (template-01 … template-10) deployed on Vercel.
export const templates: {
  id: string;
  title: string;
  summary: string;
  url: string;
}[] = [
  { id: "template-01", title: "Optician", summary: "Eye exams, frame collections and a lens workshop", url: "https://template-01-one.vercel.app" },
  { id: "template-02", title: "Skincare", summary: "A product range with a page for every formula", url: "https://template-02-tau.vercel.app" },
  { id: "template-03", title: "Florist", summary: "A board of cards visitors can rearrange", url: "https://template-03-kappa.vercel.app" },
  { id: "template-04", title: "Architecture", summary: "A studio site that builds itself as you watch", url: "https://template-04-mocha.vercel.app" },
  { id: "template-05", title: "Logistics", summary: "A container’s journey told by scrolling", url: "https://template-05-plum.vercel.app" },
  { id: "template-06", title: "Clinic", summary: "Services, doctors and appointment requests", url: "https://template-06-delta.vercel.app" },
  { id: "template-07", title: "Software studio", summary: "Services, projects and a clickable diagram", url: "https://template-07-pi.vercel.app" },
  { id: "template-08", title: "Web studio", summary: "Work, process and contact as a drawing set", url: "https://template-08-theta.vercel.app" },
  { id: "template-09", title: "Bakery", summary: "Today’s bakes, a page for each and ordering", url: "https://template-09-zeta.vercel.app" },
  { id: "template-10", title: "Curtains", summary: "Fabrics you can hang and draw at a window", url: "https://template-10-theta.vercel.app" },
];

export const steps = [
  {
    title: "Brief",
    duration: "Day 1",
    body: "It starts with a conversation about your business, your customers and what the site has to do. You send your logo, photos and text, or get help writing them.",
  },
  {
    title: "Design",
    duration: "Days 2–3",
    body: "The design starts from the template for your kind of business, or from a blank sheet for a custom build. You see the pages before they’re built.",
  },
  {
    title: "Build",
    duration: "Days 3–6",
    body: "The site is built phone-first and filled with your content. You review it on a private link.",
  },
  {
    title: "Launch",
    duration: "Day 7",
    body: "The site goes live on your domain, with hosting set up, and you’re shown how to update it.",
  },
] as const;

export const included = [
  "Design, build, hosting and launch in one place",
  "Works on phones, tablets and desktops",
  "Contact form, plus email and WhatsApp buttons",
  "Each enquiry sent straight to your email",
  "Optional: an instant Telegram message when a customer writes",
  "Basic search setup: titles, descriptions, sitemap",
  "Arabic and other right-to-left languages on request",
  "Domain and hosting set up for you",
] as const;

// No prices are shown anywhere on the site.
export const timelines = [
  { label: "Template site", value: "from 1 week" },
  { label: "Custom build", value: "from 3 weeks" },
] as const;
