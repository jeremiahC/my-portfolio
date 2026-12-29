import { site } from "@/content/site";

const nav = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
];

/** Sticky paper bar with a hairline from the first screen (rules 7b). */
export function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="wordmark" href="#top">
          <b>{site.name}</b>
          <span>{site.tagline}</span>
        </a>
        <nav className="site-nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#contact">
          Book a call ↗
        </a>
      </div>
    </header>
  );
}
