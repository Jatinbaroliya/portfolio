"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/data";

/* -------------------------------------------------------------------------- */
/*  Hero — clean, plain, premium (Gemini / Linear inspired)                    */
/* -------------------------------------------------------------------------- */

const ease = [0.22, 1, 0.36, 1] as const;

const codeSnippet = `const developer = {
  name: "Jatin Baroliya",
  skills: ["ML", "React", "Node.js"],
  passion: "Building products",
};`;

const highlights = [
  { value: "700+", label: "DSA solved" },
  { value: "ISRO", label: "AI/ML intern" },
  { value: "5+", label: "Projects shipped" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-28 md:pb-20 md:pt-36 lg:pt-40"
    >
      {/* Very subtle background — no heavy blobs */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 pattern-grid opacity-[0.35] dark:opacity-[0.2]" />
        <div className="absolute left-1/2 top-0 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-brand-1/10 blur-[100px] dark:bg-brand-1/15" />
        <motion.div
          animate={{ opacity: [0.4, 0.65, 0.4] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-32 top-24 h-72 w-72 rounded-full bg-brand-3/10 blur-[90px]"
        />
      </motion.div>

      <div className="container relative">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* ------------------------------------------------------------- */}
          {/*  Copy                                                         */}
          {/* ------------------------------------------------------------- */}
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="text-sm font-medium tracking-wide text-primary"
            >
              {siteConfig.role}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease }}
              className="mt-4 font-display text-[2.75rem] font-semibold leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">{siteConfig.name}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease }}
              className="mt-5 text-lg leading-relaxed text-muted-foreground md:text-xl"
            >
              {siteConfig.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease }}
              className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"
            >
              <MapPin className="h-4 w-4 shrink-0 text-primary/80" />
              {siteConfig.location}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button asChild variant="gradient" size="lg">
                <Link href="#projects">
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="#contact">
                  <Mail className="h-4 w-4" />
                  Contact Me
                </Link>
              </Button>
            </motion.div>

            {/* Minimal highlight strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/60 pt-8"
            >
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.38 + i * 0.06, duration: 0.45, ease }}
                  className="flex items-baseline gap-2"
                >
                  <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
                    {item.value}
                  </span>
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ------------------------------------------------------------- */}
          {/*  Visual — clean code panel                                    */}
          {/* ------------------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="relative mx-auto w-full max-w-md lg:max-w-lg"
          >
            <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/80 shadow-soft backdrop-blur-sm">
              {/* Window chrome */}
              <div className="flex items-center gap-3 border-b border-border/60 px-4 py-3">
                <div className="flex gap-1.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/90" />
                </div>
                <span className="text-xs text-muted-foreground">developer.ts</span>
              </div>

              <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-muted-foreground sm:text-sm">
                <code>
                  {codeSnippet.split("\n").map((line, i) => (
                    <span key={i} className="block">
                      <span className="mr-4 inline-block w-4 select-none text-right text-muted-foreground/40">
                        {i + 1}
                      </span>
                      <span
                        className={
                          line.includes("const")
                            ? "text-brand-2"
                            : line.includes('"')
                              ? "text-foreground/90"
                              : ""
                        }
                      >
                        {line}
                      </span>
                    </span>
                  ))}
                </code>
              </pre>
            </div>

            {/* Soft accent card behind */}
            <motion.div
              aria-hidden
              className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-3xl bg-gradient-to-br from-brand-1/15 via-brand-2/10 to-brand-3/15"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
