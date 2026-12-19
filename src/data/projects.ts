export interface Project {
  id: string;
  title: string;
  /** Kind of business, shown on cards */
  sector: string;
  /** One line for cards */
  summary: string;
  /** A few words for the home page project list */
  highlight: string;
  /** Case study paragraphs */
  content: string[];
  /** In display order; cards show the first three */
  tags: string[];
  /** Shown in Selected Work on the home page */
  featured: boolean;
  link: string;
  desktopImages: string[];
  mobileImages: string[];
  /**
   * Its preview clips are in public/work/<id>/ as <id>-desktop and <id>-phone (.webm, .mp4
   * and a .jpg poster); they replace the first screenshots on cards. See docs/project-video-prompt.md.
   */
  video?: boolean;
  /** Kept here but left off the site: every list, the sitemap and its own page. */
  hidden?: boolean;
  /**
   * Set by localizeProjects: "en" while the title is the English brand name, so capitals follow
   * English rules on other-language pages (WINBRELLA, not Turkish WİNBRELLA).
   */
  titleLang?: string;
}

/** The parts of a project that are written in words, and so translated. */
export type ProjectText = Partial<Pick<Project, "title" | "sector" | "summary" | "highlight" | "content">>;

/** Path of a project's clip without the extension. */
export const clip = (p: Project, size: "desktop" | "phone") => `/work/${p.id}/${p.id}-${size}`;

