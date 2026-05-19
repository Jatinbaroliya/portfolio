"use client";

import { cn } from "@/lib/utils";

interface FloatingBlobsProps {
  className?: string;
  /** Render a subtler variant for non-hero sections */
  subtle?: boolean;
}

/**
 * Animated gradient "blobs" used as decorative backgrounds.
 * Each blob is a heavily blurred radial gradient that animates via
 * the `animate-blob` keyframe defined in `tailwind.config.ts`.
 */
export function FloatingBlobs({ className, subtle = false }: FloatingBlobsProps) {
  const sizeClass = subtle ? "h-[28rem] w-[28rem]" : "h-[36rem] w-[36rem]";
  const opacityClass = subtle ? "opacity-40 dark:opacity-30" : "opacity-70 dark:opacity-40";

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      <div
        className={cn(
          "absolute -left-32 -top-32 rounded-full bg-brand-1 blur-[120px] animate-blob",
          sizeClass,
          opacityClass,
        )}
      />
      <div
        className={cn(
          "absolute -right-32 top-32 rounded-full bg-brand-2 blur-[120px] animate-blob",
          sizeClass,
          opacityClass,
        )}
        style={{ animationDelay: "2s" }}
      />
      <div
        className={cn(
          "absolute -bottom-32 left-1/2 -translate-x-1/2 rounded-full bg-brand-3 blur-[120px] animate-blob",
          sizeClass,
          opacityClass,
        )}
        style={{ animationDelay: "4s" }}
      />
    </div>
  );
}
