import { useEffect, useState } from "react";
import { ArrowUpRight, BarChart3, Code2, Smartphone } from "lucide-react";
import { profile, projects } from "../data";
import { SectionId } from "../components/NavBar";

interface HomePageProps {
  onNavigate: (section: SectionId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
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
              I build dependable web, mobile, and data products—bringing ideas
              from interface design through implementation with a focus on
              clarity, accessibility, and maintainable code.
            </p>

            <div className="hero-signal-line">
              <span>
                <span className="hero-signal-line__dot" aria-hidden="true" />
                Product-minded engineering
              </span>
              <span>React · TypeScript · React Native</span>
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
              <span className="offset-btn__label">View selected work ↓</span>
            </button>

            <button
              type="button"
              className="offset-btn"
              onClick={() => onNavigate("contact")}
            >
              <span className="offset-btn__shadow" aria-hidden="true" />
              <span className="offset-btn__face" aria-hidden="true" />
              <span className="offset-btn__label">Contact me →</span>
            </button>
          </div>

          <div className="hero-bento-strip">
            <div className="bento-stat">
              <span className="bento-stat__value">
                {String(projects.length).padStart(2, "0")}
              </span>
              <span className="bento-stat__label">Selected projects</span>
            </div>
            <div className="bento-stat">
              <span className="bento-stat__value">Web + Mobile</span>
              <span className="bento-stat__label">React · Expo · Flutter</span>
            </div>
            <div className="bento-stat">
              <span className="bento-stat__value">Data + UI</span>
              <span className="bento-stat__label">Analytics · Interfaces</span>
            </div>
          </div>
        </div>

        <aside className="hero-profile-card" aria-label="Engineering profile">
          <div className="hero-profile-card__topline">
            <span>
              <span className="hero-profile-card__status" aria-hidden="true" />
              Engineering profile
            </span>
            <span className="hero-profile-card__index">01 / 04</span>
          </div>

          <p className="hero-profile-card__eyebrow">How I build</p>
          <h2>Thoughtful software, from interface to implementation.</h2>
          <p className="hero-profile-card__summary">
            A practical blend of product thinking, solid engineering
            foundations, and care for the details people use every day.
          </p>

          <div className="hero-profile-card__focus">
            <div>
              <Code2 size={18} aria-hidden="true" />
              <span>Web engineering</span>
              <strong>React · TypeScript</strong>
            </div>
            <div>
              <Smartphone size={18} aria-hidden="true" />
              <span>Mobile products</span>
              <strong>Expo · Flutter</strong>
            </div>
            <div>
              <BarChart3 size={18} aria-hidden="true" />
              <span>Data experiences</span>
              <strong>Python · Analytics</strong>
            </div>
          </div>

          <div className="hero-profile-card__footer">
            <span>{profile.location}</span>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
