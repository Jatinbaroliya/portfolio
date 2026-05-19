"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Briefcase, ExternalLink, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FloatingBlobs } from "@/components/ui/floating-blobs";
import { experiences } from "@/lib/data";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Experience — premium glowing timeline                                     */
/* -------------------------------------------------------------------------- */

export function Experience() {
  return (
    <section id="experience" className="section relative">
      <FloatingBlobs subtle />

      <div className="container relative">
        <SectionHeading
          eyebrow="Journey"
          title="Experience"
          description="Where I've contributed, led, and built — combining technical depth with creative leadership."
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* Vertical timeline rail */}
          <div
            aria-hidden
            className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <ul className="space-y-10 md:space-y-16">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.li
                  key={`${exp.company}-${exp.role}`}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  {/* Glowing timeline dot */}
                  <div
                    aria-hidden
                    className="absolute left-4 top-3 -translate-x-1/2 md:left-1/2"
                  >
                    <span className="relative flex h-4 w-4 items-center justify-center">
                      <span className="absolute h-full w-full animate-ping rounded-full bg-primary/40" />
                      <span className="relative h-3 w-3 rounded-full bg-gemini-gradient shadow-glow" />
                    </span>
                  </div>

                  <div
                    className={`md:grid md:grid-cols-2 md:gap-12 ${
                      isLeft ? "md:[&>*:nth-child(1)]:order-1" : "md:[&>*:nth-child(1)]:order-2"
                    }`}
                  >
                    {/* Card */}
                    <div className={`pl-12 md:pl-0 ${isLeft ? "md:pr-8 md:text-right" : "md:pl-8"}`}>
                      <article className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow">
                        <div
                          aria-hidden
                          className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gemini-gradient opacity-10 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
                        />

                        <div className={`flex items-center gap-3 ${isLeft ? "md:flex-row-reverse" : ""}`}>
                          {exp.logo ? (
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              transition={{ type: "spring", stiffness: 300, damping: 20 }}
                              className={cn(
                                "relative aspect-square h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-border/70 shadow-soft",
                                exp.logoDark
                                  ? "bg-zinc-950 p-1 dark:bg-zinc-950"
                                  : "bg-white p-1 dark:bg-white",
                              )}
                            >
                              <Image
                                src={exp.logo}
                                alt={exp.logoAlt ?? `${exp.company} logo`}
                                fill
                                sizes="48px"
                                className="object-contain object-center"
                              />
                            </motion.div>
                          ) : (
                            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gemini-soft text-primary">
                              <Briefcase className="h-5 w-5" />
                            </div>
                          )}
                          <span className="rounded-full border border-border bg-background/60 px-3 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur">
                            {exp.duration}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">
                          {exp.role}
                        </h3>
                        <p className="text-sm text-muted-foreground">{exp.company}</p>
                        {exp.location ? (
                          <p
                            className={`mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground ${
                              isLeft ? "md:justify-end" : ""
                            }`}
                          >
                            <MapPin className="h-3 w-3 shrink-0" />
                            <span>{exp.location}</span>
                          </p>
                        ) : null}

                        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                          {exp.description.map((para, i) => (
                            <p key={i} className={isLeft ? "md:text-right" : ""}>
                              {para}
                            </p>
                          ))}
                        </div>

                        {exp.certificateUrl ? (
                          <div className={`mt-5 flex ${isLeft ? "md:justify-end" : ""}`}>
                            <Button asChild variant="secondary" size="sm">
                              <a
                                href={exp.certificateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Award className="h-4 w-4" />
                                View Certificate
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            </Button>
                          </div>
                        ) : null}
                      </article>
                    </div>

                    {/* Spacer column for alternating layout */}
                    <div className="hidden md:block" />
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
