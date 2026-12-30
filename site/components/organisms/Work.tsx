import { SectionHead } from "@/components/molecules/SectionHead";
import { WorkCard } from "@/components/molecules/WorkCard";
import { work } from "@/content/site";

export function Work() {
  return (
    <section className="band" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead label="Work" id="work-title" title={work.title} />
        <div className="work">
          {work.items.map((w) => (
            <WorkCard key={w.title} {...w} />
          ))}
        </div>
      </div>
    </section>
  );
}
