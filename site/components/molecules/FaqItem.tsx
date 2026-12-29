/** One question that opens to its answer. */
export function FaqItem({ q, a, open = false }: { q: string; a: string; open?: boolean }) {
  return (
    <details open={open}>
      <summary>{q}</summary>
      <p>{a}</p>
    </details>
  );
}
