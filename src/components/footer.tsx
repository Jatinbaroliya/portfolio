"use client";

import Link from "next/link";
import { Github, Instagram, Linkedin, Mail, ArrowUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/data";

/**
 * Clean Gemini-style footer with brand + minimal social row.
 */
export function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border/60 mt-16">
      <div className="container py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:gap-4">
          {/* Brand */}
          <Link
            href="#home"
            className="group flex items-center gap-3"
            aria-label={`${siteConfig.name} — Home`}
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gemini-gradient text-sm font-bold text-white shadow-glow transition-transform duration-300 group-hover:scale-105">
              {siteConfig.shortName}
            </span>
            <div>
              <p className="font-display text-sm font-semibold tracking-tight">
                {siteConfig.name}
              </p>
              <p className="text-xs text-muted-foreground">{siteConfig.role}</p>
            </div>
          </Link>

          {/* Socials */}
          <div className="flex items-center gap-2">
            <Button asChild variant="secondary" size="icon" aria-label="GitHub">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-[18px] w-[18px]" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="icon" aria-label="LinkedIn">
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-[18px] w-[18px]" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="icon" aria-label="Instagram">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-[18px] w-[18px]" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="icon" aria-label="Email">
              <a href={siteConfig.socials.email}>
                <Mail className="h-[18px] w-[18px]" />
              </a>
            </Button>

            <Button
              variant="secondary"
              size="icon"
              onClick={handleScrollTop}
              aria-label="Back to top"
              className="ml-2"
            >
              <ArrowUp className="h-[18px] w-[18px]" />
            </Button>
          </div>
        </div>

        <div className="mt-10 border-t border-border/60 pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            © 2025 {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
