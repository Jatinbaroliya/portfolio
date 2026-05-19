"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  Check,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FloatingBlobs } from "@/components/ui/floating-blobs";
import { siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Contact — glassmorphism form with floating labels                          */
/* -------------------------------------------------------------------------- */

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Floating-label trick: when the field is non-empty OR focused, label floats.
  const labelClasses =
    "pointer-events-none absolute left-4 origin-left text-sm text-muted-foreground transition-all duration-300 ease-out peer-focus:-translate-y-3.5 peer-focus:scale-90 peer-focus:text-primary peer-[:not(:placeholder-shown)]:-translate-y-3.5 peer-[:not(:placeholder-shown)]:scale-90 peer-[:not(:placeholder-shown)]:text-primary";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "Failed to send message.");
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });

      setTimeout(() => setStatus("idle"), 2400);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  const socialLinks = [
    {
      label: "GitHub",
      href: siteConfig.socials.github,
      icon: Github,
    },
    {
      label: "LinkedIn",
      href: siteConfig.socials.linkedin,
      icon: Linkedin,
    },
    {
      label: "Instagram",
      href: siteConfig.socials.instagram,
      icon: Instagram,
    },
  ];

  return (
    <section id="contact" className="section relative">
      <FloatingBlobs />

      <div className="container relative">
        <SectionHeading
          eyebrow="Get in touch"
          title="Contact Me"
          description="Have a project in mind, a role to discuss, or just want to say hi? I'd love to hear from you."
        />

        <div className="mx-auto mt-14 grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* --------------------------------------------------------- */}
          {/*  Left: Contact info                                        */}
          {/* --------------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            <div className="glass-strong rounded-3xl p-6 shadow-soft">
              <h3 className="font-display text-xl font-semibold tracking-tight">
                Let&apos;s build something great.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                I&apos;m always open to interesting opportunities, collaborations,
                and conversations. Drop a message and I&apos;ll get back to you
                soon.
              </p>

              <div className="mt-6 space-y-2">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-border/60 bg-background/40 p-4 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-soft"
                  >
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-gemini-soft text-primary transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{label}</p>
                        <p className="text-xs text-muted-foreground">
                          {new URL(href).host.replace("www.", "")}
                        </p>
                      </div>
                    </div>
                    <span className="text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* --------------------------------------------------------- */}
          {/*  Right: Form                                              */}
          {/* --------------------------------------------------------- */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong relative overflow-hidden rounded-3xl p-6 shadow-soft md:p-8"
          >
            {/* Decorative gradient */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full bg-gemini-gradient opacity-10 blur-3xl"
            />

            <div className="space-y-5">
              {/* Name */}
              <div className="relative">
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder=" "
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className="peer flex h-14 w-full rounded-2xl border border-border bg-background/60 px-4 pt-4 text-sm backdrop-blur transition-all duration-300 ease-out placeholder:text-transparent focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <label htmlFor="contact-name" className={cn(labelClasses, "top-4")}>
                  Your name
                </label>
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder=" "
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  className="peer flex h-14 w-full rounded-2xl border border-border bg-background/60 px-4 pt-4 text-sm backdrop-blur transition-all duration-300 ease-out placeholder:text-transparent focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <label htmlFor="contact-email" className={cn(labelClasses, "top-4")}>
                  Email address
                </label>
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  id="contact-message"
                  required
                  placeholder=" "
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  className="peer flex min-h-[140px] w-full resize-none rounded-2xl border border-border bg-background/60 px-4 pt-5 text-sm backdrop-blur transition-all duration-300 ease-out placeholder:text-transparent focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <label
                  htmlFor="contact-message"
                  className={cn(labelClasses, "top-5")}
                >
                  Your message
                </label>
              </div>

              {status === "error" && errorMessage ? (
                <p
                  role="alert"
                  className="flex items-start gap-2 rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  {errorMessage}
                </p>
              ) : null}

              {/* Submit */}
              <Button
                type="submit"
                variant="gradient"
                size="lg"
                disabled={status === "submitting"}
                className="w-full"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {status === "idle" || status === "error" ? (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </motion.span>
                  ) : status === "submitting" ? (
                    <motion.span
                      key="submitting"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </motion.span>
                  ) : (
                    <motion.span
                      key="success"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="h-4 w-4" />
                      Message sent!
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
