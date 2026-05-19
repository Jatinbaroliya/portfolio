# Jatin Baroliya — Portfolio

A premium personal portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **shadcn/ui** primitives, and **Lucide Icons**. The UI is inspired by **Google Gemini**, **Apple**, and **Linear** — minimal, modern, glassy, and motion-rich.

## Highlights

- Next.js 15 App Router with React 19
- Light mode by default with smooth animated dark mode (`next-themes`)
- Bento-grid layouts with soft pastel gradients
- Glassmorphism cards and inputs
- Framer Motion animations (fade-up, stagger, floating blobs, hover lifts)
- Cursor-follow glow on desktop
- Scroll progress indicator
- Active section highlight in navbar (scroll spy)
- Fully responsive with mobile menu
- Premium typography pairing — Inter, Space Grotesk, JetBrains Mono
- SEO metadata and accessible UI

## Tech Stack

| Area | Library |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + CSS variables |
| Animation | Framer Motion |
| Icons | Lucide React |
| Theme | next-themes |
| Primitives | shadcn/ui style (Radix Slot, CVA) |

## Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── globals.css        # Theme tokens, utilities, components layer
│   │   ├── layout.tsx         # Root layout, fonts, ThemeProvider, MouseGlow
│   │   ├── loading.tsx        # Loading splash
│   │   └── page.tsx           # Composes all sections
│   ├── components/
│   │   ├── ui/                # Reusable primitives (button, card, badge, …)
│   │   ├── sections/          # Hero, Skills, Education, Experience, Projects, About, Contact
│   │   ├── navbar.tsx
│   │   ├── footer.tsx
│   │   ├── theme-provider.tsx
│   │   ├── theme-toggle.tsx
│   │   ├── scroll-progress.tsx
│   │   └── mouse-glow.tsx
│   ├── hooks/
│   │   └── use-active-section.ts
│   └── lib/
│       ├── data.ts            # All portfolio content
│       └── utils.ts           # cn() helper
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
└── package.json
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

## Build & Deploy

```bash
npm run build
npm run start
```

Deploys cleanly to **Vercel**, **Netlify**, or any Node host. No environment variables are required.

## Customization

All copy (skills, projects, experience, education, about) lives in `src/lib/data.ts`. Update that one file to refresh the entire site.

Color tokens are defined in `src/app/globals.css` (light + dark) and Tailwind extensions are in `tailwind.config.ts`.

---

© 2025 Jatin Baroliya. All rights reserved.
