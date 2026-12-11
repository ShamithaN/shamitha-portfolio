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

const base = import.meta.env.BASE_URL;
export const asset = (path: string) =>
  `${base}${path.startsWith("/") ? path.slice(1) : path}`;

export const profile = {
  name: "Shamitha Nimantha",
  shortName: "SN",
  roles: ["Software Engineer", "Mobile & Web Developer", "Problem Solver"],
  availability: "Available for hire",
  location: "Sri Lanka",
  github: "https://github.com/ShamithaN",
  bio: "I am a Software Engineer from Sri Lanka passionate about building clean, thoughtful web and mobile applications. I enjoy working with TypeScript, React, React Native, Expo, Redux Toolkit, and data-driven dashboards—moving smoothly between UI craft and solid architecture while always eager to take on new challenges.",
};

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
      { id: "ts", name: "TypeScript", icon: asset("tech/typescript.svg") },
      { id: "js", name: "JavaScript", icon: asset("tech/javascript.svg") },
      { id: "html", name: "HTML", icon: asset("tech/html.svg") },
      { id: "css", name: "CSS", icon: asset("tech/css.svg") },
      { id: "tailwind", name: "Tailwind CSS", icon: asset("tech/tailwind.svg") },
    ],
  },
  {
    category: "mobile",
    items: [
      { id: "rn", name: "React Native", icon: asset("tech/react.svg") },
      { id: "expo", name: "Expo Router", icon: asset("tech/expo.svg") },
      { id: "redux", name: "Redux Toolkit", icon: asset("tech/redux.svg") },
      { id: "flutter", name: "Flutter", icon: asset("tech/flutter.svg") },
    ],
  },
  {
    category: "backend & data",
    items: [
      { id: "node", name: "Node.js", icon: asset("tech/nodejs.svg") },
      { id: "python", name: "Python", icon: asset("tech/python.svg") },
      { id: "ensemble", name: "Ensemble Models", icon: asset("tech/dashboard.svg") },
    ],
  },
  {
    category: "tools",
    items: [
      { id: "git", name: "Git", icon: asset("tech/git.svg") },
      { id: "github", name: "GitHub", icon: asset("tech/github.svg") },
      { id: "vite", name: "Vite", icon: asset("tech/vite.svg") },
      { id: "three", name: "Three.js", icon: asset("tech/threejs.svg") },
      { id: "figma", name: "Figma", icon: asset("tech/figma.svg") },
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
