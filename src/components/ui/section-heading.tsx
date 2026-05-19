"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

/**
 * Consistent section heading used across all marketing sections.
 * Animates on viewport entry using Framer Motion.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "center",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex flex-col gap-4",
        isCenter ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span className="section-eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-gemini-gradient" />
          {eyebrow}
        </span>
      ) : null}

      <h2 className="font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg",
            isCenter ? "mx-auto" : "",
          )}
        >
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
