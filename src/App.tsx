import { useCallback, useEffect, useRef, useState } from "react";
import { CurtainTransition } from "./components/CurtainTransition";
import { NavBar, SectionId } from "./components/NavBar";
import { VantaNetworkBackground } from "./components/VantaNetworkBackground";
import { SocialRail } from "./components/SocialRail";
import { asset, profile } from "./data";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { CapabilitiesPage } from "./pages/CapabilitiesPage";
import { HomePage } from "./pages/HomePage";
import { ProjectsPage } from "./pages/ProjectsPage";

function resolveScheme(): "light" | "dark" {
  try {
    const stored = localStorage.getItem("color-scheme");
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // ignore storage errors
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

const SECTION_IDS: SectionId[] = [
  "home",
  "capabilities",
  "about",
  "projects",
  "contact",
];

function App() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [theme, setTheme] = useState<"light" | "dark">(resolveScheme);
  const progressRef = useRef<HTMLDivElement | null>(null);

  const applyThemeDOM = useCallback(
    (next: "light" | "dark", stored: string | null) => {
      const meta = document.querySelector<HTMLMetaElement>(
        'meta[name="color-scheme"]'
      );
      if (meta) {
        meta.content = stored || "light dark";
      }
      const root = document.documentElement;
      root.classList.remove("light", "dark");
      root.classList.add(next);

      const favicon = document.getElementById(
        "favicon"
      ) as HTMLLinkElement | null;
      if (favicon) {
        favicon.href = asset(
          next === "dark" ? "namelogo-dark.svg" : "namelogo-light.svg"
        );
      }
    },
    []
  );

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("color-scheme");
    } catch {
      stored = null;
    }
    applyThemeDOM(theme, stored);
  }, [theme, applyThemeDOM]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (e: MediaQueryListEvent) => {
      try {
        const stored = localStorage.getItem("color-scheme");
        if (!stored) {
          setTheme(e.matches ? "dark" : "light");
        }
      } catch {
        setTheme(e.matches ? "dark" : "light");
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme") {
        setTheme(resolveScheme());
      }
    };
    mq.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    const navigateFromHash = () => {
      const hash = window.location.hash.slice(1) as SectionId;
      if (!SECTION_IDS.includes(hash)) return;

      setActiveSection(hash);
      requestAnimationFrame(() => {
        document
          .getElementById(hash)
          ?.scrollIntoView({ behavior: "auto", block: "start" });
      });
    };

    navigateFromHash();
    window.addEventListener("hashchange", navigateFromHash);
    return () => window.removeEventListener("hashchange", navigateFromHash);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId;
            if (SECTION_IDS.includes(id)) {
              setActiveSection(id);
            }
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Scroll progress bar fallback for browsers without native animation-timeline: scroll()
  useEffect(() => {
    if (CSS.supports("animation-timeline", "scroll()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const updateProgress = () => {
      const bar = progressRef.current;
      if (!bar) return;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? window.scrollY / scrollable : 0;
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, pct))})`;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const handleToggleTheme = () => {
    const target: "light" | "dark" = theme === "dark" ? "light" : "dark";
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const systemScheme = systemDark ? "dark" : "light";

    try {
      if (target === systemScheme) {
        localStorage.removeItem("color-scheme");
      } else {
        localStorage.setItem("color-scheme", target);
      }
    } catch {
      // ignore storage errors
    }

    setTheme(target);
  };

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    if (window.location.hash !== `#${section}`) {
      window.history.pushState(null, "", `#${section}`);
    }
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div
        ref={progressRef}
        className="scroll-progress-bar"
        aria-hidden="true"
      />
      <VantaNetworkBackground theme={theme} />
      <CurtainTransition transitionKey="one-page" />
      <NavBar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
      <main id="main-content" className="main-shell">
        <HomePage onNavigate={handleNavigate} />
        <CapabilitiesPage />
        <AboutPage />
        <ProjectsPage />
        <ContactPage />
      </main>
      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} {profile.name}. Crafted with React,
          TypeScript, Three.js &amp; modern web standards.
        </p>
      </footer>
      <SocialRail onNavigate={handleNavigate} />
    </>
  );
}

export default App;
