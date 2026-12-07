import { useState, useEffect, useRef } from "react";

/* ─── Motion preference hook ───────────────────────────────────────── */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}

/* ─── Scroll reveal wrapper ────────────────────────────────────────── */
function Reveal({ children, delay = 0, className = "", as: Tag = "div", ...props }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(() =>
    typeof window === "undefined" || typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    if (reduced || visible) return undefined;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, visible]);

  const isShown = reduced || visible;

  return (
    <Tag
      ref={ref}
      className={`reveal${isShown ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
      style={!reduced && delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...props}
    >
      {children}
    </Tag>
  );
}

/* ─── Icons & Brand Mark ───────────────────────────────────────────── */
function BrandMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="18" cy="18" r="18" fill="#000000" />
      <circle cx="18" cy="18" r="7.25" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M4.5 18H10.75M25.25 18H31.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="18" r="2" fill="#FFFFFF" />
    </svg>
  );
}

function ArrowUpRight({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowDown({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 5V19M12 19L6 13M12 19L18 13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ─── Content Data ─────────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: "Practice", href: "#practice" },
  { label: "Services", href: "#services" },
  { label: "Process",  href: "#process"  },
  { label: "About",    href: "#about"    },
];

const CREDENTIALS = [
  {
    name: "CPACC Certified",
    note: "IAAP Certified Professional in Accessibility Core Competencies",
  },
  {
    name: "DHS Section 508 Certified",
    note: "Department of Homeland Security Section 508 accessibility certification",
  },
  {
    name: "WCAG 2.2 AA",
    note: "Engineered to the recognized public-sector conformance standard",
  },
  {
    name: "VPAT 2.5 Authoring",
    note: "Hands-on Accessibility Conformance Reports built for procurement review",
  },
  {
    name: "ADA Title II & Section 508",
    note: "Audits and remediation aligned with federal, state, and municipal mandates",
  },
];

const SHOWCASE_CARDS = [
  {
    id: "showcase-compliance",
    serviceId: "compliance",
    eyebrow: "Section 508 Compliance",
    title: "Full audits, remediation plans, and VPAT documentation built to clear procurement",
    image: `${process.env.PUBLIC_URL}/images/audit-showcase.jpg`,
    alt: "Minimalist studio desk featuring a brushed aluminum laptop displaying a monochrome accessibility audit interface beside a matte black notebook and silver stylus",
    wide: true,
  },
  {
    id: "showcase-ux",
    serviceId: "ux",
    eyebrow: "Civic UX Design",
    title: "Plain-language, multilingual interfaces built for every public user",
    image: `${process.env.PUBLIC_URL}/images/civic-ux-showcase.jpg`,
    alt: "Two matte black smartphones resting on pale architectural stone plinths displaying a crisp light-mode civic service interface",
    wide: false,
  },
  {
    id: "showcase-strategy",
    serviceId: "strategy",
    eyebrow: "Digital Strategy & Team Training",
    title: "Public-sector modernization roadmaps and hands-on WCAG 2.2 workshops",
    image: `${process.env.PUBLIC_URL}/images/nyc-studio-showcase.jpg`,
    alt: "Sunlit New York City studio concrete table with a silver laptop, matte black ceramic cup, embossed specification cards, and drafting pen overlooking industrial loft windows",
    wide: false,
  },
];

const STATS = [
  { value: "14+",  label: "Years serving NYC and federal agencies" },
  { value: "100%", label: "VPAT acceptance rate on first submission" },
  { value: "60+",  label: "Government contracts delivered" },
];

const SERVICES = [
  {
    id: "compliance",
    index: "01",
    title: "Section 508 Compliance",
    description:
      "Full audits, remediation plans, and VPAT documentation ensuring your digital assets clear federal procurement review the first time.",
    deliverables: [
      "Comprehensive Section 508 & WCAG 2.2 audits",
      "Prioritized engineering remediation plans",
      "VPAT 2.5 & procurement review documentation",
    ],
  },
  {
    id: "ux",
    index: "02",
    title: "Civic UX Design",
    description:
      "Interfaces built for every public user, combining plain language, multilingual support, and research-backed architecture that earns trust at first click.",
    deliverables: [
      "Plain-language information architecture",
      "Multilingual & assistive-technology research",
      "Accessible design systems & prototyping",
    ],
  },
  {
    id: "strategy",
    index: "03",
    title: "Digital Strategy",
    description:
      "Technology roadmaps aligned with public-sector procurement standards, IT modernization initiatives, and OMB policy directives, executable by your existing team.",
    deliverables: [
      "Public-sector procurement & compliance alignment",
      "IT modernization & OMB policy roadmapping",
      "Agency-wide accessibility governance",
    ],
  },
  {
    id: "training",
    index: "04",
    title: "Team Training",
    description:
      "Hands-on WCAG 2.2 workshops for developers, designers, and content editors, delivered at your NYC or DC office, or remote.",
    deliverables: [
      "Developer & ARIA engineering workshops",
      "Screen reader & keyboard testing labs",
      "Editorial & document remediation playbooks",
    ],
  },
];

const STEPS = [
  {
    num: "01",
    title: "Discovery",
    body: "We audit your systems, contracts, and compliance gaps in a structured kickoff session.",
  },
  {
    num: "02",
    title: "Audit & Plan",
    body: "A detailed accessibility and UX audit produces a clear, prioritized remediation roadmap.",
  },
  {
    num: "03",
    title: "Build & Fix",
    body: "We work alongside your team or deliver independently, always with clean documentation.",
  },
  {
    num: "04",
    title: "Certify & Ship",
    body: "Final VPAT, test reports, and sign-off ready for your contracting officer's procurement file.",
  },
];

/* ─── Contact form submission (Web3Forms) ──────────────────────────── */
// Free access key from https://web3forms.com, tied to contact@ckaccessibility.com.
// Set REACT_APP_WEB3FORMS_KEY in Vercel -> Project -> Settings -> Environment Variables.
const WEB3FORMS_KEY = process.env.REACT_APP_WEB3FORMS_KEY;

function useContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error | invalid
  const [message, setMessage] = useState("");
  const statusRef = useRef(null);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(":invalid");
      setStatus("invalid");
      setMessage("Please fill in your name, a valid email address, and a message.");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (!WEB3FORMS_KEY) {
      setStatus("error");
      setMessage("The contact form isn't configured yet. Please email contact@ckaccessibility.com directly.");
      if (statusRef.current) statusRef.current.focus();
      return;
    }

    setStatus("sending");
    setMessage("Sending your message...");
    const data = new FormData(form);
    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", `New inquiry from ${data.get("name")} (ckaccessibility.com)`);
    data.append("from_name", "CK Accessibility website");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || "Send failed");
      form.reset();
      setStatus("sent");
      setMessage("Thank you. Your message was sent, and we will be in touch within one business day.");
    } catch {
      setStatus("error");
      setMessage("Sorry, your message couldn't be sent. Please try again or email contact@ckaccessibility.com.");
    }

    if (statusRef.current) statusRef.current.focus();
  }

  return { status, message, statusRef, onSubmit };
}

/* ─── Main Application ─────────────────────────────────────────────── */
export default function App() {
  const contact = useContactForm();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openServiceId, setOpenServiceId] = useState("compliance");

  const menuRef = useRef(null);
  const hamburgerRef = useRef(null);
  const drawerCloseRef = useRef(null);
  const wasMenuOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      if (drawerCloseRef.current) drawerCloseRef.current.focus();
    } else {
      document.body.style.overflow = "";
      if (wasMenuOpenRef.current && hamburgerRef.current) {
        hamburgerRef.current.focus();
      }
    }
    wasMenuOpenRef.current = menuOpen;
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const toggleService = (id) => {
    setOpenServiceId((current) => (current === id ? null : id));
  };

  const handleShowcaseSelect = (serviceId) => {
    setOpenServiceId(serviceId);
    const target = document.getElementById(`service-trigger-${serviceId}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const featuredCard = SHOWCASE_CARDS[0];
  const secondaryCards = SHOWCASE_CARDS.slice(1);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`mobile-overlay${menuOpen ? " open" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Mobile Navigation Drawer */}
      <div
        ref={menuRef}
        id="mobile-nav"
        className={`mobile-drawer${menuOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
      >
        <div className="drawer-header">
          <a
            href="#main-content"
            className="brand-lockup"
            onClick={closeMenu}
            aria-label="CK Accessibility home"
          >
            <BrandMark />
            <span className="brand-wordmark">
              <span className="brand-wordmark-top">CK</span>
              <span className="brand-wordmark-main">Accessibility</span>
            </span>
          </a>
          <button
            ref={drawerCloseRef}
            type="button"
            className="drawer-close"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="drawer-nav" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              <span>{link.label}</span>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </nav>

        <div className="drawer-footer">
          <a
            href="#contact"
            className="pill-btn pill-btn--primary"
            onClick={closeMenu}
          >
            <span>Let&apos;s Talk</span>
            <span className="arrow-icon">
              <ArrowUpRight />
            </span>
          </a>
        </div>
      </div>

      {/* Header */}
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`} role="banner">
        <div className="container">
          <nav className="nav-bar" aria-label="Main navigation">
            <a href="#main-content" className="brand-lockup" aria-label="CK Accessibility home">
              <BrandMark />
              <span className="brand-wordmark">
                <span className="brand-wordmark-top">CK</span>
                <span className="brand-wordmark-main">Accessibility</span>
              </span>
            </a>

            {/* role="list" restores list semantics in Safari/VoiceOver when list-style is none */}
            {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
            <ul className="nav-links" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="nav-link">
                    <span className="nav-link-inner">
                      <span className="nav-link-text">{link.label}</span>
                      <span className="nav-link-text nav-link-clone" aria-hidden="true">
                        {link.label}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-actions">
              <a
                id="nav-cta"
                href="#contact"
                className="pill-btn pill-btn--primary pill-btn--nav nav-desktop-cta"
              >
                Let&apos;s Talk
              </a>
              <button
                ref={hamburgerRef}
                id="nav-menu-toggle"
                type="button"
                className="hamburger"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span aria-hidden="true" />
                <span aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex="-1">
        {/* ── 1. HERO ── */}
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="container">
            <div className="hero-content">
              <h1 id="hero-heading" className="hero-title">
                Government tech that includes everyone.
              </h1>
              <p className="hero-subtitle">
                A New York consultancy specializing in Section 508 compliance, civic UX, and
                digital strategy for public-sector agencies. Built to serve every constituent
                without exception.
              </p>
              <div className="hero-actions">
                <a id="hero-cta-primary" href="#contact" className="pill-btn pill-btn--primary">
                  <span>Get in touch</span>
                  <span className="arrow-icon">
                    <ArrowUpRight />
                  </span>
                </a>
                <a id="hero-cta-secondary" href="#services" className="pill-btn pill-btn--secondary">
                  <span>Explore our services</span>
                  <span className="arrow-icon">
                    <ArrowUpRight />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. CREDENTIALS TRUST STRIP ── */}
        <section className="trust-strip" aria-label="Certifications and public-sector qualifications">
          <div className="container">
            {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
            <ul className="trust-strip-list" role="list">
              {CREDENTIALS.map((cred) => (
                <li key={cred.name} className="trust-strip-item">
                  <span className="trust-dot" aria-hidden="true" />
                  <span>{cred.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 3. PRACTICE SHOWCASE GRID (1 + 2 Rounded Studio Cards) ── */}
        <section id="practice" className="showcase-section" aria-label="Core practice areas">
          <div className="container">
            <div className="showcase-stack">
              <Reveal className="showcase-card">
                <button
                  id={featuredCard.id}
                  type="button"
                  className="showcase-card-trigger"
                  onClick={() => handleShowcaseSelect(featuredCard.serviceId)}
                >
                  <div className="showcase-media showcase-media--wide">
                    <img
                      src={featuredCard.image}
                      alt={featuredCard.alt}
                      loading="eager"
                    />
                    <span className="showcase-corner-badge" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                  <div className="showcase-meta">
                    <p className="showcase-eyebrow">{featuredCard.eyebrow}</p>
                    <h2 className="showcase-title">{featuredCard.title}</h2>
                  </div>
                </button>
              </Reveal>

              <div className="showcase-row-two">
                {secondaryCards.map((card, index) => (
                  <Reveal key={card.id} delay={index * 90} className="showcase-card">
                    <button
                      id={card.id}
                      type="button"
                      className="showcase-card-trigger"
                      onClick={() => handleShowcaseSelect(card.serviceId)}
                    >
                      <div className="showcase-media showcase-media--standard">
                        <img
                          src={card.image}
                          alt={card.alt}
                          loading="lazy"
                        />
                        <span className="showcase-corner-badge" aria-hidden="true">
                          <ArrowUpRight size={18} />
                        </span>
                      </div>
                      <div className="showcase-meta">
                        <p className="showcase-eyebrow">{card.eyebrow}</p>
                        <h2 className="showcase-title">{card.title}</h2>
                      </div>
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. EDITORIAL STATEMENT & PUBLIC-SECTOR TRACK RECORD ── */}
        <section className="editorial-section" aria-labelledby="impact-heading">
          <div className="container">
            <Reveal className="editorial-band">
              <p className="editorial-label">Compliance-First</p>
              <h2 id="impact-heading" className="editorial-statement">
                Every engagement is scoped to pass procurement review and serve real people.
              </h2>
              <div className="editorial-cta">
                <a href="#process" className="pill-btn pill-btn--secondary">
                  <span>Our Process</span>
                  <span className="arrow-icon">
                    <ArrowUpRight />
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <dl className="stats-grid" aria-label="Key public-sector metrics">
                {STATS.map((stat) => (
                  <div key={stat.label} className="stat-card">
                    <dt className="stat-label">{stat.label}</dt>
                    <dd className="stat-value">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* ── 5. SERVICES ACCORDION (Studio Frontier Signature) ── */}
        <section id="services" className="services-section" aria-labelledby="services-heading">
          <div className="container">
            <h2 id="services-heading" className="section-eyebrow-plain">
              Services
            </h2>

            <div className="accordion-list">
              {SERVICES.map((service) => {
                const isOpen = openServiceId === service.id;
                const triggerId = `service-trigger-${service.id}`;
                const panelId = `service-panel-${service.id}`;

                return (
                  <div key={service.id} className="accordion-item">
                    <h3 className="accordion-heading">
                      <button
                        id={triggerId}
                        type="button"
                        className="accordion-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleService(service.id)}
                      >
                        <span className="accordion-title-wrap">
                          <span className="accordion-index" aria-hidden="true">
                            {service.index}
                          </span>
                          <span className="accordion-title">{service.title}</span>
                        </span>
                        <span className="accordion-arrow" aria-hidden="true">
                          <ArrowDown />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={`accordion-panel-wrap${isOpen ? " is-open" : ""}`}
                      aria-hidden={!isOpen}
                    >
                      <div className="accordion-panel-inner">
                        <div className="accordion-body">
                          {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
                          <ul className="accordion-deliverables" role="list">
                            {service.deliverables.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          <p className="accordion-description">{service.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 6. HOW WE WORK (4-Phase Process) ── */}
        <section id="process" className="process-section" aria-labelledby="process-heading">
          <div className="container">
            <Reveal className="editorial-band">
              <p className="editorial-label">How We Work</p>
              <h2 id="process-heading" className="editorial-statement">
                A clear path to compliant delivery. Four structured phases, no ambiguity.
              </h2>
              <div className="editorial-cta">
                <a href="#contact" className="pill-btn pill-btn--secondary">
                  <span>Start a project</span>
                  <span className="arrow-icon">
                    <ArrowUpRight />
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={80}>
              {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
              <ol className="process-grid" role="list" aria-label="Four-step engagement process">
                {STEPS.map((step) => (
                  <li key={step.num} className="process-step">
                    <span className="process-num" aria-hidden="true">
                      {step.num}
                    </span>
                    <h3 className="process-step-title">{step.title}</h3>
                    <p className="process-step-body">{step.body}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* ── 7. OUR STORY / ABOUT US ── */}
        <section id="about" className="about-section" aria-labelledby="about-heading">
          <div className="container">
            <Reveal className="editorial-band">
              <p className="editorial-label">Our Story</p>
              <blockquote className="editorial-statement">
                Accessibility isn&apos;t a feature you add at the end. It&apos;s the foundation
                every durable government system is built on.
              </blockquote>
              <div className="editorial-cta">
                <a href="#contact" className="pill-btn pill-btn--secondary">
                  <span>Work with us</span>
                  <span className="arrow-icon">
                    <ArrowUpRight />
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={80} className="about-detail-grid">
              <div>
                <h2 id="about-heading" className="about-subheading">
                  Built for the public sector
                </h2>
                <p className="about-copy">
                  Founded in New York City, CK Accessibility has spent over a decade embedded in
                  city agencies, federal bureaus, and nonprofit partners. We know how procurement
                  works, how IT modernization stalls, and how to move projects through approval
                  chains without losing design integrity.
                </p>
                <p className="about-copy">
                  Our principal holds IAAP CPACC and DHS Section 508 certifications, with hands-on
                  experience authoring VPATs and guiding teams through public-sector accessibility
                  audits, remediation, and procurement review.
                </p>
              </div>

              <div className="credentials-card">
                <h3 className="credentials-card-title">Credentials &amp; Standards</h3>
                {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
                <ul className="credentials-list" role="list">
                  {CREDENTIALS.map((cred) => (
                    <li key={cred.name} className="credentials-row">
                      <span className="credentials-name">{cred.name}</span>
                      <span className="credentials-note">{cred.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── 8. CONTACT FORM ── */}
        <section id="contact" className="contact-section" aria-labelledby="contact-heading">
          <div className="container">
            <div className="contact-grid">
              <Reveal>
                <p className="section-eyebrow-plain">Let&apos;s Talk</p>
                <h2 id="contact-heading" className="contact-heading">
                  Ready to build accessible civic technology?
                </h2>
                <p className="contact-lead">
                  Tell us about your agency&apos;s needs and we will respond within one business
                  day with a proposed engagement structure and no obligation.
                </p>
                <address style={{ fontStyle: "normal" }}>
                  {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
                  <ul className="contact-meta-list" role="list" aria-label="Direct contact details">
                    <li>
                      <span className="contact-meta-label">Reach us at</span>
                      <a href="mailto:contact@ckaccessibility.com" className="contact-meta-link">
                        <span>contact@ckaccessibility.com</span>
                        <ArrowUpRight size={15} />
                      </a>
                    </li>
                    <li>
                      <span className="contact-meta-label">Location</span>
                      <span className="contact-meta-value">New York, NY 11101</span>
                    </li>
                  </ul>
                </address>
              </Reveal>

              <Reveal delay={90} className="contact-form-panel">
                <form
                  id="contact-form"
                  noValidate
                  aria-label="Contact form, fields marked with an asterisk are required"
                  onSubmit={contact.onSubmit}
                  aria-describedby="form-status"
                >
                  {/* Honeypot field catches automated bots without affecting assistive tech */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hp-field"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="f-name" className="form-label">
                        Full Name <span className="form-req" aria-label="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="f-name"
                        name="name"
                        className="form-input"
                        autoComplete="name"
                        required
                        aria-required="true"
                        placeholder="Jane Smith"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="f-email" className="form-label">
                        Email <span className="form-req" aria-label="required">*</span>
                      </label>
                      <input
                        type="email"
                        id="f-email"
                        name="email"
                        className="form-input"
                        autoComplete="email"
                        required
                        aria-required="true"
                        placeholder="jane@agency.gov"
                      />
                    </div>

                    <div className="form-group form-group--full">
                      <label htmlFor="f-agency" className="form-label">
                        Agency / Organization
                      </label>
                      <input
                        type="text"
                        id="f-agency"
                        name="agency"
                        className="form-input"
                        autoComplete="organization"
                        placeholder="NYC Department of..."
                      />
                    </div>

                    <div className="form-group form-group--full">
                      <label htmlFor="f-service" className="form-label">
                        Primary Interest
                      </label>
                      <div className="select-wrap">
                        <select id="f-service" name="service" className="form-select">
                          <option value="">Select a service...</option>
                          <option value="508">Section 508 Compliance</option>
                          <option value="ux">Civic UX Design</option>
                          <option value="strategy">Digital Strategy</option>
                          <option value="training">Team Training</option>
                          <option value="other">Other / Not sure yet</option>
                        </select>
                        <span className="select-chevron" aria-hidden="true">
                          <ChevronDown />
                        </span>
                      </div>
                    </div>

                    <div className="form-group form-group--full">
                      <label htmlFor="f-message" className="form-label">
                        Message <span className="form-req" aria-label="required">*</span>
                      </label>
                      <textarea
                        id="f-message"
                        name="message"
                        className="form-textarea"
                        required
                        aria-required="true"
                        placeholder="Briefly describe your project or timeline..."
                      />
                    </div>
                  </div>

                  <div className="form-submit-row">
                    <button
                      id="contact-submit"
                      type="submit"
                      className="pill-btn pill-btn--primary form-submit-btn"
                      disabled={contact.status === "sending"}
                      aria-disabled={contact.status === "sending"}
                    >
                      <span>{contact.status === "sending" ? "Sending..." : "Send Message"}</span>
                      <span className="arrow-icon">
                        <ArrowUpRight />
                      </span>
                    </button>
                  </div>

                  <p
                    id="form-status"
                    ref={contact.statusRef}
                    tabIndex={-1}
                    role={contact.status === "error" || contact.status === "invalid" ? "alert" : "status"}
                    className={`form-status form-status--${contact.status}`}
                  >
                    {contact.message}
                  </p>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ── 9. FULL-BLEED PURE BLACK FOOTER ── */}
      <footer className="site-footer" role="contentinfo">
        <div className="container">
          <div className="footer-top">
            <div>
              <h2 className="footer-cta-heading">Have a project in mind?</h2>
              <div className="footer-cta-action">
                <a
                  id="footer-cta"
                  href="#contact"
                  className="pill-btn pill-btn--light"
                  onClick={() => {
                    const nameInput = document.getElementById("f-name");
                    if (nameInput) {
                      window.setTimeout(() => nameInput.focus(), 450);
                    }
                  }}
                >
                  <span>Get in touch</span>
                  <span className="arrow-icon">
                    <ArrowUpRight />
                  </span>
                </a>
              </div>
            </div>

            <div className="footer-columns">
              <div>
                <h3 className="footer-col-title">Address</h3>
                <p className="footer-col-text">
                  New York, NY 11101
                  <br />
                  NYC &amp; Federal Public Sector
                </p>
              </div>
              <div>
                <h3 className="footer-col-title">Reach us at</h3>
                <a href="mailto:contact@ckaccessibility.com" className="footer-email-link">
                  <span>contact@ckaccessibility.com</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} &middot; CK Accessibility LLC</p>
            <div className="footer-bottom-links">
              <span>
                Built to{" "}
                <a
                  href="https://www.w3.org/WAI/WCAG22/quickref/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WCAG 2.2 AA
                </a>{" "}
                standards
              </span>
              <span aria-hidden="true">&middot;</span>
              <span>Section 508 compliant</span>
              <span aria-hidden="true">&middot;</span>
              <a href="#main-content">Back to top</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
