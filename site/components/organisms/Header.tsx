import { SiteLink } from "@/components/atoms/SiteLink";
import { Wordmark } from "@/components/molecules/Wordmark";
import { nav } from "@/content/site";

/** Floating glass navbar over the hero; the logo writes itself on load. */
export function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Wordmark href="#top" write />
        <nav className="site-nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <SiteLink to="booking" className="header-link">
          Book a call ↗
        </SiteLink>
      </div>
    </header>
  );
}
