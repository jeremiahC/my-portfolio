import { SectionHead } from "@/components/molecules/SectionHead";
import { BookingPair, mockups } from "@/components/molecules/ScreenMocks";
import { work } from "@/content/site";
import { real, showPlaceholders } from "@/lib/placeholder";

export function Work() {
  return (
    <section className="band band--alt" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead label="Work" id="work-title" title={work.heading} note={showPlaceholders ? <p>{work.note}</p> : null} />
        <div className="work">
          {work.cases.map((c) => {
            const Mock = c.featured ? BookingPair : mockups[c.id as keyof typeof mockups];
            return (
              <article className={`case${c.featured ? " case--featured" : ""}`} key={c.id} id={`case-${c.id}`}>
                <div className="case__pic">
                  <Mock />
                </div>
                <h3 className="case__title">{c.title}</h3>
                <p className="case__meta">{c.meta}</p>
                {real(c.result) && <p className="case__result">{c.result}</p>}
                {/* [Placeholder] points at the contact form until each case study has its own page */}
                <a className="case__cover" href="#contact" aria-label={`${c.title}: ask me about this project`} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
