"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const nav = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
];

/** Paper type over the hero; becomes the sticky paper bar once past it (rules 7b). */
export function Header() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const update = () => {
      if (!hero) return setSolid(true);
      setSolid(hero.getBoundingClientRect().bottom <= 72 + 8);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className={`site-header${solid ? " is-solid" : ""}`}>
      <div className="wrap">
        <a className="wordmark" href="#top">
          <b>{site.name}</b>
          <span>{site.tagline}</span>
        </a>
        <nav className="site-nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#contact">
          Book a call ↗
        </a>
      </div>
    </header>
  );
}
