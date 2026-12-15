export interface SkillItem {
  id: string;
  name: string;
  icon: string;
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export interface ProjectLink {
  id: string;
  label: string;
  category: "github" | "website" | "other";
  href: string;
}

export type ProjectDomain = "Mobile" | "Web" | "Data & ML";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  domain: ProjectDomain;
  duration: string;
  description: string;
  role: string;
  image: string;
  techStack: string[];
  links: ProjectLink[];
  highlights?: string[];
}

export interface TimelineEntry {
  year: string;
  organization: string;
  period: string;
  title: string;
  description: string;
  highlight?: string;
  badgeText: string;
}

export interface CapabilityItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
}

export interface FutureStackItem {
  name: string;
  category: string;
  description: string;
  status: "Building with" | "Exploring next";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const base = import.meta.env.BASE_URL;
export const asset = (path: string) =>
  `${base}${path.startsWith("/") ? path.slice(1) : path}`;

export const profile = {
  name: "Shamitha Nimantha",
  shortName: "SN",
  roles: [
    "Software Engineer",
    "Product UI Engineer",
    "AI-ready Full-Stack Builder",
  ],
  availability: "Open to product collaborations",
  location: "Sri Lanka",
  email: "shamithanimantha@gmail.com",
  github: "https://github.com/ShamithaN",
  bio: "I am a Software Engineer from Sri Lanka focused on building clear, useful digital products. I move between product interface design, cross-platform mobile development, data-rich dashboards, and the architecture that keeps them fast, accessible, and ready to grow.",
};

export const capabilities: CapabilityItem[] = [
  {
    id: "product-interfaces",
    eyebrow: "01 / Product interfaces",
    title: "Interfaces that make complex work feel simple.",
    description:
      "Responsive product surfaces, design systems, and interaction details that give teams a clear, confident way to work.",
    tags: ["React", "TypeScript", "Design systems"],
  },
  {
    id: "mobile-products",
    eyebrow: "02 / Mobile products",
    title: "One thoughtful experience across every screen.",
    description:
      "Cross-platform mobile flows with reliable state, offline-friendly thinking, and polished states from first tap to release.",
    tags: ["React Native", "Expo", "Flutter"],
  },
  {
    id: "data-ai",
    eyebrow: "03 / Data & AI",
    title: "Useful intelligence, not noisy dashboards.",
    description:
      "Explorable analytics and AI-ready experiences that turn models, metrics, and messy data into decisions people can trust.",
    tags: ["Python", "ML workflows", "Data visualization"],
  },
  {
    id: "interactive-web",
    eyebrow: "04 / Interactive web",
    title: "Motion and 3D with a reason to exist.",
    description:
      "Fast, memorable web experiences using purposeful animation, progressive enhancement, and lightweight interactive storytelling.",
    tags: ["Three.js", "Vite", "Web standards"],
  },
];

export const futureStack: FutureStackItem[] = [
  {
    name: "Next.js",
    category: "Web foundation",
    description: "App Router, server components, and production-ready delivery.",
    status: "Exploring next",
  },
  {
    name: "AI product patterns",
    category: "Intelligent UX",
    description: "Human-in-the-loop interfaces, streaming states, and responsible AI flows.",
    status: "Exploring next",
  },
  {
    name: "Supabase",
    category: "Data platform",
    description: "Secure auth, realtime data, and fast prototypes that can become products.",
    status: "Exploring next",
  },
  {
    name: "Playwright",
    category: "Quality systems",
    description: "Browser-level confidence for the journeys that matter most.",
    status: "Building with",
  },
  {
    name: "Docker",
    category: "Delivery",
    description: "Repeatable environments and clean handoffs from local build to deployment.",
    status: "Exploring next",
  },
  {
    name: "Accessibility",
    category: "Product quality",
    description: "Keyboard-first, readable, inclusive experiences by default.",
    status: "Building with",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Align",
    description:
      "Clarify the audience, the outcome, and the constraints before choosing the stack.",
  },
  {
    number: "02",
    title: "Shape",
    description:
      "Turn rough ideas into a clear flow, a useful interface, and a system the team can extend.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Ship in focused increments with accessible UI, reliable states, and decisions that stay visible.",
  },
  {
    number: "04",
    title: "Evolve",
    description:
      "Measure what matters, learn from real use, and keep improving the product after launch.",
  },
];

export const socialLinks = [
  {
    id: "github",
    name: "GitHub",
    icon: asset("icons/github.svg"),
    href: "https://github.com/ShamithaN",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: asset("icons/linkedin2.svg"),
    href: "https://www.linkedin.com/",
  },
  {
    id: "medium",
    name: "Medium",
    icon: asset("icons/medium.svg"),
    href: "https://medium.com/",
  },
  {
    id: "fiverr",
    name: "Fiverr",
    icon: asset("icons/fiverr.svg"),
    href: "https://www.fiverr.com/",
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    icon: asset("icons/hackerrank.svg"),
    href: "https://www.hackerrank.com/",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "frontend",
    items: [
      { id: "react", name: "React.js", icon: asset("tech/react.svg") },
      { id: "next", name: "Next.js", icon: asset("tech/nextjs.svg") },
      { id: "vite", name: "Vite", icon: asset("tech/vite.svg") },
      { id: "ts", name: "TypeScript", icon: asset("tech/typescript.svg") },
      { id: "js", name: "JavaScript", icon: asset("tech/javascript.svg") },
      { id: "html", name: "HTML", icon: asset("tech/html.svg") },
      { id: "css", name: "CSS", icon: asset("tech/css.svg") },
      { id: "tailwind", name: "Tailwind CSS", icon: asset("tech/tailwind.svg") },
      { id: "zustand", name: "Zustand", icon: asset("tech/zustand.svg") },
      { id: "shadcn", name: "shadcn/ui", icon: asset("tech/shadcn.svg") },
    ],
  },
  {
    category: "mobile",
    items: [
      { id: "rn", name: "React Native", icon: asset("tech/react.svg") },
      { id: "expo", name: "Expo Router", icon: asset("tech/expo.svg") },
      { id: "redux", name: "Redux Toolkit", icon: asset("tech/redux.svg") },
      { id: "flutter", name: "Flutter", icon: asset("tech/flutter.svg") },
      { id: "dart", name: "Dart", icon: asset("tech/dart.svg") },
      { id: "pwa", name: "PWA", icon: asset("tech/pwa.svg") },
      { id: "push", name: "Push Notifications", icon: asset("tech/pushnotifications.svg") },
    ],
  },
  {
    category: "backend & data",
    items: [
      { id: "node", name: "Node.js", icon: asset("tech/nodejs.svg") },
      { id: "express", name: "Express.js", icon: asset("tech/express.svg") },
      { id: "rest", name: "REST APIs", icon: asset("tech/rest-api.svg") },
      { id: "graphql", name: "GraphQL", icon: asset("tech/graphql.svg") },
      { id: "postgres", name: "PostgreSQL", icon: asset("tech/postgresql.svg") },
      { id: "mongodb", name: "MongoDB", icon: asset("tech/mongodb.svg") },
      { id: "supabase", name: "Supabase", icon: asset("tech/supabase.svg") },
      { id: "firebase", name: "Firebase", icon: asset("tech/firebase.svg") },
      { id: "prisma", name: "Prisma", icon: asset("tech/prisma.svg") },
      { id: "python", name: "Python", icon: asset("tech/python.svg") },
      { id: "ensemble", name: "Ensemble Models", icon: asset("tech/dashboard.svg") },
      { id: "openai", name: "AI & LLM APIs", icon: asset("tech/ai.svg") },
    ],
  },
  {
    category: "tools",
    items: [
      { id: "git", name: "Git", icon: asset("tech/git.svg") },
      { id: "github", name: "GitHub", icon: asset("tech/github.svg") },
      { id: "three", name: "Three.js", icon: asset("tech/threejs.svg") },
      { id: "vanta", name: "Vanta.js", icon: asset("tech/vanta.svg") },
      { id: "figma", name: "Figma", icon: asset("tech/figma.svg") },
      { id: "docker", name: "Docker", icon: asset("tech/docker.svg") },
      { id: "actions", name: "GitHub Actions", icon: asset("tech/githubactions.svg") },
      { id: "playwright", name: "Playwright", icon: asset("tech/playwright.svg") },
      { id: "postman", name: "Postman", icon: asset("tech/postman.svg") },
      { id: "vercel", name: "Vercel", icon: asset("tech/vercel.svg") },
      { id: "vscode", name: "VS Code", icon: asset("tech/vscode.svg") },
      { id: "accessibility", name: "Web Accessibility", icon: asset("tech/accessibility.svg") },
    ],
  },
];

export const experienceEntries: TimelineEntry[] = [
  {
    year: "2025",
    organization: "Personal & Product Engineering",
    period: "2025 — 2026",
    title: "Software Engineer",
    description:
      "Designing and building responsive web applications, cross-platform mobile apps, and predictive analytics dashboards using React, React Native, Expo, TypeScript, Flutter, and ensemble machine learning models.",
    badgeText: "SE",
  },
  {
    year: "NOW",
    organization: "Continuous Craft & Exploration",
    period: "Ongoing",
    title: "Web, Mobile & Interactive UI",
    description:
      "Refining frontend architecture, interactive 3D web scenes with Three.js, accessible design systems, and clean user experiences that make complex workflows feel effortless.",
    badgeText: "NOW",
  },
];

export const educationEntries: TimelineEntry[] = [
  {
    year: "2025",
    organization: "Software Engineering & MIS Coursework",
    period: "2025 — Present",
    title: "Full-Stack Web, Mobile & Data Systems",
    description:
      "Applied coursework and hands-on engineering across Management Information Systems (MIS), mobile application development (MeowLens & Shiftsmart), and ensemble machine learning valuation dashboards.",
    highlight: "Focus: Web, Mobile & Data Engineering",
    badgeText: "MIS",
  },
];

export const projects: ProjectItem[] = [
  {
    id: "movie-share",
    title: "MeowLens — Movie Share App",
    subtitle: "Cross-Platform Mobile · Social",
    domain: "Mobile",
    duration: "Nov 2025",
    description:
      "MeowLens is a cross-platform social media mobile app for discovering, sharing, and saving movies. Built with Expo Router, Redux Toolkit, AsyncStorage, Yup validation, and The Movie Database (TMDB) API, it features user authentication, real-time search, pull-to-refresh feeds, rich movie detail views, and saved favorites.",
    role: "Mobile & Frontend Developer",
    image: asset("projects/movie-share.jpg"),
    techStack: [
      "React Native",
      "Expo Router",
      "Redux Toolkit",
      "TypeScript",
      "TMDB API",
      "AsyncStorage",
    ],
    highlights: [
      "Cross-platform social experience",
      "Fast search and saved discovery",
      "Reusable state and validation flows",
    ],
    links: [
      {
        id: "movie-share-gh",
        label: "View Source Code",
        category: "github",
        href: "https://github.com/ShamithaN/Movie_Share_Social_Media_App_Entertaintment_category",
      },
    ],
  },
  {
    id: "vehicle-dashboard",
    title: "Sri Lankan Vehicle Price Dashboard",
    subtitle: "Machine Learning · Analytics Dashboard",
    domain: "Data & ML",
    duration: "Nov 2026",
    description:
      "An ensemble-powered interactive dashboard exploring vehicle market pricing and valuation insights in Sri Lanka. Designed to compare predictive models, surface pricing trends across brands and years, and make data-driven vehicle estimates intuitive to explore.",
    role: "Full-Stack & Data Developer",
    image: asset("projects/vehicle-dashboard.jpg"),
    techStack: ["Ensemble Models", "Data Visualization", "Python", "Dashboard UI"],
    links: [
      {
        id: "vehicle-gh",
        label: "View Source Code",
        category: "github",
        href: "https://github.com/ShamithaN/Sri-Lankan-Vehicle-Price-Ensemble-Dashboard-",
      },
    ],
  },
  {
    id: "shiftsmart",
    title: "Shiftsmart Mobile (UAT)",
    subtitle: "Mobile Application · Workforce",
    domain: "Mobile",
    duration: "Jan 2026",
    description:
      "A mobile workforce and shift management application built with Flutter for streamlined shift scheduling, status tracking, and user acceptance testing across mobile devices.",
    role: "Mobile Developer",
    image: asset("projects/shiftsmart.jpg"),
    techStack: ["Flutter", "Dart", "Mobile UI", "UAT"],
    links: [
      {
        id: "shiftsmart-gh",
        label: "View Source Code",
        category: "github",
        href: "https://github.com/ShamithaN/Shiftsmart-mobile-UAT",
      },
    ],
  },
  {
    id: "mis-assignment",
    title: "MIS Web Platform",
    subtitle: "Web · Management Information Systems",
    domain: "Web",
    duration: "Oct 2025",
    description:
      "A Management Information Systems web project crafted with JavaScript, TypeScript, and CSS, structuring operational records, reporting tables, and clean responsive navigation.",
    role: "Frontend Developer",
    image: asset("projects/mis-assignment.jpg"),
    techStack: ["JavaScript", "TypeScript", "CSS", "Responsive UI"],
    links: [
      {
        id: "mis-gh",
        label: "View Source Code",
        category: "github",
        href: "https://github.com/ShamithaN/MIS_Assignment",
      },
    ],
  },
];
