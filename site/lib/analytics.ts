/**
 * Google Analytics events for the plan's success metric (good inquiries):
 * estimate opens and call bookings. Does nothing until NEXT_PUBLIC_GA_ID is set
 * and the gtag script (app/layout.tsx) has loaded.
 */
export const gaId = process.env.NEXT_PUBLIC_GA_ID || "";

type Gtag = (command: "event", name: string, params?: Record<string, string>) => void;

export function track(name: "estimate_open" | "book_call_click" | "contact_click", params?: Record<string, string>) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", name, params);
}
