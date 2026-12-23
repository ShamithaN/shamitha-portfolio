import { useEffect, useRef, useState } from "react";
import { Code2, Database, LayoutGrid, Layers, X } from "lucide-react";
import {
  asset,
  ProjectDomain,
  ProjectItem,
  projects,
  skillGroups,
} from "../data";

const DOMAINS: ("All" | ProjectDomain)[] = ["All", "Mobile", "Web", "Data & ML"];

const skillIcons = new Map(
  skillGroups.flatMap((group) =>
    group.items.map((item) => [item.name, item.icon] as const)
  )
);

const projectTechAliases: Record<string, string> = {
  "React Native": "React.js",
  "TMDB API": "REST APIs",
};

function TechnologyPill({ tech }: { tech: string }) {
  const icon = skillIcons.get(projectTechAliases[tech] ?? tech);
  const FallbackIcon = tech === "AsyncStorage" ? Database : Code2;

  return (
    <span className="tech-pill">
      {icon ? (
        <img src={icon} alt="" aria-hidden="true" />
      ) : (
        <FallbackIcon size={15} aria-hidden="true" />
      )}
      {tech}
    </span>
  );
}

export function ProjectsPage() {
  const [domainFilter, setDomainFilter] = useState<"All" | ProjectDomain>("All");
  const [viewMode, setViewMode] = useState<"grid" | "sticky">("grid");
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filteredProjects =
    domainFilter === "All"
      ? projects
      : projects.filter((p) => p.domain === domainFilter);

  useEffect(() => {
    setActiveIndex(0);
  }, [domainFilter]);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const maxScroll = container.scrollHeight - container.clientHeight;
    if (maxScroll <= 0) return;
    const ratio = container.scrollTop / maxScroll;
    const idx = Math.min(
      filteredProjects.length - 1,
      Math.max(0, Math.round(ratio * (filteredProjects.length - 1)))
    );
    setActiveIndex(idx);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modalProject && !dialog.open) {
      dialog.showModal();
    } else if (!modalProject && dialog.open) {
      dialog.close();
    }
  }, [modalProject]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setModalProject(null);
    };

    dialog.addEventListener("close", handleClose);

    let cleanupFallback = () => {};
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupFallback();
    };
  }, []);

  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0];
  const featuredProject = projects[0];

  return (
    <section
      id="projects"
      className="page-section"
      aria-label="Selected software engineering projects"
    >
      <p className="section-kicker">03 · Selected work</p>
      <div className="section-header-row">
        <div>
          <h2 className="title-text">Selected projects</h2>
          <p className="section-lead">
            A mix of mobile products, operational platforms, and data
            experiences built to make a real workflow clearer.
          </p>
        </div>
      </div>

      <article className="featured-project">
        <div className="featured-project__media">
          <img
            src={featuredProject.image}
            alt={`${featuredProject.title} preview`}
            width={900}
            height={600}
            loading="lazy"
          />
          <span className="featured-project__index">Featured / 01</span>
        </div>
        <div className="featured-project__body">
          <p className="featured-project__eyebrow">
            {featuredProject.subtitle}
          </p>
          <h3>{featuredProject.title}</h3>
          <p className="featured-project__description">
            {featuredProject.description}
          </p>
          <div className="featured-project__highlights">
            {(featuredProject.highlights || featuredProject.techStack.slice(0, 3)).map(
              (highlight) => (
                <span key={highlight}>{highlight}</span>
              )
            )}
          </div>
          <div className="featured-project__actions">
            <button
              type="button"
              className="project-detail-btn"
              onClick={() => setModalProject(featuredProject)}
            >
              Open case study
            </button>
            <a
              className="featured-project__link"
              href={featuredProject.links[0]?.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              View source ↗
            </a>
          </div>
        </div>
      </article>

      <div className="projects-controls">
        <div className="filter-pills" role="group" aria-label="Filter projects by category">
          {DOMAINS.map((domain) => (
            <button
              key={domain}
              type="button"
              className={`filter-pill ${
                domainFilter === domain ? "filter-pill--active" : ""
              }`}
              onClick={() => setDomainFilter(domain)}
            >
              {domain}
            </button>
          ))}
        </div>

        <div className="view-switch" role="group" aria-label="Project layout view">
          <button
            type="button"
            className={`view-switch-btn ${
              viewMode === "grid" ? "view-switch-btn--active" : ""
            }`}
            onClick={() => setViewMode("grid")}
          >
            <LayoutGrid size={15} />
            Bento Grid
          </button>
          <button
            type="button"
            className={`view-switch-btn ${
              viewMode === "sticky" ? "view-switch-btn--active" : ""
            }`}
            onClick={() => setViewMode("sticky")}
          >
            <Layers size={15} />
            Showcase
          </button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="projects-bento-grid">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="project-bento-card scroll-reveal-card"
            >
              <div className="project-bento-card__media">
                <img
                  src={project.image}
                  alt={project.title}
                  width={560}
                  height={373}
                  loading="lazy"
                />
              </div>

              <div className="project-bento-card__body">
                <div>
                  <h3 className="project-entry__title">{project.title}</h3>
                  <div className="project-entry__subrow">
                    <p className="project-entry__subtitle">{project.subtitle}</p>
                    <p className="project-entry__duration">{project.duration}</p>
                  </div>
                </div>

                <p className="project-entry__desc">{project.description}</p>

                {project.highlights && (
                  <ul className="project-entry__highlights">
                    {project.highlights.slice(0, 3).map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}

                <div className="tech-pill-list">
                  {project.techStack.map((tech) => (
                    <TechnologyPill key={tech} tech={tech} />
                  ))}
                </div>

                <div className="project-bento-card__actions">
                  <button
                    type="button"
                    className="project-detail-btn"
                    onClick={() => setModalProject(project)}
                  >
                    Quick Details
                  </button>

                  <div className="project-entry__links">
                    {project.links.map((link) => (
                      <a
                        key={link.id}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} for ${project.title}`}
                        title={link.label}
                      >
                        <img
                          src={asset(
                            link.category === "github"
                              ? "icons/github.svg"
                              : link.category === "website"
                                ? "icons/internet.svg"
                                : "icons/link.svg"
                          )}
                          alt={link.label}
                          className="project-link-icon"
                          width={24}
                          height={24}
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div
          className="projects-scroll-box scrollbar-custom"
          ref={scrollContainerRef}
          onScroll={handleScroll}
        >
          <div className="projects-list-col">
            {filteredProjects.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <article
                  key={project.id}
                  className="project-entry"
                  style={{ opacity: isActive ? 1 : 0.48 }}
                  onClick={() => setActiveIndex(index)}
                >
                  <div>
                    <h3 className="project-entry__title">{project.title}</h3>
                    <div className="project-entry__subrow">
                      <p className="project-entry__subtitle">
                        {project.subtitle}
                      </p>
                      <p className="project-entry__duration">
                        {project.duration}
                      </p>
                    </div>
                  </div>

                  <div className="project-entry__desktop-body">
                    <p className="project-entry__desc">{project.description}</p>
                    <div className="project-entry__role">
                      <strong>Role:</strong>
                      <span>{project.role}</span>
                    </div>
                    <div className="project-entry__links">
                      {project.links.map((link) => (
                        <a
                          key={link.id}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${link.label} for ${project.title}`}
                          title={link.label}
                        >
                          <img
                            src={asset(
                              link.category === "github"
                                ? "icons/github.svg"
                                : link.category === "website"
                                  ? "icons/internet.svg"
                                  : "icons/link.svg"
                            )}
                            alt={link.label}
                            className="project-link-icon"
                            width={24}
                            height={24}
                          />
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="project-mobile-preview">
                    <img
                      src={project.image}
                      alt={project.title}
                      width={350}
                      height={233}
                      loading="eager"
                    />
                    <button
                      type="button"
                      className="mobile-view-btn"
                      onClick={() => setModalProject(project)}
                    >
                      View
                    </button>
                  </div>
                </article>
              );
            })}
            <div style={{ height: "3rem" }} aria-hidden="true" />
          </div>

          {activeProject && (
            <div className="projects-sticky-card">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                width={420}
                height={280}
              />
              <div className="tech-pill-list">
                {activeProject.techStack.map((tech) => (
                  <TechnologyPill key={tech} tech={tech} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {modalProject && (
          <div style={{ position: "relative" }}>
            <button
              type="button"
              className="dialog-close-btn"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
            >
              <X size={20} />
            </button>
            <h1
              id="project-dialog-title"
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                margin: "0 0 0.25rem",
                paddingRight: "2rem",
              }}
            >
              {modalProject.title}
            </h1>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.78rem",
                opacity: 0.75,
                marginBottom: "0.75rem",
              }}
            >
              <span>{modalProject.subtitle}</span>
              <span>{modalProject.duration}</span>
            </div>
            <img
              src={modalProject.image}
              alt={modalProject.title}
              width={480}
              height={320}
              style={{
                width: "100%",
                borderRadius: "0.5rem",
                marginBottom: "0.85rem",
                aspectRatio: "3 / 2",
                objectFit: "cover",
              }}
            />
            <p
              style={{
                fontSize: "0.9rem",
                lineHeight: 1.55,
                margin: "0 0 0.75rem",
              }}
            >
              {modalProject.description}
            </p>
            <p
              style={{
                fontSize: "0.85rem",
                opacity: 0.8,
                margin: "0 0 0.75rem",
              }}
            >
              Role: {modalProject.role}
            </p>
            {modalProject.highlights && (
              <ul className="project-entry__highlights project-entry__highlights--dialog">
                {modalProject.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
            <div className="tech-pill-list" style={{ marginBottom: "1rem" }}>
              {modalProject.techStack.map((t) => (
                <TechnologyPill key={t} tech={t} />
              ))}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "0.75rem",
              }}
            >
              {modalProject.links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  <img
                    src={asset(
                      link.category === "github"
                        ? "icons/github.svg"
                        : "icons/internet.svg"
                    )}
                    alt={link.label}
                    className="project-link-icon"
                    width={24}
                    height={24}
                  />
                </a>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
