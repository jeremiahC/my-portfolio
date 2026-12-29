import { Wordmark } from "@/components/molecules/Wordmark";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Wordmark />
        <small>
          © {new Date().getFullYear()} {site.name} by {site.owner} · {site.tagline}
        </small>
      </div>
    </footer>
  );
}
