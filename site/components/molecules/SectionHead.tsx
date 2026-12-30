import { Eyebrow } from "@/components/atoms/Eyebrow";

/** Eyebrow label and section heading; rises into view once. */
export function SectionHead({ label, id, title }: { label: string; id: string; title: string }) {
  return (
    <div className="section-head reveal">
      <Eyebrow>{label}</Eyebrow>
      <h2 id={id}>{title}</h2>
    </div>
  );
}
