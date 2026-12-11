import { socialLinks } from "../data";
import { SectionId } from "./NavBar";

interface SocialRailProps {
  onNavigate?: (section: SectionId) => void;
}

export function SocialRail(_props: SocialRailProps) {
  return (
    <aside className="social-rail" aria-label="Quick social links">
      <div className="social-rail__inner">
        {socialLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${link.name}`}
            title={link.name}
          >
            <img
              src={link.icon}
              alt={link.name}
              className="social-icon"
              width={20}
              height={20}
            />
          </a>
        ))}
        <div className="social-rail__line" aria-hidden="true" />
      </div>
    </aside>
  );
}
