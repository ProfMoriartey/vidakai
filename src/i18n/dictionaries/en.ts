import type { ProjectText } from "~/data/projects";

/**
 * A big statement line: the strings are set in capitals, { small } words sit in the gaps.
 * Alternate the two kinds: two strings in a row are joined with no space between them.
 */
export type StatementLine = (string | { small: string })[];

// Every word of the interface in English. The other dictionaries copy this shape exactly
// (TypeScript checks it), so a missing translation fails the build instead of showing a gap.
// {name} style placeholders are filled with fmt() from ~/i18n/format.
export const en = {
  meta: {
    title: "Websites for your business",
    description:
      "Websites and web apps for a wide range of businesses and organisations: designed, built, hosted and maintained.",
    workDescription: "Websites and web apps designed and built by {name}.",
    ogAlt: "Vidakai Studio: websites for your business, designed, built and launched",
    ogTitle: "Websites for your business, designed, built and launched",
    ogTagline: "Design · Build · Hosting · Launch",
  },
  common: {
    skip: "Skip to content",
    homeLabel: "{name}, home",
    newTab: " (opens in a new tab)",
    language: "Language",
  },
  nav: {
    main: "Main",
    work: "Work",
    process: "Process",
    about: "About",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
  },
  // Brief, Design, Build, Launch: the hero labels, the sphere, the footer circles and the process list.
  steps: [
    {
      title: "Brief",
      duration: "Day 1",
      body: "It starts with a conversation about your business, your customers and what the site has to do. You send your logo, photos and text, or get help writing them.",
    },
    {
      title: "Design",
      duration: "Days 2–3",
      body: "The design starts from one of the studio designs for your kind of business, or from a blank sheet for a custom build. You see the pages before they’re built.",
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
  ],
  hero: {
    title: ["Websites for your business,", "designed, built and launched."],
    labels: "How a project runs",
    scroll: "Selected work ↓",
    nowShowing: "Now showing",
    viewProject: "View project",
  },
  clients: {
    heading: "Projects",
    city: "Bursa, Turkey",
    all: "All projects",
  },
  about: {
    heading: "About the studio",
    statementLabel:
      "Every site is designed for phones first, launched on your own domain, and looked after once it’s live.",
    statement: [
      ["Every site is designed", { small: "for" }, "phones first,"],
      ["launched", { small: "on" }, "your own domain,", { small: "and" }],
      ["looked after once it’s live."],
    ] as StatementLine[],
    paragraphs: [
      "Vidakai Studio designs and builds websites and web apps for a wide range of businesses and organisations.",
      "The work includes live sites for clients in Turkey and Finland, a catalogue used by buyers in 53+ countries, and demos for clinics.",
      "Based in Bursa, Turkey, the studio works with clients locally and abroad. Projects are handled in Arabic, English or Turkish, and Arabic right-to-left sites are built properly from the start.",
    ],
  },
  process: {
    heading: "Process: from brief to launch",
    note: "Custom builds take longer; the plan is agreed in the brief.",
  },
  // The studio as a config file. Keys stay in English (it reads as code); comments and values are translated.
  manifest: {
    source: `# studio.yml
# how a website gets made here

studio:
  name: Vidakai Studio
  city: Bursa, TR
  languages: [en, ar, tr]

offer:
  studio_design: from 1 week
  custom_build: from 3 weeks

steps:
  - brief     # day 1
  - design    # days 2–3
  - build     # days 3–6
  - launch    # day 7

included:
  - design, build, hosting, launch
  - phones, tablets, desktops
  - contact form, email, whatsapp
  - titles, descriptions, sitemap
  - arabic and rtl on request

contact: one point, brief to launch`,
    summary:
      "Vidakai Studio, Bursa, Turkey. Languages: English, Arabic, Turkish. Studio design from 1 week, custom build from 3 weeks. Steps: brief, design, build, launch.",
  },
  work: {
    selected: "Selected work",
    all: "All projects",
    title: "Work",
    lead: "Live sites for real businesses and organisations, plus demos and tools.",
    count: "{n} projects",
    phoneAlt: "{title} on a phone",
  },
  project: {
    back: "Back",
    allProjects: "← All projects",
    builtWith: "Built with",
    visit: "Visit the live site",
    next: "Next project",
  },
  gallery: {
    empty: "No screenshots yet",
    size: "Screenshot size",
    desktop: "Desktop",
    mobile: "Mobile",
    previous: "Previous screenshot",
    next: "Next screenshot",
    alt: "{title}, {view} screenshot {i} of {n}",
  },
  offer: {
    heading: "Studio designs and what’s included",
    statementLabel: "A studio design for your kind of business, or a blank sheet for a custom build.",
    statement: [
      ["A studio design", { small: "for" }, "your kind of business,"],
      [{ small: "or" }, "a blank sheet", { small: "for" }, "a custom build."],
    ] as StatementLine[],
    designsHeading: "Studio designs for your kind of business",
    liveDemo: "Live demo",
    includedHeading: "What’s included",
    included: [
      "Design, build, hosting and launch in one place",
      "Works on phones, tablets and desktops",
      "Contact form, plus email and WhatsApp buttons",
      "Each enquiry sent straight to your email",
      "Optional: an instant Telegram message when a customer writes",
      "Basic search setup: titles, descriptions, sitemap",
      "Arabic and other right-to-left languages on request",
      "Domain and hosting set up for you",
    ],
    // No prices are shown anywhere on the site.
    timelines: [
      { label: "Studio design", value: "from 1 week" },
      { label: "Custom build", value: "from 3 weeks" },
    ],
  },
  reel: {
    heading: "See the designs move",
    open: "Open the live demo",
    pause: "Pause",
    play: "Play",
    stageLabel: "{title} studio design, live demo",
    strip: "Studio designs",
    soon: "Video soon",
  },
  // Name and one line for each studio design, by id (see templates in ~/data/site).
  templates: {
    "template-01": { title: "Optician", summary: "Eye exams, frame collections and a lens workshop" },
    "template-02": { title: "Skincare", summary: "A product range with a page for every formula" },
    "template-03": { title: "Florist", summary: "A board of cards visitors can rearrange" },
    "template-04": { title: "Architecture", summary: "A studio site that builds itself as you watch" },
    "template-05": { title: "Logistics", summary: "A container’s journey told by scrolling" },
    "template-06": { title: "Clinic", summary: "Services, doctors and appointment requests" },
    "template-07": { title: "Software studio", summary: "Services, projects and a clickable diagram" },
    "template-08": { title: "Web studio", summary: "Work, process and contact as a drawing set" },
    "template-09": { title: "Bakery", summary: "Today’s bakes, a page for each and ordering" },
    "template-10": { title: "Curtains", summary: "Fabrics you can hang and draw at a window" },
  } as Record<string, { title: string; summary: string }>,
  contact: {
    title: ["Start your", "website."],
    lead: "Describe your business and what the site needs to do. Every message gets a personal reply.",
    email: "Email",
    name: "Your name*",
    emailField: "Email*",
    message: "About your business and the site you need*",
    send: "Send message",
    sending: "Sending…",
    sent: "Message sent.",
    // Messages from the server; the keys match the codes in ~/lib/contact.
    messages: {
      success: "Thanks, your message has been sent. You’ll get a reply by email.",
      quietSuccess: "Thanks, your message is on its way.",
      checkFields: "Please check the highlighted fields.",
      rateLimited: "Too many messages in a short time. Please try again in a few minutes.",
      notConfigured: "The form isn’t working right now. Please send an email instead.",
      failed: "Sending failed. Please try again, or send an email instead.",
      nameRequired: "Please enter your name.",
      nameTooLong: "Please keep your name under 100 characters.",
      emailInvalid: "That email address doesn’t look right.",
      emailTooLong: "Please keep the email address under 200 characters.",
      messageTooShort: "Please write at least a sentence about your project.",
      messageTooLong: "Please keep the message under 5,000 characters.",
    },
  },
  footer: {
    cta: ["Start your", "website."],
    index: "Index",
    home: "Home",
    contact: "Contact",
    studio: "Studio",
    city: "Bursa, Turkey",
    languages: "English, Arabic, Turkish",
  },
  notFound: {
    title: "This page isn’t here.",
    body: "The page you were looking for doesn’t exist or has moved.",
    back: "Back to home",
  },
  // Project text in this language, by project id. English is written in ~/data/projects itself.
  projects: {} as Record<string, ProjectText>,
};

export type Dictionary = typeof en;
export type ContactMessage = keyof Dictionary["contact"]["messages"];
