import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ScrollProgress } from "@/components/scroll-progress";
import { MouseGlow } from "@/components/mouse-glow";

/* -------------------------------------------------------------------------- */
/*  Fonts — Inter (UI), Space Grotesk (display), JetBrains Mono (code)        */
/* -------------------------------------------------------------------------- */

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

/* -------------------------------------------------------------------------- */
/*  SEO Metadata                                                              */
/* -------------------------------------------------------------------------- */

export const metadata: Metadata = {
  metadataBase: new URL("https://jatinbaroliya.dev"),
  title: {
    default: "Jatin Baroliya — Full Stack Developer & ML Enthusiast",
    template: "%s — Jatin Baroliya",
  },
  description:
    "Jatin Baroliya — Full Stack Developer and Machine Learning enthusiast based in India. Building modern web experiences and AI-powered solutions with clean design and scalable technologies.",
  keywords: [
    "Jatin Baroliya",
    "Full Stack Developer",
    "Machine Learning",
    "Next.js",
    "React",
    "Portfolio",
    "IIIT Kota",
    "ISRO",
  ],
  authors: [{ name: "Jatin Baroliya" }],
  creator: "Jatin Baroliya",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Jatin Baroliya — Full Stack Developer & ML Enthusiast",
    description:
      "Building modern web experiences and AI-powered solutions with clean design and scalable technologies.",
    siteName: "Jatin Baroliya",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jatin Baroliya — Full Stack Developer & ML Enthusiast",
    description:
      "Building modern web experiences and AI-powered solutions with clean design and scalable technologies.",
    creator: "@jatinbaroliya",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable}`}
    >
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly) inject
          data-* attributes onto <body> before React hydrates. */}
      <body
        suppressHydrationWarning
        className="min-h-screen bg-background font-sans text-foreground antialiased"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {/* Subtle interactive glow that follows the cursor (desktop only) */}
          <MouseGlow />
          {/* Page-top scroll progress indicator */}
          <ScrollProgress />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
