"use client";

import { useEffect } from "react";

/**
 * Elements marked .reveal fade and rise once as they enter the view. They only start
 * hidden when <html> has .motion (set before paint unless reduced motion is on, see
 * lib/motion.ts), so content is never hidden without JS or with reduced motion.
 */
export function Reveal() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("motion") || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            observer.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
