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
    title: "Websites, built and looked after",
    description:
      "A web service for businesses, organisations and people: websites designed, built, hosted and looked after, from the domain to the last update.",
    workDescription: "Websites and web apps designed and built by {name}.",
    ogAlt: "Vidakai Studio: your website, built, hosted and looked after",
    ogTitle: "Your website, built, hosted and looked after",
    ogTagline: "Design · Hosting · Domain · Care",
  },
  common: {
    skip: "Skip to content",
    homeLabel: "{name}, home",
    newTab: " (opens in a new tab)",
    language: "Language",
  },
  nav: {
    main: "Main",
    services: "Services",
    work: "Work",
    process: "Process",
    about: "About",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
  },
  // Brief, Build, Launch, Care: the hero labels, the sphere, the footer circles and the process list.
  steps: [
    {
      title: "Brief",
      duration: "Day 1",
      body: "It starts with a conversation about your business, your customers and what the site has to do. You send your logo, photos and text, or get help writing them.",
    },
    {
      title: "Build",
      duration: "Days 2–6",
      body: "The site starts from a studio design for your kind of business, or from a blank sheet. You see the pages first, then review the finished site on a private link.",
    },
    {
      title: "Launch",
      duration: "Day 7",
      body: "The site goes live on your own domain, with hosting and SSL already set up.",
    },
    {
      title: "Care",
      duration: "From then on",
      body: "The domain gets renewed, the certificate stays valid, updates are made and problems are fixed. You get on with your business.",
    },
  ],
  hero: {
    title: ["Your website, built,", "hosted and looked after."],
    labels: "How it works",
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
    statementLabel: "Making a website is no longer the hard part. Looking after it is.",
    statement: [
      ["Making a website", { small: "is no longer" }, "the hard part."],
      ["Looking after it is."],
    ] as StatementLine[],
    paragraphs: [
      "AI can design a website in minutes now. What comes after is the real work: the domain, the hosting, the certificate, the updates, and someone to call when it stops working.",
      "Vidakai Studio is a web service that takes all of that on, for a person, a company or an organisation. Design is part of it. So is everything after launch.",
      "Live work includes sites for clients in Turkey and Finland and a catalogue used by buyers in 53+ countries. Based in Bursa, Turkey, the studio works in Arabic, English and Turkish.",
    ],
  },
  services: {
    heading: "What’s taken care of",
    lead: "You run your business. These are handled for you.",
    items: [
      { title: "Design and build", body: "A new website or web app, from a studio design or from a blank sheet." },
      { title: "Existing websites", body: "Already have one? It gets checked first. Then you get a straight answer: it can be taken over as it is, it needs repairs, or it’s better rebuilt." },
      { title: "Domain", body: "Registered, connected to your site and renewed on time." },
      { title: "SSL certificate", body: "Kept valid, so browsers don’t warn your visitors away." },
      { title: "Hosting", body: "Set up and managed. There’s no server for you to think about." },
      { title: "Staying online", body: "If the site goes down or something breaks, it gets fixed for you." },
      { title: "Updates", body: "The software behind the site is kept up to date." },
      { title: "Changes", body: "New photos, prices, hours or pages: send them, and the site is updated." },
      { title: "AI features", body: "For example, an assistant that answers common questions, or help with repeated office work." },
    ],
  },
  process: {
    heading: "Process: from the first brief to ongoing care",
    note: "Custom builds take longer; the plan is agreed in the brief.",
  },
  // The studio as a config file. Keys stay in English (it reads as code); comments and values are translated.
  manifest: {
    source: `# studio.yml
# how a website gets made and kept running here

studio:
  name: Vidakai Studio
  city: Bursa, TR
  languages: [en, ar, tr]

offer:
  studio_design: from 1 week
  custom_build: from 3 weeks

steps:
  - brief     # day 1
  - build     # days 2–6
  - launch    # day 7
  - care      # from then on

care:
  - domain and ssl renewals
  - hosting
  - updates and fixes
  - changes to your content

included:
  - design, build, hosting, care
  - phones, tablets, desktops
  - contact form, email, whatsapp
  - titles, descriptions, sitemap
  - arabic and rtl on request

contact: one point, start to finish`,
    summary:
      "Vidakai Studio, Bursa, Turkey. Languages: English, Arabic, Turkish. Studio design from 1 week, custom build from 3 weeks. Steps: brief, build, launch, care. Care covers domain and SSL renewals, hosting, updates, fixes and content changes.",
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
      "Design, build, hosting and care in one place",
      "Works on phones, tablets and desktops",
      "Contact form, plus email and WhatsApp buttons",
      "Each enquiry sent straight to your email",
      "Optional: an instant Telegram message when a customer writes",
      "Basic search setup: titles, descriptions, sitemap",
      "Arabic and other right-to-left languages on request",
      "Domain, SSL and hosting set up and looked after",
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
    title: ["Your website,", "taken care of."],
    lead: "Describe your business and what you need from your website. Every message gets a personal reply.",
    email: "Email",
    name: "Your name*",
    emailField: "Email*",
    message: "About your business and what you need*",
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
    cta: ["Your website,", "taken care of."],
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
