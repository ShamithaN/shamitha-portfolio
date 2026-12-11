import { useEffect, useRef, useState } from "react";
import {
  asset,
  educationEntries,
  experienceEntries,
  profile,
  skillGroups,
  TimelineEntry,
} from "../data";

function TimelineBlock({
  title,
  entries,
}: {
  title: string;
  entries: TimelineEntry[];
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [beamHeight, setBeamHeight] = useState(0);

  useEffect(() => {
    const updateBeam = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (viewportH * 0.72 - rect.top) / Math.max(rect.height, 1))
      );
      setBeamHeight(progress * rect.height);
    };

    updateBeam();
    window.addEventListener("scroll", updateBeam, { passive: true });
    window.addEventListener("resize", updateBeam);
    return () => {
      window.removeEventListener("scroll", updateBeam);
      window.removeEventListener("resize", updateBeam);
    };
  }, []);

  return (
    <div className="timeline-section">
      <h3 className="section-subhead">{title}</h3>
      <div className="timeline-wrapper" ref={containerRef}>
        {entries.map((entry, idx) => (
          <div
            className="timeline-item scroll-reveal-card"
            key={`${entry.year}-${idx}`}
          >
            <div className="timeline-sticky">
              <div className="timeline-dot-outer" aria-hidden="true">
                <div className="timeline-dot-inner" />
              </div>
              <h4 className="timeline-year-desktop">{entry.year}</h4>
            </div>

            <div className="timeline-body">
              <h4 className="timeline-year-mobile">{entry.year}</h4>
              <div className="timeline-card-row bento-card">
                <div className="timeline-emblem" aria-hidden="true">
                  {entry.badgeText}
                </div>
                <div className="timeline-meta">
                  <h4>{entry.organization}</h4>
                  <p style={{ fontSize: "0.85rem", opacity: 0.8 }}>
                    {entry.period}
                  </p>
                  <p style={{ fontWeight: 600 }}>{entry.title}</p>
                  <p className="timeline-desc">{entry.description}</p>
                  {entry.highlight && (
                    <p
                      style={{
                        marginTop: "0.35rem",
                        fontSize: "0.88rem",
                        fontWeight: 600,
                      }}
                    >
                      {entry.highlight}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="timeline-rail" aria-hidden="true">
          <div
            className="timeline-rail__beam"
            style={{ height: `${beamHeight}px` }}
          />
        </div>
      </div>
    </div>
  );
}

export function AboutPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleGroups =
    selectedCategory === "all"
      ? skillGroups
      : skillGroups.filter((g) => g.category === selectedCategory);

  return (
    <section
      id="about"
      className="page-section"
      aria-label="About Shamitha Nimantha"
    >
      <p className="section-kicker">01 · Profile &amp; Stack</p>
      <div className="section-header-row">
        <h2 className="title-text">About Me</h2>
      </div>

      <div className="about-layout">
        <div className="about-left">
          <div className="profile-ring-wrap">
            <div className="profile-arc profile-arc--cw" aria-hidden="true">
              <svg viewBox="0 0 100 100" width="100%" height="100%">
                <path
                  d="M50 2 A48 48 0 0 1 98 50"
                  fill="none"
                  stroke="#c5e02e"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="profile-arc profile-arc--ccw" aria-hidden="true">
              <svg viewBox="0 0 100 100" width="100%" height="100%">
                <path
                  d="M50 98 A48 48 0 0 1 2 50"
                  fill="none"
                  stroke="#05396a"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="profile-photo-circle">
              <img
                src={asset("profile.jpg")}
                alt={`Profile picture of ${profile.name}`}
                width={460}
                height={460}
                loading="eager"
              />
            </div>
          </div>

          <p className="about-bio">{profile.bio}</p>

          <div className="about-bento-grid">
            <div className="bento-card">
              <p className="about-bento-label">Based In</p>
              <p className="about-bento-value">{profile.location}</p>
            </div>
            <div className="bento-card">
              <p className="about-bento-label">Core Focus</p>
              <p className="about-bento-value">Web, Mobile &amp; ML UI</p>
            </div>
          </div>
        </div>

        <div className="about-right">
          <div className="skills-header-bar">
            <h3 className="section-subhead">Skills</h3>
            <div className="filter-pills" role="group" aria-label="Filter skills">
              {["all", ...skillGroups.map((g) => g.category)].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${
                    selectedCategory === cat ? "filter-pill--active" : ""
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            {visibleGroups.map((group) => (
              <div key={group.category} className="skill-category">
                <div className="skill-category__header">
                  <span>{group.category}</span>
                  <div className="skill-category__line" />
                </div>
                <div className="skill-grid">
                  {group.items.map((item) => (
                    <div key={item.id} className="skill-badge">
                      <img
                        src={item.icon}
                        alt={item.name}
                        className="skill-badge__icon"
                        width={32}
                        height={32}
                        loading="lazy"
                      />
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <TimelineBlock title="Experience" entries={experienceEntries} />
      <TimelineBlock title="Education" entries={educationEntries} />
    </section>
  );
}
