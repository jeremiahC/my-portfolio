import { EstimateButton } from "@/components/atoms/EstimateButton";
import { closing } from "@/content/site";

/** Navy closing: how the estimate works, and the main button again. */
export function Closing() {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="wrap">
        <h2 id="closing-title" className="reveal">
          {closing.title}
        </h2>
        <ol className="estimate-steps reveal">
          {closing.steps.map((s) => (
            <li key={s.name}>
              <b>{s.name}</b> {s.text}
            </li>
          ))}
        </ol>
        <EstimateButton from="closing" />
      </div>
    </section>
  );
}
