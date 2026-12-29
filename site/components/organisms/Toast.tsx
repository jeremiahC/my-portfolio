"use client";

import { useEffect, useState } from "react";
import { PLACEHOLDER_EVENT } from "@/components/atoms/SiteLink";

/** Says what goes where when a placeholder link is clicked. */
export function Toast() {
  const [text, setText] = useState("");
  const [on, setOn] = useState(false);
  useEffect(() => {
    let timer = 0;
    const show = (e: Event) => {
      setText(`Placeholder: the ${(e as CustomEvent<string>).detail} goes here.`);
      setOn(true);
      clearTimeout(timer);
      timer = window.setTimeout(() => setOn(false), 2400);
    };
    addEventListener(PLACEHOLDER_EVENT, show);
    return () => {
      removeEventListener(PLACEHOLDER_EVENT, show);
      clearTimeout(timer);
    };
  }, []);
  return (
    <div className={on ? "toast is-on" : "toast"} role="status" aria-live="polite">
      {text}
    </div>
  );
}
