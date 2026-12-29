import { site } from "@/content/site";

const external = Boolean(site.bookingUrl);
const variants = { primary: "btn", light: "btn btn--light", text: "text-link" } as const;

/** The one call to action: books a call, or scrolls to the contact form until a booking link is set. */
export function BookLink({ variant = "primary" }: { variant?: keyof typeof variants }) {
  return (
    <a
      className={variants[variant]}
      href={site.bookingUrl || "#contact"}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      Book a free 20-minute call <span className="arrow" aria-hidden="true">{external ? "↗" : "→"}</span>
    </a>
  );
}