const allProjects: Project[] = [
  {
    id: "winbrella",
    title: "Winbrella Fabrics",
    sector: "Fabrics · B2B",
    summary: "A B2B fabric catalogue used by buyers in 53+ countries",
    highlight: "Buyers in 53+ countries",
    content: [
      "Winbrella is the fabric brand of Tüzemen Textile in Bursa. Its buyers are spread across the world and needed a way to browse a large collection and request samples without waiting for a sales call.",
      "The result is a multilingual catalogue of 160+ designs and 800+ variants that buyers can filter, sort and browse. Fabrics go into a sample cart, and a single request reaches the sales team directly. An admin dashboard keeps stock and sample orders up to date. Buyers in 53+ countries use it today.",
    ],
    tags: ["Next.js", "Next-Intl", "Clerk", "TypeScript", "Tailwind CSS", "PostgreSQL", "Drizzle ORM"],
    featured: true,
    link: "https://winbrellafabrics.com",
    video: true,
    desktopImages: ["/work/winbrella/desktop-1.jpg"],
    mobileImages: ["/work/winbrella/phone-1.jpg"],
  },
  {
    id: "menupedia",
    title: "Menupedia",
    sector: "Restaurants",
    summary: "QR-code menus that restaurants update themselves, in the guest’s language",
    highlight: "Menus in 5 languages",
    content: [
      "Printed menus are slow and costly to change. With Menupedia, restaurant managers update prices and availability from a dashboard, and guests who scan the QR code at the table see the current menu straight away.",
      "Guests read the menu in their own language: English, Arabic, Turkish, Spanish or Russian, with a full right-to-left layout for Arabic. Owners can run several branches, invite staff, set their brand colours, print QR codes and see how often the menu is scanned.",
    ],
    tags: ["Next.js", "Next-Intl", "PostgreSQL", "TypeScript", "Drizzle ORM", "Tailwind CSS", "Clerk"],
    featured: true,
    link: "https://menu-pedia.com",
    video: true,
    desktopImages: ["/work/menupedia/desktop-1.jpg"],
    mobileImages: ["/work/menupedia/phone-1.jpg"],
  },
  {
    id: "hangflow",
    title: "Hangflow",
    sector: "Organisations",
    summary: "The official website of a youth organisation in Finland, maintained since 2024",
    highlight: "Maintained since 2024",
    content: [
      "Hangflow is a youth organisation in Finland. It needed one place where young people and partners can see what it does, find upcoming events, meet the board and get in touch, in Finnish and English.",
      "The site has been maintained and updated since 2024, alongside the organisation’s designers, as its needs change. It is their main website today.",
    ],
    tags: ["Next.js", "Next-Intl", "PostgreSQL", "Drizzle ORM", "TypeScript", "Tailwind CSS"],
    featured: true,
    link: "https://www.hangflow.org/en",
    video: true,
    desktopImages: ["/work/hangflow/desktop-1.jpg"],
    mobileImages: ["/work/hangflow/phone-1.jpg"],
  },
  {
    id: "tuzemen",
    title: "Tüzemen Group",
    sector: "Companies",
    summary: "A bilingual corporate website for a textile manufacturer and exporter",
    highlight: "English and Turkish",
    content: [
      "Tüzemen Group makes and exports fabrics from Bursa. It needed a corporate website that presents the group and its brands to international buyers, in English and Turkish.",
      "The result is a fast, bilingual site with the group’s story, brands and contact details, alongside the Winbrella catalogue built for the same group.",
    ],
    tags: ["Next.js", "Next-Intl", "PostgreSQL", "Tailwind CSS", "Drizzle ORM", "TypeScript"],
    featured: false,
    link: "https://www.tuzemengroup.com/en",
    video: true,
    desktopImages: ["/work/tuzemen/desktop-1.jpg"],
    mobileImages: ["/work/tuzemen/phone-1.jpg"],
  },
  {
    id: "hayat-goz",
    title: "Hayat Goz Clinic (demo)",
    sector: "Clinics · Demo",
    summary: "Demo: online appointment booking for an eye clinic, in three languages",
    highlight: "Booking in 3 languages",
    content: [
      "A demo of how a clinic can take bookings online. Patients choose a doctor, service, date and time in six short steps, in English, Arabic or Turkish, with a full right-to-left layout for Arabic.",
      "Only free slots are shown, and the server checks again before saving, so two patients can’t book the same time. Staff manage doctors, services, working hours and days off from an admin panel.",
    ],
    tags: ["Next.js", "Next-Intl", "date-fns", "Zod", "TypeScript", "PostgreSQL", "Drizzle ORM", "Tailwind CSS"],
    hidden: true,
    featured: false,
    link: "https://hayat-goz.vercel.app/en",
    desktopImages: [
      "https://wch957nrmt.ufs.sh/f/ik8BkBvrcXp6XbNg54uL4Sy3IBubENxGr0TPAio2deaWFLlp",
      "https://wch957nrmt.ufs.sh/f/ik8BkBvrcXp6UHoKDw7X9jbJyWH8qsh1QKl26fOVYFM3kECZ",
      "https://wch957nrmt.ufs.sh/f/ik8BkBvrcXp6Gfh8NzIXR2Y4jlcJVuWOz1D9eTpIdqQkhi6K",
    ],
    mobileImages: [
      "https://wch957nrmt.ufs.sh/f/ik8BkBvrcXp676xFdKo8Fmc0PYWVtegwBa31LoivzqfAM4CR",
      "https://wch957nrmt.ufs.sh/f/ik8BkBvrcXp6Xboh6qTL4Sy3IBubENxGr0TPAio2deaWFLlp",
      "https://wch957nrmt.ufs.sh/f/ik8BkBvrcXp6hxSfZYW1V6h0mfOs9wBgnatvoeHTuc8MGdyN",
    ],
  },
  {
    id: "hastory",
    title: "Hastory (demo)",
    sector: "Healthcare · AI demo",
    summary: "Demo: record a consultation and get a structured patient history",
    highlight: "Consultation to patient history",
    content: [
      "A demo of AI in a clinic’s daily work. The doctor records the consultation in the browser, and Hastory transcribes it and turns it into a structured patient history.",
      "Every AI answer is checked against a strict format before it is saved, so incomplete or malformed output never reaches a patient’s record. Each session can be reviewed and downloaded as a PDF, and the app can be installed on a phone or computer.",
    ],
    tags: ["Next.js", "PostgreSQL", "Clerk", "TypeScript", "Drizzle ORM", "Tailwind CSS"],
    hidden: true,
    featured: false,
    link: "https://hastory.vercel.app",
    desktopImages: [
      "https://wch957nrmt.ufs.sh/f/ik8BkBvrcXp6I4CvD9WdtZghsSzjUqFN95mVfWxr4J0Cyo8i",
      "https://wch957nrmt.ufs.sh/f/ik8BkBvrcXp6UUC0O5X9jbJyWH8qsh1QKl26fOVYFM3kECZz",
      "https://wch957nrmt.ufs.sh/f/ik8BkBvrcXp6Pifr3gilmOLdBSMXptnZqxDECUzFJlhyV9ew",
    ],
    mobileImages: [
      "https://wch957nrmt.ufs.sh/f/ik8BkBvrcXp62o4A5NCYLsanEH6K1Cr34ld5eJSwik8hDjbq",
      "https://wch957nrmt.ufs.sh/f/ik8BkBvrcXp6jmmmLhVnaH5gx8cEKCkieY1M4BLsXFR6pOnJ",
      "https://wch957nrmt.ufs.sh/f/ik8BkBvrcXp6pa4A3QNjVEeAYildJ0SHn6UCrw5X3KObZQ9L",
    ],
  },
  {
    id: "detour",
    title: "Detour",
    sector: "Tool · Open source",
    summary: "A free, open-source QR code maker: change where a code goes after it’s printed, and see its scans",
    highlight: "Editable after printing",
    content: [
      "A printed QR code usually can’t be changed. Detour points each code at a short link instead, so the destination can be changed after printing, from a menu PDF to an Instagram page to a link page, while the printed code stays the same.",
      "Codes can open a link, a Wi-Fi network or a phone number, in the owner’s colours. Every scan is counted, with a chart of scans per day. Detour also builds link-in-bio pages. Users sign in with Google or GitHub to save and manage their codes, and the code is open source.",
    ],
    tags: ["Next.js", "Auth.js", "PostgreSQL", "TypeScript", "Drizzle ORM", "Tailwind CSS"],
    featured: false,
    link: "https://detour-vidakai.vercel.app",
    video: true,
    desktopImages: ["/work/detour/desktop-1.jpg"],
    mobileImages: ["/work/detour/phone-1.jpg"],
  },
];

/** The projects shown on the site, in English. */
export const projects = allProjects.filter((p) => !p.hidden);

/**
 * The visible projects with their text in another language (from that language's dictionary).
 * Anything a translation leaves out stays in English.
 */
export const localizeProjects = (text: Record<string, ProjectText>): Project[] =>
  projects.map((p) => ({ ...p, titleLang: text[p.id]?.title ? undefined : "en", ...text[p.id] }));
