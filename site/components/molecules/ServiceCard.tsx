/** One service: name, what it does, starting price and time. */
export function ServiceCard({ name, summary, price, time }: { name: string; summary: string; price: string; time: string }) {
  return (
    <article className="service reveal">
      <h3>{name}</h3>
      <p>{summary}</p>
      <p className="service__meta">
        <strong>{price}</strong> · {time}
      </p>
    </article>
  );
}
