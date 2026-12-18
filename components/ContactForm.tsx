"use client";

import { useState } from "react";
import { form as copy, site } from "@/content/site";
import { ph } from "@/lib/placeholder";
import { validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";

type Status = { kind: "idle" | "sending" | "sent" | "error"; text: string };

const fallbackContact = site.links.email
  ? `email me at ${site.links.email}`
  : site.bookingUrl
    ? "use the booking link instead"
    : "reach me on LinkedIn or Upwork [add a fallback contact]";

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", text: "" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const input: ContactInput = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      need: String(fd.get("need") ?? ""),
      budget: String(fd.get("budget") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const found = validateContact(input);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ kind: "error", text: "Check the highlighted fields, then send again." });
      const first = Object.keys(found)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ kind: "sending", text: "Sending…" });
    const formEl = e.currentTarget;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...input, company: String(fd.get("company") ?? "") }),
      });
      if (res.ok) {
        formEl.reset();
        setStatus({ kind: "sent", text: "Thanks. I'll reply within one business day." });
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus({ kind: "error", text: "Check the highlighted fields, then send again." });
      } else if (data.error === "not_connected") {
        setStatus({
          kind: "error",
          text: ph(`[Not connected yet] This form isn't wired up, so nothing was sent. Please ${fallbackContact}.`),
        });
      } else {
        setStatus({
          kind: "error",
          text: ph(`Something went wrong and your message wasn't sent. Try again, or ${fallbackContact}.`),
        });
      }
    } catch {
      setStatus({
        kind: "error",
        text: "Your connection dropped and the message wasn't sent. Check it and try again.",
      });
    }
  }

  const field = (name: keyof ContactInput) => ({
    name,
    id: `f-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `f-${name}-err` : undefined,
  });

  const err = (name: keyof ContactInput) =>
    errors[name] ? (
      <span className="field__error" id={`f-${name}-err`}>
        {errors[name]}
      </span>
    ) : null;

  return (
    <form className="form" noValidate onSubmit={onSubmit} aria-label="Contact form">
      <div className="form__two">
        <label className="field">
          Name
          <input {...field("name")} autoComplete="name" />
          {err("name")}
        </label>
        <label className="field">
          Email
          <input {...field("email")} type="email" autoComplete="email" />
          {err("email")}
        </label>
      </div>
      <label className="field">
        What do you need?
        <select {...field("need")}>
          {copy.needs.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className="field">
        Budget range
        <select {...field("budget")}>
          {copy.budgets.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>
      <label className="field">
        Tell me a little about it
        <textarea {...field("message")} />
        {err("message")}
      </label>
      <div className="form__hp" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="btn" type="submit" style={{ justifySelf: "start" }} disabled={status.kind === "sending"}>
        Send message <span className="arrow" aria-hidden="true">→</span>
      </button>
      <p
        className={`form__status${status.kind === "error" ? " form__status--error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status.text}
      </p>
    </form>
  );
}
