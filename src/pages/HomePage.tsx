import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Smartphone,
} from "lucide-react";
import { profile, proofPoints, serviceCards } from "../data";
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

            <p className="hero-greeting">Hi, I&apos;m {profile.name}.</p>
            <h1 className="hero-name">
              Software Engineer building digital products people can trust.
            </h1>

            <div className="hero-role-row">
              <p>Currently working as a</p>
              <p className="hero-role-typed">
                {typedText}
                <span className="typewriter-cursor" aria-hidden="true" />
              </p>
            </div>

            <p className="hero-summary">
              I turn product ideas into dependable web, mobile, and data
              experiences—bringing interface design, implementation, and
              refinement together in one thoughtful process.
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
              <span className="offset-btn__label">View selected work</span>
              <ArrowDownRight size={17} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="offset-btn"
              onClick={() => onNavigate("contact")}
            >
              <span className="offset-btn__shadow" aria-hidden="true" />
              <span className="offset-btn__face" aria-hidden="true" />
              <span className="offset-btn__label">Start a conversation</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </div>

          <div className="hero-proof-strip" aria-label="Portfolio highlights">
            {proofPoints.map((point) => (
              <div className="hero-proof-point" key={point.label}>
                <span className="hero-proof-point__value">{point.value}</span>
                <span className="hero-proof-point__label">{point.label}</span>
              </div>
            ))}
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

          <p className="hero-profile-card__eyebrow">Engineering profile</p>
          <h2>Clear thinking. Useful interfaces. Solid delivery.</h2>
          <p className="hero-profile-card__summary">
            A practical blend of product thinking, technical foundations, and
            care for the details people use every day.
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

      <div className="hero-services" aria-label="What I can help with">
        <div className="hero-services__intro">
          <p className="section-kicker">A practical skill set</p>
          <h2>From first screen to shipped product.</h2>
          <p>
            The right level of craft for early product work, internal tools,
            and experiences that need to feel dependable from day one.
          </p>
        </div>
        <div className="hero-services__grid">
          {serviceCards.map((card) => (
            <article className="hero-service-card" key={card.number}>
              <span className="hero-service-card__number">{card.number}</span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <div className="hero-service-card__tags">
                {card.tags.map((tag) => (
                  <span key={tag}>
                    <Check size={13} aria-hidden="true" />
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
