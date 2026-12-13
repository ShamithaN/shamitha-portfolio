import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { asset, profile, socialLinks } from "../data";

export type SectionId =
  | "home"
  | "capabilities"
  | "about"
  | "projects"
  | "contact";

interface NavBarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "capabilities", label: "Capabilities" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function NavBar({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
}: NavBarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    if (drawerOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const handleLinkClick = (section: SectionId) => {
    setDrawerOpen(false);
    onNavigate(section);
  };

  const renderThemeToggle = () => (
    <button
      type="button"
      className="theme-toggle-btn"
      onClick={onToggleTheme}
      aria-label={
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      }
      title={
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      }
    >
      <img
        src={asset(theme === "light" ? "icons/sun.png" : "icons/moon.png")}
        alt={theme === "light" ? "Sun" : "Moon"}
        width={24}
        height={24}
      />
    </button>
  );

  return (
    <header className="site-header">
      <a
        href="#home"
        className="logo-link"
        onClick={(e) => {
          e.preventDefault();
          handleLinkClick("home");
        }}
        aria-label={`${profile.name} home`}
      >
        <img
          src={asset(
            theme === "light" ? "namelogo-light.svg" : "namelogo-dark.svg"
          )}
          alt={`${profile.shortName} Logo`}
          className="logo-img"
          width={96}
          height={51}
        />
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        <ul className="nav-list">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <li
                key={item.id}
                className={`nav-item ${
                  active
                    ? "nav-item--active cool-link cool-link--active"
                    : "cool-link"
                }`}
              >
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          className="hire-btn"
          onClick={() => handleLinkClick("contact")}
        >
          Hire Me
        </button>
        {renderThemeToggle()}
      </nav>

      <div className="mobile-controls">
        {renderThemeToggle()}
        <button
          type="button"
          className="menu-icon-btn"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={drawerOpen}
        >
          <Menu size={24} />
        </button>
      </div>

      {drawerOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="mobile-drawer__top">
            {renderThemeToggle()}
            <button
              type="button"
              className="menu-icon-btn"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={24} />
            </button>
          </div>
          <ul className="mobile-drawer__list">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <li
                  key={item.id}
                  className={`nav-item ${
                    active ? "nav-item--active cool-link cool-link--active" : ""
                  }`}
                >
                  <a
                    href={`#${item.id}`}
                    aria-current={active ? "page" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className="hire-btn"
            onClick={() => handleLinkClick("contact")}
          >
            Hire Me
          </button>
          <div className="mobile-drawer__socials">
            {socialLinks.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${s.name}`}
              >
                <img
                  src={s.icon}
                  alt={s.name}
                  className="social-icon"
                  width={24}
                  height={24}
                />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
