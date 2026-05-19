"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { education } from "@/lib/data";

/* -------------------------------------------------------------------------- */
/*  Education — premium cards with institution logos                           */
/* -------------------------------------------------------------------------- */

export function Education() {
  return (
    <section id="education" className="section relative">
      <div className="container relative">
        <SectionHeading
          eyebrow="Academics"
          title="Education"
          description="A timeline of formal milestones that shaped how I learn, build, and think."
        />

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
          {education.map((entry, index) => {
            const Icon = entry.icon;

            return (
              <motion.article
                key={`${entry.institution}-${entry.degree}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative"
              >
                <div className="gradient-border relative h-full overflow-hidden rounded-3xl bg-card p-6 shadow-soft transition-shadow duration-500 group-hover:shadow-glow">
                  {/* Decorative gradient glow */}
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gemini-gradient opacity-10 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
                  />

                  {/* Header — logo + period */}
                  <div className="flex items-center justify-between gap-3">
                    {entry.logo ? (
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-border/70 bg-white p-1.5 shadow-soft dark:bg-white"
                      >
                        <Image
                          src={entry.logo}
                          alt={entry.logoAlt ?? `${entry.institution} logo`}
                          fill
                          sizes="56px"
                          className="object-contain p-0.5"
                        />
                      </motion.div>
                    ) : (
                      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gemini-soft text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                    )}
                    <span className="rounded-full border border-border bg-background/60 px-3 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur">
                      {entry.period ?? "—"}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                    {entry.institution}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {entry.degree}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-border/70 pt-4">
                    <GraduationCap className="h-4 w-4 text-primary" />
                    <p className="font-mono text-sm font-medium">{entry.score}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
