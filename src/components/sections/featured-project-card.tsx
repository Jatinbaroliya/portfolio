"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Binoculars,
  Check,
  ExternalLink,
  Github,
  Sparkles,
  Trees,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { featuredProject } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Full-width featured project hero card — primary startup highlight.
 * Safari / travel themed gradients with Gemini-style glass & motion.
 */
export function FeaturedProjectCard() {
  const Icon = featuredProject.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      {/* Ambient moving glow behind the card */}
      <motion.div
        aria-hidden
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.04, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-amber-400/25 via-orange-300/15 to-teal-500/25 blur-3xl"
      />

      <div className="gradient-border overflow-hidden rounded-[2rem] shadow-soft transition-shadow duration-500 group-hover:shadow-glow">
        <div className="glass-strong relative overflow-hidden rounded-[1.9rem]">
          {/* Subtle safari gradient wash */}
          <motion.div
            aria-hidden
            animate={{ x: ["-5%", "5%", "-5%"], y: ["-3%", "3%", "-3%"] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className={cn(
              "pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full blur-3xl",
              "bg-gradient-to-br",
              featuredProject.gradient,
            )}
          />
          <motion.div
            aria-hidden
            animate={{ x: ["5%", "-5%", "5%"] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-teal-500/15 blur-3xl"
          />

          <div className="relative grid gap-10 p-6 md:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:p-10">
            {/* --------------------------------------------------------- */}
            {/*  Left: Project info                                         */}
            {/* --------------------------------------------------------- */}
            <div className="flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                <Badge
                  variant="gradient"
                  className="mb-4 gap-1.5 border-amber-200/40 bg-gradient-to-r from-amber-500/15 via-orange-400/10 to-teal-500/15 px-3 py-1 text-amber-900 dark:text-amber-100"
                >
                  <Sparkles className="h-3 w-3" />
                  Featured Project
                </Badge>

                <div className="flex items-start gap-3">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-teal-600/20 text-amber-700 dark:text-amber-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <motion.div>
                    <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                      {featuredProject.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-amber-800/80 dark:text-amber-200/80 md:text-base">
                      {featuredProject.tagline}
                    </p>
                  </motion.div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {featuredProject.description}
                </p>

                {/* Feature highlights */}
                <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {featuredProject.features.map((feature, i) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + i * 0.04, duration: 0.4 }}
                      className="flex items-center gap-2 text-xs text-muted-foreground md:text-sm"
                    >
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-500/15 text-teal-600 dark:text-teal-400">
                        <Check className="h-3 w-3" />
                      </span>
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                {/* Tech stack */}
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {featuredProject.tech.map((t) => (
                    <Badge key={t} variant="tech">
                      {t}
                    </Badge>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-2">
                  <Button asChild variant="gradient" size="default">
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                  {featuredProject.github ? (
                    <Button asChild variant="secondary" size="default">
                      <a
                        href={featuredProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4" />
                        GitHub Repo
                      </a>
                    </Button>
                  ) : null}
                  <Button asChild variant="outline" size="default">
                    <a
                      href={featuredProject.exploreUrl ?? featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Explore Project
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* --------------------------------------------------------- */}
            {/*  Right: Visual mockup preview                               */}
            {/* --------------------------------------------------------- */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02 }}
              className="relative mx-auto w-full max-w-lg lg:max-w-none"
            >
              {/* Floating accent chips */}
              <motion.div
                aria-hidden
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-2 top-8 z-20 hidden sm:block"
              >
                <div className="glass-strong flex items-center gap-2 rounded-full px-3 py-1.5 shadow-soft">
                  <Binoculars className="h-3.5 w-3.5 text-amber-600" />
                  <span className="text-[11px] font-medium">Safari Tours</span>
                </div>
              </motion.div>
              <motion.div
                aria-hidden
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-2 bottom-16 z-20 hidden sm:block"
              >
                <div className="glass-strong flex items-center gap-2 rounded-full px-3 py-1.5 shadow-soft">
                  <Trees className="h-3.5 w-3.5 text-teal-600" />
                  <span className="text-[11px] font-medium">Luxury Stays</span>
                </div>
              </motion.div>

              {/* Browser-style preview */}
              <div className="gradient-border relative overflow-hidden rounded-3xl p-px">
                <div className="overflow-hidden rounded-[1.4rem] bg-background/80 backdrop-blur-xl">
                  {/* Browser chrome */}
                  <div className="flex items-center justify-between border-b border-border/60 bg-secondary/40 px-4 py-2.5">
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    </div>
                    <span className="truncate rounded-full bg-background/60 px-3 py-0.5 text-[10px] text-muted-foreground">
                      jawaibooking.in
                    </span>
                    <div className="h-2.5 w-2.5" />
                  </div>

                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Image
                      src={featuredProject.image}
                      alt={
                        featuredProject.imageAlt ??
                        `${featuredProject.title} homepage preview`
                      }
                      fill
                      priority
                      quality={92}
                      sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 50vw, 1200px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
