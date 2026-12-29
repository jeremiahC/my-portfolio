import { SectionHead } from "@/components/molecules/SectionHead";
import { carePlan, services } from "@/content/site";
import { ph, showPlaceholders } from "@/lib/placeholder";

export function Services() {
  return (
    <section className="band" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <SectionHead label="Services" id="services-title" title="Three ways I can help." />
        <div className="rows">
          {services.map((s) => (
            <article className="row" key={s.n}>
              <h3>{s.name}</h3>
              <div className="row__body">
                <p className="row__summary">{s.summary}</p>
                <p className="row__details">{s.details}</p>
                <p className="row__price">{ph(s.price)}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="care">
          <strong>{carePlan.title}</strong> {carePlan.body}
          {showPlaceholders && <span> {carePlan.note}</span>}
        </p>
      </div>
    </section>
  );
}
