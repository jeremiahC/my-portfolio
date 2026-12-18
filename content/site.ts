/**
 * All copy for the one-page site lives here.
 *
 * Anything in [square brackets] is a placeholder that still needs Jeremiah's
 * real content or sign-off (design rules, section 8). The page hides bracketed
 * text (lib/placeholder.ts); set NEXT_PUBLIC_SHOW_PLACEHOLDERS=true to see it.
 * Search for "[" before launch: nothing in brackets should ship.
 */

export const site = {
  name: "Jeremiah Caballero",
  tagline: "Websites and business apps",
  description:
    "Full-stack developer and former tech lead with 9 years of experience. I build websites and business apps that bring you customers and save your team hours every week.",
  location: "Full-stack developer, Philippines",

  /** Profile links. Empty strings render as marked placeholders. */
  links: {
    linkedin: "", // [add LinkedIn URL]
    upwork: "", // [add Upwork URL]
    github: "", // [add GitHub URL]
    email: "", // [add email address]
  },

  /**
   * Hero still and intro video. Drop the files in /public and set the paths.
   * Until then the hero shows an ink placeholder with a bracketed label.
   * Spec: 16:9, warm grade, poster frame shows your face, 60 to 90 seconds,
   * captions on (design rules, sections 7 and 7b).
   */
  hero: {
    still: "", // e.g. "/hero-still.jpg"  [Placeholder: still from your intro video]
    video: "", // e.g. "/intro.mp4"
    captions: "", // e.g. "/intro.en.vtt"
    videoLabel: "Meet me before we talk",
      },

  /** Portrait for the About section, 4:5, natural light. */
  portrait: "", // e.g. "/portrait.jpg"  [Placeholder: your portrait]

  /** Cal.com or Calendly link. Empty = button scrolls to the form. */
  bookingUrl: "", // [Placeholder: your Cal.com or Calendly link]
};

export const hero = {
  kicker: "Jeremiah Caballero · Full-stack developer and filmmaker",
  // Emphasis words are wrapped in *asterisks* and rendered as accent italics.
  headline: "Websites and apps that bring you *customers*.",
  lead: "I'm a full-stack developer and former tech lead. I build websites and business apps for small and growing businesses, from the first call to launch.",
};

export const services = [
  {
    n: "01",
    name: "Custom Website",
    summary:
      "A fast website designed around your brand that ranks on Google and turns visitors into enquiries.",
    details:
      "Design, development, on-page SEO, analytics and deployment, with 30 days of care included.",
    price: "From $1,500 [draft]",
  },
  {
    n: "02",
    name: "Idea to Prototype",
    summary: "See your idea working before you invest in the full build.",
    details:
      "A discovery workshop, a clickable or working prototype, and a build plan with phases and costs.",
    price: "From $900 [draft]",
  },
  {
    n: "03",
    name: "Custom Business Apps",
    summary:
      "Replace spreadsheets and manual work with a tool built for how your business runs.",
    details:
      "Booking, staff scheduling, HR, inventory and client portals. Phase one in 4 to 6 weeks with a written scope. AI chat assistants and automation as an add-on.",
    price: "Phase one from $6,000 [draft]",
  },
];

export const carePlan = {
  title: "Monthly care plan.",
  body: "After the 30 included days: hosting, updates, small changes and an SEO check-in for a flat monthly fee.",
  note: "[Draft: care plan and service prices]",
};

export const work = {
  heading: "Software that replaced spreadsheets and email threads.",
  note: "[Placeholder projects. Each gets its own page with the problem, what I built and the real result.]",
  cases: [
    {
      id: "bookings",
      title: "Booking app for activity spaces",
      meta: "Business app · Next.js, NestJS, PostgreSQL",
      result: "Result: [add real result, for example hours saved per week]",
      featured: true,
      tag: "Featured",
      short: "Booking app",
      stripMeta: "Business app · [placeholder]",
    },
    {
      id: "hr",
      title: "HR system for a growing team",
      meta: "Business app · HR",
      result: "Result: [add real result]",
      tag: "[year]",
      short: "HR system",
      stripMeta: "Business app · [placeholder]",
    },
    {
      id: "english",
      title: "English learning app",
      meta: "Web app · Education",
      result: "Result: [add real result]",
      tag: "[year]",
      short: "English learning app",
      stripMeta: "Web app · [placeholder]",
    },
  ],
};

export const about = {
  heading:
    "I help business owners get software that fits how they actually work.",
  paragraphs: [
    "I've spent 9 years building web apps, most recently leading a development team as tech lead. I've seen what makes projects go well: a clear scope, small phases and someone who answers your messages.",
    "Now I work directly with businesses. You talk to the person who designs and builds your project, from the first call to launch and after. I'm based in the Philippines and keep set hours for calls that overlap with yours [add your hours].",
  ],
};

export const faq = {
  note: "[Draft answers, check before launch.]",
  items: [
    {
      q: "How much does a custom website cost?",
      a: "It depends on the pages and features you need. Custom websites start from $1,500, prototypes from $900, and business apps from $6,000 for phase one. After our call I send a fixed written quote. [Draft prices]",
    },
    {
      q: "How long does a project take?",
      a: "A custom website usually takes 3 to 5 weeks. A prototype takes 1 to 3 weeks. Phase one of a business app takes 4 to 6 weeks, with the scope agreed in writing first.",
    },
    {
      q: "Do you work with clients outside the Philippines?",
      a: "Yes. I work with clients abroad and keep set hours for calls that overlap with yours. Most of the work happens in writing, so time zones rarely slow things down.",
    },
    {
      q: "Do I own the code?",
      a: "Yes. Once the project is paid, the code, domain and accounts are yours. I can hand everything over or keep looking after it on a care plan.",
    },
  ],
};

export const offer = {
  label: "Direct clients",
  headline: "Work with me directly and save *15%* for your first 3 months.",
  note: "[Draft offer, check before launch]",
};

export const closing = {
  headline: "Have an idea or a slow website? *Let's talk.*",
  lead: "Book a free 20-minute call, or tell me what you need and I'll reply within one business day.",
  bookingPlaceholder:
    "[Placeholder: your Cal.com or Calendly booking calendar goes here.]",
};

export const form = {
  needs: [
    "A custom website",
    "A prototype of my idea",
    "A custom business app",
    "Help with my existing site",
  ],
  budgets: [
    "Not sure yet",
    "Under $2,000",
    "$2,000 to $5,000",
    "$5,000 to $10,000",
    "Over $10,000",
  ],
};
