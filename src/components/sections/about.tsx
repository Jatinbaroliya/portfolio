"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, MapPin, Trophy, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutParagraphs, siteConfig } from "@/lib/data";

/* -------------------------------------------------------------------------- */
/*  About — premium two column                                                */
/* -------------------------------------------------------------------------- */

export function About() {
  const [expanded, setExpanded] = useState(false);

  // Show first 2 paragraphs by default, rest behind "Read more"
  const visibleParagraphs = expanded ? aboutParagraphs : aboutParagraphs.slice(0, 2);
  const hiddenParagraphs = aboutParagraphs.slice(2);

  return (
    <section id="about" className="section relative">
      <div className="container relative">
        <SectionHeading
          eyebrow="About"
          title="About Me"
          description="A quick window into who I am, what I love building, and what drives my work."
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* --------------------------------------------------------- */}
          {/*  Left: Avatar visual                                       */}
          {/* --------------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm"
          >
            {/* Floating accent circles */}
            <motion.div
              aria-hidden
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-6 -top-6 z-0 h-24 w-24 rounded-full bg-brand-1 opacity-20 blur-2xl"
            />
            <motion.div
              aria-hidden
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-8 -right-4 z-0 h-32 w-32 rounded-full bg-brand-2 opacity-20 blur-2xl"
            />

            <div className="gradient-border relative z-[1] aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft">
              <Image
                src="/personal_photo.webp"
                alt={`${siteConfig.name} profile photo`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 384px"
                className="relative z-0 object-cover object-center"
              />

              {/* Floating stat chip */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-4 left-4 right-4 z-10 rounded-2xl border border-border/80 bg-background p-3 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gemini-soft text-primary">
                    <User className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="font-display text-sm font-semibold">
                      {siteConfig.name}
                    </p>
                    <p className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                      <MapPin className="h-3 w-3" /> {siteConfig.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Floating skill chips */}
            <motion.div
              aria-hidden
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-12 hidden md:block"
            >
              <div className="glass-strong flex items-center gap-2 rounded-full px-3 py-1.5 shadow-soft">
                <Code2 className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-medium">700+ DSA</span>
              </div>
            </motion.div>
            <motion.div
              aria-hidden
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5,
              }}
              className="absolute -left-4 bottom-24 hidden md:block"
            >
              <div className="glass-strong flex items-center gap-2 rounded-full px-3 py-1.5 shadow-soft">
                <Trophy className="h-3.5 w-3.5 text-accent" />
                <span className="text-xs font-medium">ISRO Intern</span>
              </div>
            </motion.div>
          </motion.div>

          {/* --------------------------------------------------------- */}
          {/*  Right: Bio                                                */}
          {/* --------------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gradient">Full Stack Developer</Badge>
              <Badge variant="gradient">ML Enthusiast</Badge>
              <Badge variant="gradient">Problem Solver</Badge>
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              {visibleParagraphs.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  {para}
                </motion.p>
              ))}

              <AnimatePresence initial={false}>
                {!expanded && hiddenParagraphs.length > 0 ? (
                  <motion.div
                    aria-hidden
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-6 -mt-2 bg-gradient-to-b from-transparent to-background pointer-events-none"
                  />
                ) : null}
              </AnimatePresence>
            </div>

            {hiddenParagraphs.length > 0 ? (
              <div className="mt-6">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setExpanded((v) => !v)}
                >
                  {expanded ? "Read Less" : "Read More"}
                </Button>
              </div>
            ) : null}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
