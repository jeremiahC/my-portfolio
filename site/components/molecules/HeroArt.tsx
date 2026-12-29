"use client";

import { useEffect, useRef } from "react";
import { BuildingBlocks } from "@/components/atoms/BuildingBlocks";

/** The building blocks stack one by one on load, the orange one last. CSS skips it under reduced motion. */
export function HeroArt() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => ref.current?.classList.add("is-built"));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, []);
  return (
    <div ref={ref} className="hero__art" aria-hidden="true">
      <BuildingBlocks />
    </div>
  );
}
