"use client";

import { useEffect, useRef } from "react";
import { logo } from "@/content/art";
import { prefersReducedMotion } from "@/lib/motion";

const WRITE_MS = 1300;

/** The JC monogram written in one pen stroke on load, then the orange dot pops in. Shown drawn with reduced motion. */
export function LogoWrite() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || prefersReducedMotion()) return;
    const strokes = [...svg.querySelectorAll("path")];
    const lengths = strokes.map((p) => p.getTotalLength());
    const total = lengths.reduce((a, b) => a + b, 0);
    strokes.forEach((p, i) => {
      p.style.strokeDasharray = `${lengths[i]}`;
      p.style.strokeDashoffset = `${lengths[i]}`;
    });
    let timer = 0;
    const frame = requestAnimationFrame(() => {
      let t = 250;
      strokes.forEach((p, i) => {
        const d = (lengths[i] / total) * WRITE_MS;
        p.style.transition = `stroke-dashoffset ${d}ms ease-in-out ${t}ms`;
        p.style.strokeDashoffset = "0";
        t += d;
      });
      timer = window.setTimeout(() => svg.classList.add("is-written"), t);
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, []);

  return (
    <svg ref={ref} className="logo-mark logo-mark--write" viewBox={logo.viewBox} aria-hidden="true">
      <g className="logo-strokes">
        {logo.strokes.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <circle className="logo-dot" {...logo.dot} />
    </svg>
  );
}
