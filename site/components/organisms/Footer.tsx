import { site } from "@/content/site";
import { showPlaceholders } from "@/lib/placeholder";

const profileLinks = [
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "Upwork", href: site.links.upwork },
  { label: "GitHub", href: site.links.github },
  { label: "Email", href: site.links.email ? `mailto:${site.links.email}` : "" },
].filter((l) => l.href || showPlaceholders);

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span className="wordmark">
          <b>{site.name}</b>
        </span>
        {profileLinks.length > 0 && (
          <nav aria-label="Profiles">
            {profileLinks.map((l) =>
              l.href ? (
                <a key={l.label} href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {l.label}
                </a>
              ) : (
                <span key={l.label}>{l.label} [add link]</span>
              ),
            )}
          </nav>
        )}
        <small>
          © {new Date().getFullYear()} {site.name} · {site.location}
        </small>
      </div>
    </footer>
  );
}
