"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { FloatingBlobs } from "@/components/ui/floating-blobs";
import { skills } from "@/lib/data";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Skills — Bento grid                                                       */
/* -------------------------------------------------------------------------- */

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Skills() {
  return (
    <section id="skills" className="section relative">
      <FloatingBlobs subtle />

      <div className="container relative">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills"
          description="A modern stack that I lean on every day to ship polished, performant products end-to-end."
        />

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-5"
        >
          {skills.map(({ name, icon: Icon, gradient, iconColor }) => (
            <motion.li
              key={name}
              variants={item}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-soft transition-colors duration-300 hover:border-primary/30">
                {/* Soft pastel gradient surface */}
                <div
                  aria-hidden
                  className={cn(
                    "absolute inset-0 -z-10 bg-gradient-to-br opacity-90 transition-opacity duration-500 group-hover:opacity-100",
                    gradient,
                  )}
                />

                {/* Glow ring on hover */}
                <div
                  aria-hidden
                  className="absolute -inset-px -z-10 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at center, hsl(var(--brand-2) / 0.2), transparent 60%)",
                  }}
                />

                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "grid h-11 w-11 place-items-center rounded-2xl bg-background/70 backdrop-blur transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3",
                      iconColor,
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="font-display text-sm font-semibold leading-tight">
                    {name}
                  </p>
                </div>

                {/* Subtle shimmer line on hover */}
                <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
                  <div className="h-full w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-primary/60 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[300%]" />
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
