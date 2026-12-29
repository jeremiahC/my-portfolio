import { BookLink } from "@/components/atoms/BookLink";
import { Emphasis } from "@/components/atoms/Emphasis";
import { offer } from "@/content/site";
import { showPlaceholders } from "@/lib/placeholder";

/** The one forest green panel: the direct client offer. */
export function Offer() {
  return (
    <section className="offer" aria-labelledby="offer-title">
      <div className="wrap">
        <h2 id="offer-title">
          <Emphasis text={offer.headline} />
        </h2>
        <BookLink variant="text" />
        {showPlaceholders && <span className="offer__note">{offer.note}</span>}
      </div>
    </section>
  );
}
