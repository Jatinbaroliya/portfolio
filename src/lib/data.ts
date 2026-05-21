/**
 * Centralized portfolio content. Everything copy-related lives here so that
 * sections stay declarative and easy to update.
 */

import type { LucideIcon } from "lucide-react";
import {
  Atom,
  Binary,
  BookOpenCheck,
  Boxes,
  Braces,
  Brain,
  Cpu,
  Database,
  FileCode2,
  Github,
  GitBranch,
  Globe,
  Hexagon,
  Layers,
  Leaf,
  Paintbrush,
  Server,
  Sigma,
  Terminal,
  Compass,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Site / Meta                                                               */
/* -------------------------------------------------------------------------- */

export const siteConfig = {
  name: "Jatin Baroliya",
  shortName: "JB",
  role: "Full Stack Developer • ML Enthusiast",
  description:
    "Building modern web experiences and AI-powered solutions with clean design and scalable technologies.",
  email: "jatinbaroliya@gmail.com",
  location: "Pali, Rajasthan, India",
  socials: {
    github: "https://github.com/Jatinbaroliya",
    linkedin: "https://www.linkedin.com/in/jatinbaroliya/",
    instagram:
      "https://www.instagram.com/_jatinbaroliya?igsh=eDNxcXhuOGYyYzZj",
    email: "mailto:jatinbaroliya@gmail.com",
  },
  resumeUrl:
    "https://drive.google.com/file/d/1DfHQiS4lZSSLH64J_buXQo_zuH2baY9f/view?usp=sharing",
};

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                */
/* -------------------------------------------------------------------------- */

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

/* -------------------------------------------------------------------------- */
/*  Skills (Bento grid)                                                       */
/* -------------------------------------------------------------------------- */

export interface Skill {
  name: string;
  icon: LucideIcon;
  /** Tailwind gradient utility classes for soft pastel background */
  gradient: string;
  /** Foreground color for the icon */
  iconColor: string;
}

export const skills: Skill[] = [
  {
    name: "HTML",
    icon: FileCode2,
    gradient: "from-orange-400/15 via-orange-300/10 to-amber-200/15",
    iconColor: "text-orange-500",
  },
  {
    name: "CSS",
    icon: Paintbrush,
    gradient: "from-sky-400/15 via-blue-300/10 to-indigo-200/15",
    iconColor: "text-sky-500",
  },
  {
    name: "JavaScript",
    icon: Braces,
    gradient: "from-yellow-400/15 via-amber-300/10 to-orange-200/15",
    iconColor: "text-amber-500",
  },
  {
    name: "React.js",
    icon: Atom,
    gradient: "from-cyan-400/15 via-sky-300/10 to-blue-200/15",
    iconColor: "text-cyan-500",
  },
  {
    name: "Node.js",
    icon: Leaf,
    gradient: "from-green-400/15 via-emerald-300/10 to-lime-200/15",
    iconColor: "text-emerald-500",
  },
  {
    name: "MongoDB",
    icon: Database,
    gradient: "from-green-500/15 via-teal-300/10 to-emerald-200/15",
    iconColor: "text-green-600",
  },
  {
    name: "Next.js",
    icon: Hexagon,
    gradient: "from-zinc-500/15 via-slate-400/10 to-neutral-300/15",
    iconColor: "text-foreground",
  },
  {
    name: "Express",
    icon: Server,
    gradient: "from-slate-400/15 via-gray-300/10 to-zinc-200/15",
    iconColor: "text-slate-500",
  },
  {
    name: "Python",
    icon: Binary,
    gradient: "from-blue-400/15 via-yellow-300/10 to-amber-200/15",
    iconColor: "text-blue-500",
  },
  {
    name: "Machine Learning",
    icon: Brain,
    gradient: "from-indigo-400/15 via-violet-300/10 to-sky-200/15",
    iconColor: "text-indigo-500",
  },
  {
    name: "SQL",
    icon: Layers,
    gradient: "from-indigo-400/15 via-blue-300/10 to-sky-200/15",
    iconColor: "text-indigo-500",
  },
  {
    name: "C++",
    icon: Cpu,
    gradient: "from-blue-500/15 via-indigo-300/10 to-violet-200/15",
    iconColor: "text-blue-600",
  },
  {
    name: "C",
    icon: Sigma,
    gradient: "from-gray-400/15 via-slate-300/10 to-zinc-200/15",
    iconColor: "text-gray-600 dark:text-gray-300",
  },
  {
    name: "Git",
    icon: GitBranch,
    gradient: "from-orange-500/15 via-red-300/10 to-rose-200/15",
    iconColor: "text-orange-500",
  },
  {
    name: "GitHub",
    icon: Github,
    gradient: "from-neutral-500/15 via-zinc-400/10 to-slate-200/15",
    iconColor: "text-foreground",
  },
];

/* -------------------------------------------------------------------------- */
/*  Education                                                                 */
/* -------------------------------------------------------------------------- */

export interface Education {
  institution: string;
  degree: string;
  score: string;
  period?: string;
  icon: LucideIcon;
  /** Institution logo path under /public */
  logo?: string;
  logoAlt?: string;
}

export const education: Education[] = [
  {
    institution: "IIIT Kota",
    degree: "B.Tech",
    score: "CGPA: 7.4",
    period: "2022 — Present",
    icon: BookOpenCheck,
    logo: "/iiit-kota-logo.png",
    logoAlt: "Indian Institute of Information Technology Kota logo",
  },
  {
    institution: "Rajasthan Board",
    degree: "12th Grade",
    score: "95.80%",
    period: "2021 — 2022",
    icon: Boxes,
    logo: "/rbse.png",
    logoAlt: "Board of Secondary Education Rajasthan logo",
  },
  {
    institution: "Rajasthan Board",
    degree: "10th Grade",
    score: "88%",
    period: "2019 — 2020",
    icon: Globe,
    logo: "/rbse.png",
    logoAlt: "Board of Secondary Education Rajasthan logo",
  },
];

/* -------------------------------------------------------------------------- */
/*  Experience                                                                */
/* -------------------------------------------------------------------------- */

export interface Experience {
  company: string;
  role: string;
  location?: string;
  duration: string;
  description: string[];
  certificateUrl?: string;
  /** Organization logo path under /public */
  logo?: string;
  logoAlt?: string;
  /** Use dark background for logos designed on black (e.g. Neon Cinematics) */
  logoDark?: boolean;
}

export const experiences: Experience[] = [
  {
    company: "Xelron",
    role: "SDE Intern",
    location: "Bangalore · Remote",
    duration: "Feb 2026 — Present",
    description: [
      "Developed benchmark tasks for testing frontier AI models in a terminal-based environment.",
      "Created task instructions, verifiers, Docker environments, and oracle solutions.",
      "Performed local testing and submitted contributions through GitHub pull requests.",
    ],
    logo: "/xelron.avif",
    logoAlt: "Xelron logo",
  },
  {
    company: "ISRO",
    role: "AI/ML Intern",
    location: "Ahmedabad",
    duration: "May – July 2025",
    description: [
      "Completed internship from May – July 2025. Worked on Anomaly Detection in Network Logs, where I designed and implemented deep learning models to identify unusual traffic patterns.",
      "Developed a complete end-to-end framework combining Python, TensorFlow, and Web technologies to make the solution practical and user-friendly for real-world scenarios.",
    ],
    certificateUrl:
      "https://drive.google.com/file/d/1dfaYf72-oAcqE93KQc3N2GzkKAElDWKH/view?usp=drive_link",
    logo: "/isro_logo.jpg",
    logoAlt: "Indian Space Research Organisation (ISRO) logo",
  },
  {
    company: "Neon Club, IIIT Kota",
    role: "Video Editing Lead",
    duration: "2023 – 2024",
    description: [
      "Led video editing initiatives for Neon Club, IIIT Kota, creating engaging and high-quality content for events, workshops, and social media outreach.",
      "Conducted a video editing workshop with 76 participants, showcasing leadership, communication, and technical presentation skills.",
    ],
    logo: "/neon.jpg",
    logoAlt: "Neon Cinematics — Neon Club logo",
    logoDark: true,
  },
];

/* -------------------------------------------------------------------------- */
/*  Projects                                                                  */
/* -------------------------------------------------------------------------- */

export interface Project {
  title: string;
  description: string;
  longDescription?: string;
  tech: string[];
  image: string;
  imageAlt?: string;
  /** Preview frame aspect (default 16/9) */
  imageAspect?: string;
  /** Extra classes for the screenshot (fit/position) */
  imageClassName?: string;
  github?: string;
  demo?: string;
  /** Tailwind gradient — subtle fallback / hover accent */
  gradient: string;
  icon: LucideIcon;
}

/** Primary startup / business project — rendered as full-width featured card */
export interface FeaturedProject {
  title: string;
  tagline: string;
  description: string;
  features: string[];
  tech: string[];
  image: string;
  imageAlt?: string;
  liveUrl: string;
  github?: string;
  exploreUrl?: string;
  gradient: string;
  icon: LucideIcon;
}

export const featuredProject: FeaturedProject = {
  title: "Jawai Booking",
  tagline: "Luxury Wildlife Stay & Safari Booking Platform",
  description:
    "Developed a modern wildlife tourism and stay booking platform for Jawai, Rajasthan, allowing users to explore luxury stays, jungle safaris, and travel experiences with a smooth and user-friendly booking experience. The platform focuses on premium UI/UX, responsive design, and seamless customer interaction for tourism businesses.",
  features: [
    "Safari booking system",
    "Luxury stay listings",
    "Responsive modern UI",
    "Mobile-friendly design",
    "Automated email inquiry handling",
    "Smooth animations",
    "SEO optimized pages",
    "Interactive image galleries",
  ],
  tech: ["Next.js", "React.js", "Tailwind CSS", "Node.js", "MongoDB"],
  image: "/jawaibooking.png",
  imageAlt: "Jawai Booking — wildlife stay and safari booking platform",
  liveUrl: "https://jawaibooking.in",
  github: "https://github.com/jatinbaroliya",
  exploreUrl: "https://jawaibooking.in",
  gradient: "from-amber-500/30 via-orange-400/20 to-teal-600/25",
  icon: Compass,
};

export const projects: Project[] = [
  {
    title: "Trust Pay Hub",
    description:
      "Developed a secure online payment platform with Next.js, Node.js, and MongoDB, integrating Razorpay for seamless transactions.",
    longDescription:
      "A full-stack payment platform engineered for reliability and trust. Features secure auth, transactional dashboards, and Razorpay integration with webhook-driven status reconciliation.",
    tech: ["Next.js", "Tailwind CSS", "Node.js", "MongoDB"],
    image: "/trustpayhub.png",
    imageAlt: "Trust Pay Hub — crowdfunding platform homepage",
    imageAspect: "aspect-[2/1]",
    imageClassName: "object-contain object-center",
    github: "https://github.com/Jatinbaroliya/trustpayhub",
    demo: "https://trustpayhub.vercel.app/",
    gradient: "from-blue-500/25 via-indigo-500/20 to-violet-500/25",
    icon: Server,
  },
  {
    title: "Password Manager",
    description:
      "Developed a password management app with React, Node.js, and MongoDB, featuring efficient CRUD operations and seamless backend integration.",
    longDescription:
      "A simple yet robust password vault with encrypted storage, full CRUD, and a clean React UI backed by a MongoDB persistence layer.",
    tech: ["React", "MongoDB"],
    image: "/passmanager.png",
    imageAlt: "PassOP password manager application",
    github: "https://github.com/Jatinbaroliya/Passmanager_Mongodb",
    demo: "https://passwordmanagermd.vercel.app/",
    gradient: "from-emerald-500/25 via-teal-500/20 to-cyan-500/25",
    icon: Database,
  },
  {
    title: "Netflix Clone",
    description:
      "Developed a Netflix clone pre-login page using HTML and CSS with responsive UI.",
    longDescription:
      "Pixel-faithful recreation of the Netflix landing experience with responsive breakpoints and accessible markup, built using semantic HTML and pure CSS.",
    tech: ["HTML", "CSS"],
    image: "/netflix.png",
    imageAlt: "Netflix clone landing page",
    github: "https://github.com/jatinbaroliya",
    demo: "#",
    gradient: "from-rose-500/25 via-red-500/20 to-orange-500/25",
    icon: FileCode2,
  },
  {
    title: "Twitter Clone",
    description:
      "Developed a Twitter clone using HTML and Tailwind CSS with responsive design and intuitive UI.",
    longDescription:
      "A faithful clone of Twitter's feed UI emphasizing responsive layouts and component composition with Tailwind CSS utility classes.",
    tech: ["HTML", "Tailwind CSS"],
    image: "/twitter.png",
    imageAlt: "Twitter clone UI in dark mode",
    github: "https://github.com/Jatinbaroliya/Twitter-Clone",
    demo: "#",
    gradient: "from-sky-500/25 via-cyan-500/20 to-blue-500/25",
    icon: Terminal,
  },
];

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

export const aboutParagraphs = [
  "I'm Jatin Baroliya from Pali, Rajasthan, pursuing B.Tech at IIIT Kota. I enjoy problem-solving and building practical software projects.",
  "I recently interned at ISRO, where I developed a deep learning–based anomaly detection system for network traffic using Python and TensorFlow.",
  "I've also built projects like TrustPayHub and a Password Manager.",
  "Skilled in C++, Python, JavaScript, and frameworks like React, Next.js, Node.js, and MongoDB, I actively practice coding with 700+ problems solved on LeetCode and GeeksforGeeks.",
  "Beyond academics, I lead video editing for the Neon Club and conducted a workshop with 76 participants, balancing technical work with leadership and creativity.",
];
