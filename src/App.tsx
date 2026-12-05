import { lazy, Suspense } from "react";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, MapPin } from "lucide-react";
import { profile, projects, toolkit } from "./data";

const Scene = lazy(() => import("./Scene"));

function App() {
  return (
    <main>
      <section className="hero" id="top">
        <div className="hero__grain" aria-hidden="true" />
        <header className="site-header page-wrap">
          <a className="wordmark" href="#top" aria-label="Shamitha Nimantha, home">
            SN<span>.</span>
          </a>
          <nav className="navigation" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <a
            className="header-link"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Shamitha's GitHub profile"
          >
            <Github size={17} strokeWidth={1.8} />
            <span>GITHUB</span>
            <ArrowUpRight size={14} />
          </a>
        </header>

        <div className="hero__content page-wrap">
          <div className="hero__copy">
            <div className="eyebrow">
              <span className="status-dot" />
              {profile.role} <span className="eyebrow__divider">/</span>{" "}
              <MapPin size={13} /> {profile.location}
            </div>
            <h1>
              Thoughtful
              <br />
              software,
              <br />
              <span>with a little</span>
              <br />
              more <em>dimension.</em>
            </h1>
            <p className="hero__intro">
              I’m {profile.name}. I build digital experiences with curiosity,
              care, and a love for how things work.
            </p>
            <div className="hero__actions">
              <a className="button button--lime" href="#projects">
                Explore my work <ArrowDownRight size={16} />
              </a>
              <a className="text-link" href="#about">
                A little about me <ArrowDown size={14} />
              </a>
            </div>
          </div>
          <Suspense
            fallback={
              <div className="hero-art hero-art--loading" aria-hidden="true">
                <div className="hero-art__label">
                  <span>IDEAS IN ORBIT</span>
                  <span>01 — 03</span>
                </div>
              </div>
            }
          >
            <Scene />
          </Suspense>
          <div className="hero__index" aria-hidden="true">
            <span>PORTFOLIO</span>
            <span>2025 — 26</span>
          </div>
        </div>
        <a className="scroll-cue" href="#about">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={14} />
        </a>
      </section>

      <section className="intro-section section-wrap" id="about">
        <div className="section-kicker">
          <span>01</span>
          <span>THE PERSON BEHIND THE PIXELS</span>
        </div>
        <div className="intro-section__content">
          <h2>
            Good software makes the complex feel <span>simple.</span>
          </h2>
          <div className="intro-section__aside">
            <p>
              I’m a software engineer from Sri Lanka, interested in building
              useful, considered products across web and mobile. I enjoy moving
              between the details of implementation and the bigger picture of
              how an experience should feel.
            </p>
            <a
              className="inline-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              More on GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="toolkit">
          <span className="toolkit__label">MY TOOLKIT</span>
          <div className="toolkit__items">
            {toolkit.map((item) => (
              <span className="tool-pill" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-wrap">
          <div className="projects-heading">
            <div>
              <div className="section-kicker section-kicker--light">
                <span>02</span>
                <span>SELECTED WORK</span>
              </div>
              <h2>
                A few things
                <br />
                I’ve <em>made.</em>
              </h2>
            </div>
            <p>
              A selection of projects and experiments, each one a chance to
              learn something new and make it useful.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <a
                className="project-card"
                href={project.href}
                key={project.name}
                target="_blank"
                rel="noreferrer"
              >
                <div className={`project-card__mark project-card__mark--${project.color}`}>
                  <span>{project.mark}</span>
                  <ArrowUpRight size={17} />
                </div>
                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span>{project.number}</span>
                    <span>{project.category}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-card__stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
                <ArrowUpRight className="project-card__arrow" size={20} />
              </a>
            ))}
          </div>

          <a
            className="all-projects"
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
          >
            Browse all repositories <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="section-kicker">
          <span>03</span>
          <span>HAVE SOMETHING IN MIND?</span>
        </div>
        <div className="contact-section__content">
          <h2>
            Let’s make
            <br />
            something <em>matter.</em>
          </h2>
          <div className="contact-section__aside">
            <p>
              Open to conversations, collaborations, and interesting ideas.
              Find me on GitHub and let’s start there.
            </p>
            <a
              className="button button--dark"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} /> Say hello on GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-wrap site-footer__inner">
          <a className="wordmark wordmark--footer" href="#top">
            SN<span>.</span>
          </a>
          <span>DESIGNED & BUILT WITH CURIOSITY</span>
          <a href="#top" className="back-to-top">
            BACK TO TOP <ArrowUpRight size={13} />
          </a>
          <span className="site-footer__copyright">© 2026 {profile.name}</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
