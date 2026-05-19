/**
 * Subtle loading state with a Gemini-gradient bar.
 * Shown automatically by Next.js while route segments are streaming.
 */
export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-background/80 backdrop-blur">
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 animate-ping rounded-2xl bg-gemini-gradient opacity-40 blur-xl" />
          <div className="relative grid h-full w-full place-items-center rounded-2xl bg-gemini-gradient text-white shadow-glow">
            <span className="font-display text-xl font-bold">JB</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">Loading portfolio…</p>
      </div>
    </div>
  );
}
