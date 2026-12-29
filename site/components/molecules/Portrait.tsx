"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { portrait } from "@/content/art";
import { prefersReducedMotion } from "@/lib/motion";

const DRAW_MS = 2000;

/**
 * Jeremiah's line-art portrait draws itself stroke by stroke when it scrolls into view,
 * then the full image fades in. Tap to replay. Reduced motion shows the image at once.
 */
export function Portrait({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const fig = ref.current;
    if (!fig || prefersReducedMotion()) {
      fig?.classList.add("is-done");
      return;
    }
    const paths = [...fig.querySelectorAll<SVGPathElement>(".about__draw path")];
    const lengths = paths.map((p) => p.getTotalLength());
    const total = lengths.reduce((a, b) => a + b, 0);
    const raw = lengths.map((l) => Math.max(20, (l / total) * DRAW_MS));
    const scale = DRAW_MS / (0.85 * raw.reduce((a, b) => a + b, 0));
    const durations = raw.map((d) => d * scale);
    let timer = 0;

    const hide = () => {
      fig.classList.remove("is-done");
      paths.forEach((p, i) => {
        p.style.transition = "none";
        p.style.strokeDasharray = `${lengths[i]}`;
        p.style.strokeDashoffset = `${lengths[i]}`;
      });
    };
    const play = () => {
      hide();
      void fig.getBoundingClientRect(); // apply the hidden state before animating
      let t = 200;
      paths.forEach((p, i) => {
        p.style.transition = `stroke-dashoffset ${durations[i]}ms linear ${t}ms`;
        p.style.strokeDashoffset = "0";
        t += durations[i] * 0.85;
      });
      clearTimeout(timer);
      timer = window.setTimeout(() => fig.classList.add("is-done"), t + 200);
    };

    hide();
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(fig);
    fig.addEventListener("click", play);
    return () => {
      io.disconnect();
      fig.removeEventListener("click", play);
      clearTimeout(timer);
    };
  }, []);

  return (
    <figure ref={ref} className="about__photo reveal">
      <svg className="about__draw" viewBox={portrait.viewBox} aria-hidden="true">
        {portrait.paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
      <Image src={src} alt={alt} width={480} height={600} sizes="(max-width: 960px) 320px, 360px" />
    </figure>
  );
}
