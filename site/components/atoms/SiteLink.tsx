"use client";

import { linkLabels, site } from "@/content/site";
import { track } from "@/lib/analytics";

type LinkKey = keyof typeof site.links;

/** Dispatched by a placeholder link; organisms/Toast shows the message. */
export const PLACEHOLDER_EVENT = "placeholder";

/**
 * A link from site.links (booking, email, LinkedIn). While its URL is still ""
 * it stays a marked placeholder: clicking says what goes there.
 */
export function SiteLink({ to, className = "text-link", children }: { to: LinkKey; className?: string; children: React.ReactNode }) {
  const href = site.links[to];
  const external = href.startsWith("http");
  return (
    <a
      className={className}
      href={href || "#"}
      data-placeholder={href ? undefined : linkLabels[to]}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={(e) => {
        if (!href) {
          e.preventDefault();
          window.dispatchEvent(new CustomEvent(PLACEHOLDER_EVENT, { detail: linkLabels[to] }));
          return;
        }
        track(to === "booking" ? "book_call_click" : "contact_click", { to });
      }}
    >
      {children}
    </a>
  );
}
