"use client";

import { useEffect, useState } from "react";

/**
 * Tracks the section currently in view using IntersectionObserver.
 * Pass an array of section ids (without `#`) to observe.
 *
 * Returns the id of the section closest to the top of the viewport.
 */
export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const observers: IntersectionObserver[] = [];

    // Track visible sections and pick the topmost one whenever entries update.
    const visible = new Map<string, number>();

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visible.set(id, entry.intersectionRatio);
            } else {
              visible.delete(id);
            }
          });

          // Choose section with greatest intersection ratio
          if (visible.size > 0) {
            const next = [...visible.entries()].sort((a, b) => b[1] - a[1])[0][0];
            setActiveId(next);
          }
        },
        {
          rootMargin: "-35% 0px -55% 0px",
          threshold: [0, 0.25, 0.5, 0.75, 1],
        },
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, [sectionIds]);

  return activeId;
}
