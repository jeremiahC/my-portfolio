import { FaqItem } from "@/components/molecules/FaqItem";
import { SectionHead } from "@/components/molecules/SectionHead";
import { faq } from "@/content/site";

export function Faq() {
  return (
    <section className="band band--line" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-wrap">
        <SectionHead label="FAQ" id="faq-title" title={faq.title} />
        <div className="faq">
          {faq.items.map((f, i) => (
            <FaqItem key={f.q} {...f} open={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
