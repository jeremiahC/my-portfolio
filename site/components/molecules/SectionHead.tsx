/** Eyebrow label in columns 1 to 3, heading (and optional note) in 4 to 12. */
export function SectionHead({ label, id, title, note }: { label: string; id: string; title: string; note?: React.ReactNode }) {
  const heading = <h2 id={id}>{title}</h2>;
  return (
    <div className="section-head reveal">
      <span className="eyebrow">{label}</span>
      {note === undefined ? (
        heading
      ) : (
        <div className="section-head__text">
          {heading}
          {note}
        </div>
      )}
    </div>
  );
}
