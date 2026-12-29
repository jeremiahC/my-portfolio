import { SectionHead } from "@/components/molecules/SectionHead";
import { faq } from "@/content/site";
import { ph, showPlaceholders } from "@/lib/placeholder";

export function Faq() {
  return (
    <section className="band band--alt" id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <SectionHead label="Questions" id="faq-title" title="What clients usually ask first." note={showPlaceholders ? <p>{faq.note}</p> : null} />
        <div className="faq">
          {faq.items.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p>{ph(item.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
