/**
 * All copy for the one-page site lives here, taken from the approved mockup
 * (mockups/portfolio-2026-12-29) and plan (ai/plans/portfolio.md). All copy is
 * still draft until Jeremiah signs it off.
 *
 * Placeholders: a link left as "" renders as a marked placeholder that says
 * what goes there when clicked. Work items with `example: true` are labelled
 * "Example project" with a "Placeholder image" tag.
 */

export const site = {
  name: "JC Solutions",
  owner: "Jeremiah Caballero",
  tagline: "Websites, prototypes and business apps",
  description:
    "Websites that get small businesses found online, prototypes for founders, and business apps that replace messy tools.",

  /** Links. "" = placeholder (the click shows what goes here). */
  links: {
    booking: "", // Calendly link
    email: "", // email address, e.g. "mailto:hello@example.com"
    linkedin: "", // LinkedIn profile URL
  },
};

/** What a placeholder link stands for, shown when it is clicked. */
export const linkLabels = {
  booking: "Calendly link",
  email: "email address",
  linkedin: "LinkedIn link",
} as const;

export const nav = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#how", label: "How it works" },
  { href: "#faq", label: "FAQ" },
  { href: "#about", label: "About" },
];

export const hero = {
  eyebrow: "Websites · Prototypes · Business apps",
  headline: "Websites and apps that grow your business.",
  lead: "Websites that bring you customers, prototypes that prove your idea, and apps that replace messy spreadsheets. No tech skills needed.",
};

/** The main action on every button. */
export const estimateLabel = "Get a free estimate";

export const services = {
  title: "Three ways I can help.",
  note: "Starting prices. The free estimate gives you a range for your own project.",
  items: [
    {
      name: "Custom Website",
      summary: "A fast website that gets you found on Google and AI search and turns visitors into enquiries.",
      price: "From $1,500",
      time: "Live in about 2 to 3 weeks",
    },
    {
      name: "Idea to Prototype",
      summary: "See your idea working, and show it to customers or investors, before you pay for the full build.",
      price: "From $900",
      time: "About 2 to 3 weeks",
    },
    {
      name: "Custom Business Apps",
      summary: "Replace spreadsheets and manual work, like inventory and bookings, with a tool built for how you run.",
      price: "From $6,000 for phase one",
      time: "About 3 months or more",
    },
  ],
};

export const work = {
  title: "The kind of work I do.",
  items: [
    { art: "website", title: "Website for a local café", kind: "Website", example: true },
    { art: "system", title: "Inventory system for a small shop", kind: "Business app", example: true },
    { art: "prototype", title: "App prototype for a first-time founder", kind: "Prototype", example: true },
  ] as const,
};

export const how = {
  title: "From first call to launch, one clear step at a time.",
  start: "Start",
  finish: "Finish line: you're live.",
  steps: [
    {
      title: "Plan",
      text: "We talk through your goals, your customers and what's slowing you down.",
      image: "/images/plan.webp",
      alt: "A developer and a café owner talking over coffee, the developer sketching ideas in a notebook",
    },
    {
      title: "Agree on what you need",
      text: "You get a clear written scope, price and timeline before any work starts.",
      image: "/images/agree.webp",
      alt: "A developer and a business owner shaking hands in front of a whiteboard plan",
    },
    {
      title: "Build, with a look every week",
      text: "I build in small steps and show you progress each week, so there are no surprises.",
      image: "/images/build.webp",
      alt: "A weekly check-in: the business owner gives a thumbs up at the developer's laptop, a calendar day circled behind them",
    },
    {
      title: "Test together",
      text: "You try everything on your phone and laptop, and I fix what needs fixing.",
      image: "/images/test.webp",
      alt: "The business owner tries the new site on a phone while the developer takes notes",
    },
    {
      title: "Launch, then 30 days of care",
      text: "We go live, and for 30 days I handle fixes and small changes, included.",
      image: "/images/launch.webp",
      alt: "The owner serves a customer who shows the shop's website on a phone, while the developer waves",
    },
  ],
};

export const faq = {
  title: "Questions clients ask first.",
  items: [
    {
      q: "How much will my project cost?",
      a: "Websites start from $1,500, prototypes from $900 and business apps from $6,000 for phase one. The free estimate gives you a rough range in a few minutes, and after a short call I send a fixed written quote.",
    },
    {
      q: "How long does it take?",
      a: "A website is usually live in about 2 to 3 weeks, a prototype takes about the same, and phase one of a business app about 3 months or more. These include a buffer, so the date I give you is a date I keep.",
    },
    {
      q: "I'm in Australia or the US. Does the time difference matter?",
      a: "No. I keep set hours that overlap with yours for calls, and most of the work happens in writing, so you often wake up to progress.",
    },
    {
      q: "Do I own the website and the code?",
      a: "Yes. Once the project is paid, the code, domain and accounts are yours. I can hand everything over or keep looking after it for you.",
    },
  ],
};

export const about = {
  title: "Hi, I'm Jeremiah, the person behind JC Solutions.",
  text: "I'm a full-stack developer and former tech lead with 9 years of experience. You work with me directly, from the first call to launch and after, and I reply within one business day.",
  portrait: "/images/about-line.webp",
  portraitAlt: "Jeremiah Caballero, smiling with arms crossed, drawn in line art",
};

export const closing = {
  title: "Not sure what you need? Start with a free estimate.",
  steps: [
    { name: "Chat", text: "Answer a few quick questions about your project." },
    { name: "Rough price", text: "See a price range straight away." },
    { name: "Book a call", text: "Pick a time to plan it with me." },
  ],
};

/** The estimate chat isn't built yet: the button opens this placeholder. */
export const estimate = {
  title: "Free estimate",
  text: "The estimate chat goes here. It asks a few questions about your project, gives a rough price range, then links to a call on Calendly.",
  label: "Placeholder: AI estimate chat",
};
