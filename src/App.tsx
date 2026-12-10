import { lazy, Suspense, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Boxes,
  Code2,
  FolderGit2,
  MapPin,
  Moon,
  Sun,
} from "lucide-react";
import { profile, projects, skillGroups } from "./data";

const Scene = lazy(() => import("./Scene"));

function App() {
  const [isLight, setIsLight] = useState(false);

  return (
    <main className={isLight ? "theme-light" : ""}>
      <section className="hero" id="top">
        <div className="hero__grain" aria-hidden="true" />
        <div className="hero-monogram" aria-hidden="true">SN</div>
        <header className="site-header page-wrap">
          <a className="wordmark" href="#top" aria-label="Shamitha Nimantha, home">
            SN<span>.</span>
          </a>
          <nav className="navigation" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="header-actions">
            <a className="header-cta" href="#contact">Hire Me</a>
            <a
              className="header-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Shamitha's GitHub profile"
            >
              <Code2 size={17} strokeWidth={1.8} />
              <span>GITHUB</span>
              <ArrowUpRight size={14} />
            </a>
            <button
              className="theme-button"
              type="button"
              aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
              onClick={() => setIsLight((value) => !value)}
            >
              {isLight ? <Sun size={22} /> : <Moon size={22} />}
            </button>
          </div>
        </header>

        <div className="hero__content page-wrap">
          <div className="hero__copy">
            <div className="eyebrow">
              <span className="status-dot" />
              {profile.availability} <span className="eyebrow__divider">/</span>{" "}
              <MapPin size={13} /> {profile.location}
            </div>
            <p className="hero__greeting">Hi, I’m</p>
            <h1>
              Shamitha
              <br />
              <span>Nimantha</span>
            </h1>
            <p className="hero__role-line">
              I’m a <strong>{profile.role}</strong>
            </p>
            <p className="hero__intro">
              I build {profile.focus.toLowerCase()} with curiosity, care, and a
              love for how things work.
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
        <aside className="social-rail" aria-label="Social links">
          <span className="social-rail__index">01</span>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Code2 size={18} />
          </a>
          <a href={projects[0].href} target="_blank" rel="noreferrer" aria-label="Movie Share repository">
            <FolderGit2 size={18} />
          </a>
          <a href={projects[1].href} target="_blank" rel="noreferrer" aria-label="Vehicle dashboard repository">
            <Boxes size={18} />
          </a>
          <span className="social-rail__line" />
        </aside>
        <a className="scroll-cue" href="#about">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={14} />
        </a>
      </section>

      <section className="about-section" id="about">
        <div className="about-section__header section-wrap">
          <div className="section-kicker section-kicker--light">
            <span>01</span>
            <span>THE PERSON BEHIND THE PIXELS</span>
          </div>
          <h2>About <span>me.</span></h2>
        </div>
        <div className="about-grid section-wrap">
          <div className="about-profile">
            <div className="about-avatar" aria-hidden="true">
              <span>SN</span>
              <small>SOFTWARE<br />ENGINEER</small>
            </div>
            <p>
              I’m a software engineer from {profile.location}, interested in
              building useful, considered products across {profile.focus.toLowerCase()}.
              I enjoy moving between implementation details and the bigger
              picture of how an experience should feel.
            </p>
            <a className="inline-link inline-link--light" href={profile.github} target="_blank" rel="noreferrer">
              More on GitHub <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="skills-panel">
            <h3>Skills</h3>
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.name}>
                <div className="skill-group__heading">
                  <strong>{group.name}</strong>
                  <span />
                </div>
                <div className="skill-group__items">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="about-timeline section-wrap">
          <div className="timeline-heading">Project experience</div>
          <div className="timeline-row">
            <div className="timeline-year">2025 — 26</div>
            <div className="timeline-dot" />
            <div className="timeline-content">
              <strong>Software Engineer</strong>
              <span>Selected personal and academic projects</span>
              <p>Building responsive web and mobile experiences with React, React Native, TypeScript, and modern UI systems.</p>
            </div>
          </div>
          <div className="timeline-row">
            <div className="timeline-year">NOW</div>
            <div className="timeline-dot" />
            <div className="timeline-content">
              <strong>Continuous learning</strong>
              <span>Curiosity as a practice</span>
              <p>Exploring product thinking, 3D interfaces, data dashboards, and better ways to make software feel simple.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-wrap">
          <div className="projects-heading projects-heading--showcase">
            <div className="section-kicker section-kicker--light">
              <span>02</span>
              <span>SELECTED WORK</span>
            </div>
            <h2>My <em>works.</em></h2>
          </div>

          <div className="project-showcase-list">
            {projects.map((project) => (
              <article
                className={`project-showcase project-showcase--${project.color}`}
                key={project.name}
              >
                <div className="project-showcase__info">
                  <div className="project-showcase__title-row">
                    <h3>{project.name}</h3>
                    <span>{project.number}</span>
                  </div>
                  <div className="project-showcase__meta">
                    <span>{project.category}</span>
                    <span>Personal project</span>
                  </div>
                  <p>{project.description}</p>
                  <strong className="project-showcase__role">Role: Software Engineer</strong>
                  <a className="project-showcase__link" href={project.href} target="_blank" rel="noreferrer">
                    View repository <ArrowUpRight size={15} />
                  </a>
                </div>
                <div className="project-visual" aria-label={`${project.name} project preview`}>
                  <div className="project-visual__browser">
                    <div className="project-visual__topbar"><span /><span /><span /></div>
                    <div className="project-visual__brand">{project.mark} {project.name}</div>
                    <div className="project-visual__layout">
                      <div className="project-visual__sidebar" />
                      <div className="project-visual__screens">
                        <span /><span /><span /><span />
                      </div>
                    </div>
                    <div className="project-visual__footer">
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </div>
                </div>
              </article>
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

      <section className="contact-section contact-section--showcase" id="contact">
        <div className="contact-showcase section-wrap">
          <div className="contact-copy">
            <div className="section-kicker section-kicker--light">
              <span>03</span>
              <span>LET’S START A CONVERSATION</span>
            </div>
            <h2>Get in <span>Touch</span></h2>
            <div className="availability-badge"><span /> Open to interesting work</div>
            <p>
              I’m actively open to software engineering opportunities,
              collaborations, and interesting ideas. Feel free to reach out
              through the form or connect with my work online.
            </p>
            <div className="contact-links">
              <a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={18} /> GitHub</a>
              <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer"><FolderGit2 size={18} /> Repositories</a>
              <a href="#projects"><Boxes size={18} /> Projects</a>
              <a href="#about"><ArrowDownRight size={18} /> About me</a>
            </div>
          </div>
          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <h3>Send me a message</h3>
            <p>Feel free to reach out for collaborations, projects, or just to say hello!</p>
            <div className="contact-form__row">
              <label>First Name<input type="text" placeholder="Shamitha" /></label>
              <label>Last Name<input type="text" placeholder="Nimantha" /></label>
            </div>
            <label>Email Address<input type="email" placeholder="you@example.com" /></label>
            <label>Message<textarea placeholder="Your message here..." rows={5} /></label>
            <button type="submit">Send Message <ArrowUpRight size={17} /></button>
          </form>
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
