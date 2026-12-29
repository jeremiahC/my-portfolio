"use client";

import { estimateLabel } from "@/content/site";
import { track } from "@/lib/analytics";

/** The main action: opens the estimate chat (#estimate). `from` names the spot for analytics. */
export function EstimateButton({ from }: { from: string }) {
  return (
    <button
      className="btn"
      type="button"
      onClick={() => {
        document.querySelector<HTMLDialogElement>("#estimate")?.showModal();
        track("estimate_open", { from });
      }}
    >
      {estimateLabel} <span className="arrow" aria-hidden="true">→</span>
    </button>
  );
}
