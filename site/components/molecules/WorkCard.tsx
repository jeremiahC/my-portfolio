import { PlaceholderLabel } from "@/components/atoms/PlaceholderLabel";
import { WorkArt, type WorkKind } from "@/components/atoms/WorkArt";

/** A project card. Example projects keep their placeholder art and labels until real work replaces them. */
export function WorkCard({ art, title, kind, example }: { art: WorkKind; title: string; kind: string; example: boolean }) {
  return (
    <article className="card reveal">
      <figure className="card__img">
        <WorkArt kind={art} />
        {example && <PlaceholderLabel>Placeholder image: {kind}</PlaceholderLabel>}
      </figure>
      <h3>{title}</h3>
      <p className="card__meta">
        {kind}
        {example && " · Example project"}
      </p>
    </article>
  );
}
