import { lazy, Suspense, useEffect, useState } from "react";
import { asset, profile } from "../data";
import { SectionId } from "../components/NavBar";

const Scene = lazy(() => import("../Scene"));

interface HomePageProps {
  theme: "light" | "dark";
  onNavigate: (section: SectionId) => void;
}

export function HomePage({ theme, onNavigate }: HomePageProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(profile.roles[0]);
  const [deleting, setDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = window.setTimeout(() => setStarted(true), 1400);
    return () => window.clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (!started) return;
    const currentWord = profile.roles[roleIndex];

    if (!deleting && typedText === currentWord) {
      const pause = window.setTimeout(() => setDeleting(true), 1200);
      return () => window.clearTimeout(pause);
    }

    if (deleting && typedText === "") {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
      return;
    }

    const timeout = window.setTimeout(
      () => {
        setTypedText((prev) =>
          deleting
            ? currentWord.slice(0, prev.length - 1)
            : currentWord.slice(0, prev.length + 1)
        );
      },
      deleting ? 45 : 95
    );

    return () => window.clearTimeout(timeout);
  }, [started, typedText, deleting, roleIndex]);

  return (
    <section id="home" className="hero-section" aria-label="Introduction">
      <div className="hero-watermark" aria-hidden="true">
        <img
          src={asset(
            theme === "light" ? "namelogo-light.svg" : "namelogo-dark.svg"
          )}
          alt=""
          width={440}
          height={372}
        />
      </div>

      <div className="hero-grid">
        <div className="hero-foreground">
          <div className="hero-intro">
            <div>
              <span className="availability-pill">
                <span className="availability-dot" aria-hidden="true" />
                {profile.availability} · {profile.location}
              </span>
            </div>

            <p className="hero-greeting">Hi, I&apos;m</p>
            <h1 className="hero-name">{profile.name}</h1>

            <div className="hero-role-row">
              <p>I&apos;m a</p>
              <p className="hero-role-typed">
                {typedText}
                <span className="typewriter-cursor" aria-hidden="true" />
              </p>
            </div>

            <p className="hero-summary">
              I turn ambitious ideas into focused product experiences: fast
              web applications, cross-platform mobile products, and data-rich
              interfaces that are built to evolve.
            </p>

            <div className="hero-signal-line">
              <span>
                <span className="hero-signal-line__dot" aria-hidden="true" />
                Building for the next web
              </span>
              <span>React · TypeScript · AI-ready</span>
            </div>
          </div>

          <div className="hero-actions">
            <button
              type="button"
              className="offset-btn"
              onClick={() => onNavigate("projects")}
            >
              <span className="offset-btn__shadow" aria-hidden="true" />
              <span className="offset-btn__face" aria-hidden="true" />
              <span className="offset-btn__label">Explore Works ↓</span>
            </button>

            <button
              type="button"
              className="offset-btn"
              onClick={() => onNavigate("contact")}
            >
              <span className="offset-btn__shadow" aria-hidden="true" />
              <span className="offset-btn__face" aria-hidden="true" />
              <span className="offset-btn__label">Let&apos;s Talk →</span>
            </button>
          </div>

          <div className="hero-bento-strip">
            <div className="bento-stat">
              <span className="bento-stat__value">4+</span>
              <span className="bento-stat__label">Shipped Projects</span>
            </div>
            <div className="bento-stat">
              <span className="bento-stat__value">Web &amp; Mobile</span>
              <span className="bento-stat__label">React · RN · Flutter</span>
            </div>
            <div className="bento-stat">
              <span className="bento-stat__value">Data &amp; 3D</span>
              <span className="bento-stat__label">ML · Three.js</span>
            </div>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="hero-3d-stage" aria-hidden="true">
              <div className="hero-3d-badge">
                <span className="hero-3d-dot" />
                <span>LOADING 3D STAGE…</span>
              </div>
              <div className="hero-3d-canvas" />
            </div>
          }
        >
          <Scene theme={theme} />
        </Suspense>
      </div>
    </section>
  );
}
