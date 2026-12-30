"use client";

import { useEffect, useRef } from "react";
import { EstimateButton } from "@/components/atoms/EstimateButton";
import { prefersReducedMotion } from "@/lib/motion";

const NS = "http://www.w3.org/2000/svg";

/**
 * A path from Start to the finish line that draws as the visitor scrolls. An orange
 * marker travels along it; each milestone (and its image) pops in as the marker reaches
 * its flag, and the finish button appears at the end. Reduced motion shows it all at once.
 * `children` are the <Milestone> items.
 */
export function Roadmap({ start, finish, children }: { start: string; finish: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const roadmap = ref.current;
    if (!roadmap) return;
    const reduced = prefersReducedMotion();
    const q = <T extends Element>(s: string) => roadmap.querySelector(s) as T;
    const svg = q<SVGSVGElement>(".roadmap__svg");
    const track = q<SVGPathElement>(".roadmap__track");
    const path = q<SVGPathElement>(".roadmap__path");
    const marker = q<SVGCircleElement>(".roadmap__marker");
    const flagsGroup = q<SVGGElement>(".roadmap__flags");
    const startEl = q<HTMLElement>(".roadmap__start");
    const finishEl = q<HTMLElement>(".roadmap__finish");
    const steps = [...roadmap.querySelectorAll<HTMLElement>(".milestone")];
    let length = 0;
    let flags: { g: SVGGElement; y: number }[] = [];

    // Top of an element within the roadmap. offsetTop ignores the reveal transforms;
    // walk the offsetParent chain because a transformed milestone becomes one.
    const top = (el: HTMLElement) => {
      let y = 0;
      for (let n: HTMLElement | null = el; n && n !== roadmap; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
      return y;
    };

    function update() {
      const box = roadmap!.getBoundingClientRect();
      const progress = reduced ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.6 - box.top) / box.height));
      const at = length * progress;
      path.style.strokeDashoffset = `${length - at}`;
      const pt = path.getPointAtLength(at);
      marker.setAttribute("cx", `${pt.x}`);
      marker.setAttribute("cy", `${pt.y}`);
      flags.forEach((f, i) => {
        const on = reduced || pt.y >= f.y - 1;
        f.g.classList.toggle("is-on", on);
        steps[i].classList.toggle("is-on", on);
      });
      finishEl.classList.toggle("is-on", reduced || progress >= 0.99);
    }

    // Path through the start, beside each milestone heading (alternating sides), to the finish label.
    function layout() {
      const box = roadmap!.getBoundingClientRect();
      const narrow = innerWidth <= 760;
      const cx = narrow ? 20 : box.width / 2;
      const amp = narrow ? 0 : 40;
      const points = [{ x: cx, y: top(startEl) + startEl.offsetHeight / 2 + (narrow ? 0 : 24) }];
      steps.forEach((li, i) => {
        const title = li.querySelector("h3") as HTMLElement;
        points.push({ x: cx + (i % 2 ? amp : -amp), y: top(title) + title.offsetHeight / 2 });
      });
      points.push({ x: cx, y: top(finishEl.querySelector(".roadmap__finish-label") as HTMLElement) - 16 });

      let d = `M ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const mid = (b.y - a.y) / 2;
        d += ` C ${a.x} ${a.y + mid}, ${b.x} ${b.y - mid}, ${b.x} ${b.y}`;
      }
      track.setAttribute("d", d);
      path.setAttribute("d", d);
      length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;

      flagsGroup.replaceChildren();
      flags = points.slice(1, -1).map((p, i) => {
        const g = document.createElementNS(NS, "g");
        g.setAttribute("class", "flag");
        const c = document.createElementNS(NS, "circle");
        c.setAttribute("cx", `${p.x}`);
        c.setAttribute("cy", `${p.y}`);
        c.setAttribute("r", "15");
        const t = document.createElementNS(NS, "text");
        t.setAttribute("x", `${p.x}`);
        t.setAttribute("y", `${p.y}`);
        t.textContent = `${i + 1}`;
        g.append(c, t);
        flagsGroup.append(g);
        return { g, y: p.y };
      });
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      update();
    }

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const onResize = () => requestAnimationFrame(layout);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    document.fonts?.ready.then(layout);
    // Images can change heights as they load.
    roadmap.querySelectorAll("img").forEach((img) => img.complete || img.addEventListener("load", onResize, { once: true }));
    layout();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="roadmap">
      <svg className="roadmap__svg" aria-hidden="true">
        <path className="roadmap__track" />
        <path className="roadmap__path" />
        <g className="roadmap__flags" />
        <circle className="roadmap__marker" r="8" />
      </svg>
      <p className="roadmap__start">{start}</p>
      <ol className="roadmap__steps">{children}</ol>
      <div className="roadmap__finish">
        <p className="roadmap__finish-label">{finish}</p>
        <EstimateButton from="roadmap" />
      </div>
    </div>
  );
}
