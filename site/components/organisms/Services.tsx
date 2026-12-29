import { ServiceCard } from "@/components/molecules/ServiceCard";
import { SectionHead } from "@/components/molecules/SectionHead";
import { services } from "@/content/site";

export function Services() {
  return (
    <section className="band" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <SectionHead label="Services" id="services-title" title={services.title} />
        <div className="services">
          {services.items.map((s) => (
            <ServiceCard key={s.name} {...s} />
          ))}
        </div>
        <p className="note">{services.note}</p>
      </div>
    </section>
  );
}
