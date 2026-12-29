import { BookLink } from "@/components/atoms/BookLink";
import { Emphasis } from "@/components/atoms/Emphasis";
import { ContactForm } from "@/components/organisms/ContactForm";
import { closing, site } from "@/content/site";
import { showPlaceholders } from "@/lib/placeholder";

/** Closing call to action on ink, with the contact form. */
export function Closing() {
  return (
    <section className="band on-ink" id="contact" aria-labelledby="contact-title">
      <div className="wrap closing">
        <div>
          <h2 id="contact-title">
            <Emphasis text={closing.headline} />
          </h2>
          <p className="closing__lead">{closing.lead}</p>
          {site.bookingUrl ? (
            <BookLink variant="light" />
          ) : (
            showPlaceholders && <p className="closing__booking">{closing.bookingPlaceholder}</p>
          )}
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
