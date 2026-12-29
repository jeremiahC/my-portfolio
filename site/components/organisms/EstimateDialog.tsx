"use client";

import { PlaceholderLabel } from "@/components/atoms/PlaceholderLabel";
import { estimate } from "@/content/site";

/** The estimate chat (placeholder until it's built). Every EstimateButton opens it. */
export function EstimateDialog() {
  return (
    <dialog
      id="estimate"
      className="estimate"
      aria-labelledby="estimate-title"
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <h2 id="estimate-title">{estimate.title}</h2>
      <p>{estimate.text}</p>
      <PlaceholderLabel as="p">{estimate.label}</PlaceholderLabel>
      <button className="btn btn--small" type="button" onClick={(e) => e.currentTarget.closest("dialog")?.close()}>
        Close
      </button>
    </dialog>
  );
}
