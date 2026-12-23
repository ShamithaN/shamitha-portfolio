import { FormEvent, MouseEvent, useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { profile, socialLinks } from "../data";

function SpotlightField({ children }: { children: React.ReactNode }) {
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      className="spotlight-wrap"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setPos((p) => ({ ...p, active: true }))}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      style={{
        background: `radial-gradient(${
          pos.active ? "110px" : "0px"
        } circle at ${pos.x}px ${pos.y}px, hsl(var(--primary)), transparent 80%)`,
      }}
    >
      {children}
    </div>
  );
}

export function ContactPage() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [sentNotice, setSentNotice] = useState("");
  const [liveError, setLiveError] = useState("");
  const [copiedGithub, setCopiedGithub] = useState(false);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const controls = form.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement
    >("input, textarea");

    controls.forEach((el) => {
      if (!el.hasAttribute("aria-invalid")) {
        el.setAttribute("aria-invalid", "false");
      }
    });

    const syncControl = (
      el: HTMLInputElement | HTMLTextAreaElement,
      announce: boolean
    ) => {
      const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
      const invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : !el.validity.valid;

      if (!supportsUserInvalid) {
        el.classList.toggle("user-invalid-fallback", !el.validity.valid);
      }

      el.setAttribute("aria-invalid", invalid ? "true" : "false");
      const errId = el.dataset.error;
      if (errId) {
        if (invalid) {
          el.setAttribute("aria-describedby", errId);
          if (announce) {
            const errNode = document.getElementById(errId);
            if (errNode) setLiveError(errNode.textContent || "");
          }
        } else {
          el.removeAttribute("aria-describedby");
          setLiveError("");
        }
      }
    };

    const onBlur = (e: Event) => {
      const target = e.target as HTMLInputElement | HTMLTextAreaElement;
      if (target?.matches?.("input, textarea")) syncControl(target, true);
    };

    const onInput = (e: Event) => {
      const target = e.target as HTMLInputElement | HTMLTextAreaElement;
      if (
        target?.matches?.("input, textarea") &&
        target.getAttribute("aria-invalid") === "true"
      ) {
        syncControl(target, false);
      }
    };

    const onInvalid = (e: Event) => {
      const target = e.target as HTMLInputElement | HTMLTextAreaElement;
      if (target?.matches?.("input, textarea")) syncControl(target, false);
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  const handleCopyGithub = async () => {
    try {
      await navigator.clipboard.writeText(profile.github);
      setCopiedGithub(true);
      window.setTimeout(() => setCopiedGithub(false), 2200);
    } catch {
      // clipboard fallback ignored
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    const data = new FormData(form);
    const firstName = String(data.get("firstname") || "").trim();
    const lastName = String(data.get("lastname") || "").trim();
    const senderEmail = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = "Portfolio contact form message";
    const body = [
      `Name: ${firstName} ${lastName}`,
      `Email: ${senderEmail}`,
      "",
      message,
    ].join("\n");
    const mailto = new URLSearchParams({ subject, body });

    setSentNotice(
      "Your email app should open with the message ready. Review and send it there."
    );
    window.location.href = `mailto:${profile.email}?${mailto.toString()}`;
  };

  return (
    <section id="contact" className="page-section" aria-label="Get in Touch">
      <p className="section-kicker">04 · Let&apos;s Collaborate</p>
      <div className="section-header-row">
        <h2 className="title-text">Get in Touch</h2>
      </div>

      <div className="contact-layout">
        <div className="contact-left">
          <div>
            <span className="availability-pill">
              <span className="availability-dot" aria-hidden="true" />
              Currently available for new roles
            </span>
          </div>
          <p className="contact-copy">
            I&apos;m open to software engineering opportunities and thoughtful
            product collaborations. If you&apos;re building for web, mobile, or
            data, I&apos;d be glad to hear what your team is working on.
          </p>

          <div className="contact-chips">
            <a href={`mailto:${profile.email}`} className="contact-chip">
              <Mail size={18} aria-hidden="true" />
              <span>Email me</span>
            </a>
            {socialLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-chip"
              >
                <img src={item.icon} alt="" width={22} height={22} />
                <span>{item.name}</span>
              </a>
            ))}
            <button
              type="button"
              className="contact-chip"
              onClick={handleCopyGithub}
            >
              {copiedGithub ? <Check size={18} /> : <Copy size={18} />}
              <span>{copiedGithub ? "Copied GitHub URL!" : "Copy GitHub URL"}</span>
            </button>
          </div>
        </div>

        <div className="contact-right">
          <div className="contact-card">
            <h3>Send me a message</h3>
            <p className="contact-card__sub">
              Share a little about the role, project, or idea you have in mind.
            </p>

            <form
              ref={formRef}
              className="contact-form"
              onSubmit={handleSubmit}
              aria-label="Contact Shamitha Nimantha"
            >
              <div className="visually-hidden" aria-live="polite">
                {liveError}
              </div>

              <div className="contact-form__row">
                <div className="field-group">
                  <label htmlFor="firstname">First Name</label>
                  <SpotlightField>
                    <input
                      id="firstname"
                      name="firstname"
                      type="text"
                      className="field-input"
                      placeholder="John"
                      autoComplete="given-name"
                      data-error="firstname-error"
                      required
                    />
                  </SpotlightField>
                  <span id="firstname-error" className="field-error">
                    Please enter your first name.
                  </span>
                </div>

                <div className="field-group">
                  <label htmlFor="lastname">Last Name</label>
                  <SpotlightField>
                    <input
                      id="lastname"
                      name="lastname"
                      type="text"
                      className="field-input"
                      placeholder="Doe"
                      autoComplete="family-name"
                      data-error="lastname-error"
                      required
                    />
                  </SpotlightField>
                  <span id="lastname-error" className="field-error">
                    Please enter your last name.
                  </span>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="email">Email Address</label>
                <SpotlightField>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="field-input"
                    placeholder="johndoe@example.com"
                    autoComplete="email"
                    data-error="email-error"
                    required
                  />
                </SpotlightField>
                <span id="email-error" className="field-error">
                  Please enter a valid email address.
                </span>
              </div>

              <div className="field-group">
                <label htmlFor="message">Message</label>
                <SpotlightField>
                  <textarea
                    id="message"
                    name="message"
                    className="field-textarea"
                    placeholder="Your message here..."
                    maxLength={500}
                    data-error="message-error"
                    required
                  />
                </SpotlightField>
                <span id="message-error" className="field-error">
                  Please enter a message before sending.
                </span>
              </div>

              <button type="submit" className="submit-glow-btn">
                Send Message →
                <span className="submit-glow-btn__line" aria-hidden="true" />
              </button>

              {sentNotice && (
                <p className="submit-status" role="status">
                  {sentNotice} If it doesn&apos;t open, email{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
