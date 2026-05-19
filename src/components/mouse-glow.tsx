"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Soft cursor-following glow rendered on top of the page (pointer-events-none).
 * Disabled on touch devices to avoid noise on mobile.
 */
export function MouseGlow() {
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-9999);
  const mouseY = useMotionValue(-9999);

  // Soften the cursor follow with a spring for that premium Gemini feel.
  const x = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.5 });
  const y = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Disable on coarse pointers (touch) and reduced motion.
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!isFinePointer || prefersReducedMotion) return;
    setEnabled(true);

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="pointer-events-none fixed left-0 top-0 z-[55] h-[420px] w-[420px] rounded-full bg-gradient-to-br from-brand-1/20 via-brand-2/12 to-transparent blur-3xl mix-blend-screen dark:mix-blend-lighten"
    />
  );
}
