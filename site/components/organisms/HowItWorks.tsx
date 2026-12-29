import { Milestone } from "@/components/molecules/Milestone";
import { SectionHead } from "@/components/molecules/SectionHead";
import { Roadmap } from "@/components/molecules/Roadmap";
import { how } from "@/content/site";

export function HowItWorks() {
  return (
    <section className="band band--line" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <SectionHead label="How it works" id="how-title" title={how.title} />
        <Roadmap start={how.start} finish={how.finish}>
          {how.steps.map((s) => (
            <Milestone key={s.title} {...s} />
          ))}
        </Roadmap>
      </div>
    </section>
  );
}
