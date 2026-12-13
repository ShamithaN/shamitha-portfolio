import {
  ArrowUpRight,
  Brain,
  CheckCircle2,
  Code2,
  Globe2,
  Smartphone,
} from "lucide-react";
import { capabilities, futureStack, processSteps } from "../data";

const capabilityIcons = {
  "product-interfaces": Code2,
  "mobile-products": Smartphone,
  "data-ai": Brain,
  "interactive-web": Globe2,
};

export function CapabilitiesPage() {
  return (
    <section
      id="capabilities"
      className="page-section capabilities-section"
      aria-label="Capabilities and future stack"
    >
      <div className="capabilities-intro">
        <div>
          <p className="section-kicker">01 · What I build next</p>
          <h2 className="title-text">Capabilities for the next product.</h2>
        </div>
        <div className="capabilities-intro__copy">
          <span className="capabilities-intro__signal">
            <span aria-hidden="true" />
            Designing with momentum
          </span>
          <p>
            A flexible toolkit for teams that want clear interfaces today and
            a foundation that can keep evolving tomorrow.
          </p>
        </div>
      </div>

      <div className="capability-grid">
        {capabilities.map((item, index) => {
          const Icon = capabilityIcons[item.id as keyof typeof capabilityIcons];

          return (
            <article className="capability-card" key={item.id}>
              <div className="capability-card__topline">
                <span className="capability-card__number">0{index + 1}</span>
                <span className="capability-card__icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
              </div>
              <p className="capability-card__eyebrow">{item.eyebrow}</p>
              <h3>{item.title}</h3>
              <p className="capability-card__description">{item.description}</p>
              <div className="capability-card__tags" aria-label="Technologies">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      <div className="future-stack-panel">
        <div className="future-stack-panel__header">
          <div>
            <p className="section-kicker">Future-ready by design</p>
            <h3>Tools change. Good product thinking compounds.</h3>
          </div>
          <span className="future-stack-status">
            <CheckCircle2 size={16} />
            Building in public
          </span>
        </div>

        <div className="future-stack-grid">
          {futureStack.map((item) => (
            <article className="future-stack-card" key={item.name}>
              <div className="future-stack-card__heading">
                <span>{item.category}</span>
                <strong>{item.name}</strong>
              </div>
              <p>{item.description}</p>
              <span
                className={`future-stack-card__status future-stack-card__status--${
                  item.status === "Building with" ? "active" : "next"
                }`}
              >
                {item.status}
              </span>
            </article>
          ))}
        </div>

        <div className="capabilities-footer">
          <span>Small releases. Strong foundations. Better experiences.</span>
          <a className="capabilities-cta" href="#projects">
            See the work <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="process-band">
        <div className="process-band__intro">
          <p className="section-kicker">A dependable way to ship</p>
          <h3>From first question to confident release.</h3>
          <p>
            The work stays collaborative, practical, and grounded in the
            people who will actually use what we make.
          </p>
        </div>
        <div className="process-steps">
          {processSteps.map((step) => (
            <article className="process-step" key={step.number}>
              <span>{step.number}</span>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
