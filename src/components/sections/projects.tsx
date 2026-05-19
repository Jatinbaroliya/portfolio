"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { FeaturedProjectCard } from "@/components/sections/featured-project-card";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Projects — bento style premium cards                                       */
/* -------------------------------------------------------------------------- */

/**
 * The first card spans 2 cols on lg+, the rest are single-cell.
 * This gives a Gemini-style bento rhythm without becoming overwhelming.
 */
const spanClasses = [
  "lg:col-span-2", // Trust Pay Hub
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-2", // Twitter Clone — wider for visual balance
];

/** Match `sizes` to bento column span so Next.js doesn't serve an image that's too small */
const projectImageSizes = [
  "(max-width: 1024px) 100vw, (max-width: 1280px) 66vw, 1280px",
  "(max-width: 1024px) 100vw, (max-width: 1280px) 33vw, 640px",
  "(max-width: 1024px) 100vw, (max-width: 1280px) 33vw, 640px",
  "(max-width: 1024px) 100vw, (max-width: 1280px) 66vw, 1280px",
];

const PROJECT_IMAGE_QUALITY = 92;

export function Projects() {
  return (
    <section id="projects" className="section relative">
      <div className="container relative">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects"
          description="From my startup platform to full-stack builds and ML explorations — selected work that showcases how I ship."
        />

        <div className="mt-14 space-y-10">
          <FeaturedProjectCard />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                className={spanClasses[index] ?? "lg:col-span-1"}
                imageSizes={
                  projectImageSizes[index] ??
                  "(max-width: 1024px) 100vw, 1280px"
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Single project card                                                       */
/* -------------------------------------------------------------------------- */

interface ProjectCardProps {
  project: (typeof projects)[number];
  index: number;
  className?: string;
  imageSizes: string;
}

function ProjectCard({
  project,
  index,
  className,
  imageSizes,
}: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className={cn("group relative", className)}
    >
      <div className="gradient-border relative flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-shadow duration-500 group-hover:shadow-glow">
        <div
          className={cn(
            "relative overflow-hidden bg-muted",
            project.imageAspect ?? "aspect-[16/9]",
          )}
        >
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${project.title} preview`}
            fill
            quality={PROJECT_IMAGE_QUALITY}
            sizes={imageSizes}
            className={cn(
              "object-cover object-top",
              project.imageClassName,
            )}
          />

          <div className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-background/70 text-foreground opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-semibold tracking-tight">
            {project.title}
          </h3>

          <div className="mt-3 text-sm leading-relaxed text-muted-foreground">
            <p>{project.description}</p>
            <AnimatePresence initial={false}>
              {expanded && project.longDescription ? (
                <motion.p
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  {project.longDescription}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <Badge key={t} variant="tech">
                {t}
              </Badge>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {project.longDescription ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setExpanded((v) => !v)}
              >
                {expanded ? "Read Less" : "Read More"}
              </Button>
            ) : null}
            {project.github ? (
              <Button asChild variant="outline" size="sm">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub`}
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </Button>
            ) : null}
            {project.demo ? (
              <Button asChild variant="primary" size="sm">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo`}
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
