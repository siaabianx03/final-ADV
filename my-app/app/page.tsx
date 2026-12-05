"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

// Your info
const GITHUB_URL = "https://github.com/siaabianx03";
const EMAIL = "sophiabianca.licayan@hcdc.edu.ph";
const MAX_MESSAGE = 500;

type Theme = "dark" | "light";

type ProjectImage = { src: string; alt: string; caption: string };

type Project = {
  title: string;
  kind: string;
  description: string;
  features: string[];
  tags: string[];
  url: string;
  linkLabel?: string; // optional button text
  images?: ProjectImage[];
  note?: string;
};

// Menu links (href must match a section id below)
const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#resume", label: "Resume" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

// About photos (files are in the public folder)
const aboutPhotos = [
  { src: "/sopia.jpg", alt: "Sopia Pics 1" },
  { src: "/hopia.jpg", alt: "Sopia Pics 2" },
  { src: "/piyaya.jpg", alt: "Sopia Pics 3" },
];

// Small boxes under the About text
const facts = [
  { title: "Location", text: "Davao City, Philippines" },
  { title: "Studying", text: "BS Information Technology" },
  { title: "Interests", text: "Gaming, web design, new tech" },
  { title: "Status", text: "Open to internships" },
];

// Service cards
const services = [
  {
    title: "UI & Web Design",
    description: "Layouts and interfaces that are easy to read and easy to use.",
  },
  {
    title: "Figma Design",
    description:
      "Mockups and prototypes in Figma, planned before any code is written.",
  },
  {
    title: "Website Updates & Fixes",
    description:
      "Layout bugs, content changes, and small improvements to existing sites.",
  },
  {
    title: "GitHub Project Setup",
    description:
      "Organizing code, writing clear READMEs, and basic version control.",
  },
];

const softSkills = [
  "Quick learner",
  "Problem solving",
  "Teamwork",
  "Attention to detail",
  "Time management",
];

const languages = ["English", "Filipino"];

// Projects: copy one { ... } block to add a new project
// "url" is where the card link opens (GitHub or Figma)
const projects: Project[] = [
  {
    title: "GrandRise Estates",
    kind: "Website",
    description:
      "A real estate website that showcases houses, properties, company information, and contact details.",
    features: [
      "Showcase of houses and properties",
      "Company information section",
      "Contact details for inquiries",
    ],
    tags: ["HTML", "JavaScript", "CSS"],
    url: "https://github.com/siaabianx03/Business-Website.git",
    images: [
      {
        src: "/grandrise-1.jpg",
        alt: "GrandRise Estates home page",
        caption: "Home page: featured houses and properties up front.",
      },
    ],
    note: "Built with plain HTML, CSS, and JavaScript.",
  },
  {
    title: "Music Organizer",
    kind: "Desktop App",
    description:
      "A Java desktop application that allows users to manage their music collection and organize songs into playlists.",
    features: [
      "Manage a music collection",
      "Organize songs into playlists",
      "Desktop interface built with Java",
    ],
    tags: ["Java"],
    url: "https://github.com/siaabianx03/GUI-Final-Licayan.git",
    images: [
      {
        src: "/music-1.jpg",
        alt: "Music Organizer main window",
        caption: "Main window: the full music collection in one list.",
      },
    ],
    note: "My Java GUI final project.",
  },
  {
    title: "Figma Design",
    kind: "UI Design",
    description:
      "A Figma UI design for an online fashion store with a modern layout, product pages, shopping cart, checkout, and stylish visuals.",
    features: [
      "Designed in Figma",
      "Product and shopping screens",
      "Clean, consistent visual style",
    ],
    tags: ["Figma", "UI Design"],
    url: "https://www.figma.com/design/ovXIV9zCebyYMyzvW32CU2/Shein?node-id=0-1&t=fKB3fQlYoB3si8dZ-1",
    linkLabel: "View on Figma",
    images: [
      {
        src: "/shein-1.jpg",
        alt: "Shein home screen design",
        caption: "Home screen: I kept the layout simple so products stand out.",
      },
    ],
    note: "My first full store design in Figma. I learned a lot about spacing and consistency.",
  },
];

// Sparkles: x and y are % of the screen, size is in pixels
// moves: true = this star floats and twinkles. Leave it out and the star stays still.
// Keep only a few stars with moves: true so the page stays smooth.
const sparkles = [
  { x: 12, y: 6, size: 46, delay: 0, moves: true },
  { x: 18, y: 11, size: 24, delay: 1.2 },
  { x: 82, y: 9, size: 54, delay: 0.6 },
  { x: 90, y: 17, size: 26, delay: 2 },
  { x: 7, y: 44, size: 28, delay: 1.6 },
  { x: 93, y: 48, size: 40, delay: 0.3, moves: true },
  { x: 14, y: 76, size: 48, delay: 2.4, moves: true },
  { x: 86, y: 80, size: 30, delay: 1 },
  { x: 72, y: 31, size: 20, delay: 1.8 },
  { x: 30, y: 90, size: 22, delay: 0.8 },
];

export default function Home() {
  // Values that change while the page is open
  const [theme, setTheme] = useState<Theme>("dark");
  const [status, setStatus] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);
  const [msgLength, setMsgLength] = useState(0);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Load the saved theme (or the device's theme)
  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    const initial: Theme =
      saved ??
      (window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark");
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  // Fade in sections when they scroll into view
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Escape key closes the menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Timeline: fill the line and light up circles while scrolling (up or down)
  useEffect(() => {
    const timeline = document.querySelector<HTMLElement>(".timeline");
    if (!timeline) return;

    const update = () => {
      const trigger = window.innerHeight * 0.7; // circles light up above 70% of the screen
      const rect = timeline.getBoundingClientRect();
      const progress = Math.min(
        Math.max((trigger - rect.top) / rect.height, 0),
        1
      );
      timeline.style.setProperty("--progress", String(progress));

      // adds "passed" when the item is above the line, removes it when you scroll back up
      timeline.querySelectorAll<HTMLElement>(".resume-item").forEach((item) => {
        item.classList.toggle(
          "passed",
          item.getBoundingClientRect().top < trigger
        );
      });
    };

    update();
    const interval = setInterval(update, 200); // backup check
    // "capture: true" also catches scrolling inside other containers
    window.addEventListener("scroll", update, { passive: true, capture: true });
    window.addEventListener("resize", update);

    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Switch dark/light and remember it
  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  // Copy email to clipboard
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus({
        type: "error",
        text: "Couldn't copy. Please copy the email manually.",
      });
    }
  };

  // Contact form: check the inputs, then open the visitor's email app
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const mobile = String(data.get("mobile") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    // PH mobile format: 09xxxxxxxxx or +639xxxxxxxxx
    const cleanMobile = mobile.replace(/[\s-]/g, "");
    if (name.length < 2) {
      setStatus({ type: "error", text: "Please enter your full name." });
      return;
    }
    if (!/^(09|\+639)\d{9}$/.test(cleanMobile)) {
      setStatus({
        type: "error",
        text: "Enter a valid PH mobile number (e.g. 09123456789).",
      });
      return;
    }
    if (message.length < 10) {
      setStatus({
        type: "error",
        text: "Your message should be at least 10 characters.",
      });
      return;
    }

    // The message arrives in your inbox through a mailto link
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `${message}\n\n---\nName: ${name}\nMobile: ${mobile}\nEmail: ${email}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setStatus({
      type: "success",
      text: "Opening your email app… thanks for reaching out!",
    });
    form.reset();
    setMsgLength(0);
  };

  return (
    <>
      {/* Small dot stars */}
      <div className="dots" aria-hidden="true" />

      {/* Sparkle stars in the background */}
      <div className="sparkles" aria-hidden="true">
        {sparkles.map((s, i) => (
          <svg
            key={i}
            className={s.moves ? "moves" : undefined}
            viewBox="0 0 100 100"
            width={s.size}
            height={s.size}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              animationDelay: `${s.delay}s`,
            }}
          >
            <path d="M50 4 C57 36 64 43 96 50 C64 57 57 64 50 96 C43 64 36 57 4 50 C36 43 43 36 50 4 Z" />
          </svg>
        ))}
      </div>

      {/* Navigation bar */}
      <nav className="navbar">
        <a href="#home" className="logo" onClick={() => setMenuOpen(false)}>
          <strong>Sophia Bianca</strong>
          <span>Web Developer</span>
        </a>

        <ul id="nav-menu" className={`nav-links${menuOpen ? " open" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
          {/* Hamburger button (phones only) */}
          <button
            type="button"
            className={`menu-btn${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="home-section">
        <div className="hero-content">
          <p>Hello, I&apos;m</p>
          <h1>Sophia Bianca Licayan</h1>
          <h2>Web Developer &amp; Designer</h2>
          <p className="intro">
            I build simple, clean websites with <code>HTML</code>,{" "}
            <code>CSS</code>, <code>JavaScript</code> and <code>Figma</code>.
            Passionate about learning and creating.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn secondary-btn">
              View work &rarr;
            </a>
            <a href="#resume" className="btn secondary-btn">
              View resume
            </a>
            <a href="#contact" className="btn primary-btn">
              Contact me
            </a>
          </div>
        </div>

        {/* Profile photo: replace public/sbl.jpg to change it */}
        <div className="hero-image">
          <span className="badge">Open to internships</span>
          <div className="circle-frame">
            <img src="/sbl.jpg" alt="Sophia Bianca Licayan" />
          </div>
        </div>
      </section>

      {/* About (class "reveal" = fades in on scroll) */}
      <section id="about" className="about-section">
        <h2 className="reveal">About Me</h2>
        <div className="about-content">
          <div className="about-photos reveal">
            {aboutPhotos.map((photo) => (
              <div className="about-photo" key={photo.src}>
                <img src={photo.src} alt={photo.alt} />
              </div>
            ))}
          </div>

          <p className="reveal">
            Hi! I&apos;m Sophia Bianca Licayan, a student and aspiring BSIT
            graduate at Holy Cross of Davao College. I love gaming and learning
            new technologies. I work with HTML, CSS, JavaScript, and Figma, and
            I&apos;m currently exploring more about web development and design.
          </p>
          <p className="reveal">
            My goal is to build projects that are simple, user-friendly, and
            helpful. I believe in learning by doing and continuously improving
            my skills.
          </p>

          <div className="about-facts">
            {facts.map((fact) => (
              <div className="fact resume-box card reveal" key={fact.title}>
                <h4>{fact.title}</h4>
                <p>{fact.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="services-section">
        <h2 className="reveal">Services</h2>
        <p className="subtitle reveal">
          Ways I can help with your next website or project
        </p>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card card reveal" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Resume */}
      <section id="resume" className="resume-section">
        <h2 className="reveal">My Resume</h2>
        <p className="subtitle reveal">
          A quick look at my education, skills, and experience
        </p>

        <div className="resume-content">
          <div className="resume-box resume-summary reveal">
            <h3>Profile Summary</h3>
            <p>
              Motivated BSIT student with hands-on practice in front-end web
              development and UI design. Comfortable building responsive pages
              with HTML, CSS, and JavaScript, and designing interfaces in Figma.
              Eager to grow into full web applications. A fast learner who
              enjoys turning ideas into clean, usable interfaces.
            </p>
          </div>

          <div className="resume-columns">
            <div className="resume-box reveal">
              <h3>Education</h3>
              <div className="timeline">
                <div className="resume-item">
                  <h4>BS in Information Technology (BSIT)</h4>
                  <p>Holy Cross of Davao College (HCDC)</p>
                  <p className="meta">2025 - Present | Second Year</p>
                  <ul>
                    <li>
                      Coursework in programming, web development, and
                      information systems
                    </li>
                    <li>
                      Building portfolio projects to practice what I learn in
                      class
                    </li>
                  </ul>
                </div>

                <div className="resume-item">
                  <h4>Senior High School</h4>
                  <p>Assumption College of Davao</p>
                  <p className="meta">2023 - 2025 | Grades 11 - 12</p>
                </div>

                <div className="resume-item">
                  <h4>Junior High School</h4>
                  <p>Holy Cross of Agdao</p>
                  <p className="meta">2019 - 2023 | Grades 7 - 10</p>
                </div>

                <div className="resume-item">
                  <h4>Elementary</h4>
                  <p>Kapitan Tomas Monteverde Elementary School</p>
                  <p className="meta">2013 - 2019 | Grades 1 - 6</p>
                </div>
              </div>
            </div>

            {/* Right column: Experience on top, skills below */}
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
            >
              <div className="resume-box reveal">
                <h3>Experience</h3>
                <div className="resume-item">
                  <h4>Personal &amp; Academic Web Projects</h4>
                  <p>Self-directed | Student</p>
                  <p className="meta">2025 - Present</p>
                  <ul>
                    <li>
                      Designed and coded responsive websites with HTML, CSS, and
                      JavaScript
                    </li>
                    <li>Created UI mockups and designs in Figma</li>
                    <li>
                      Published code on GitHub and practiced version control
                    </li>
                    <li>Built this portfolio from scratch</li>
                  </ul>
                </div>
              </div>

              {/* flex: 1 makes this box fill the leftover space */}
              <div className="resume-box reveal" style={{ flex: 1 }}>
                <h3>Soft Skills &amp; Languages</h3>
                <p className="label">Soft Skills</p>
                <div className="tags">
                  {softSkills.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>

                <p className="label">Languages</p>
                <div className="tags">
                  {languages.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Put your file at public/resume.pdf */}
          <div className="resume-download reveal">
            <a href="/resume.pdf" className="btn primary-btn" download>
              Download Resume (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Projects (cards are made from the projects list at the top) */}
      <section id="projects" className="projects-section">
        <h2 className="reveal">My Projects</h2>
        <p className="subtitle reveal">
          Here are {projects.length} of my recent works - click a link to open
          it on GitHub or Figma
        </p>

        <div className="projects-grid">
          {projects.map((project, i) => {
            const cover = project.images?.[0];
            return (
              <article className="project-card card reveal" key={project.title}>
                <div className="project-thumb">
                  {cover && (
                    <img src={cover.src} alt={cover.alt} loading="lazy" />
                  )}
                </div>

                <div className="project-body">
                  <p className="project-kicker">
                    PROJECT {String(i + 1).padStart(2, "0")} ·{" "}
                    {project.kind.toUpperCase()}
                  </p>
                  <h3>{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {project.linkLabel ?? "View on GitHub"} &rarr;
                  </a>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section">
        <div className="contact-container">
          <div className="contact-info reveal">
            <h2>Contact Me</h2>
            <p>Phone: 09067709707</p>
            <p>
              Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>{" "}
              <button type="button" className="copy-btn" onClick={copyEmail}>
                {copied ? "Copied!" : "Copy"}
              </button>
            </p>
            <p>Location: Davao City</p>
            <p>
              GitHub:{" "}
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                github.com/siaabianx03
              </a>
            </p>
          </div>

          <div className="contact-form reveal">
            <h2>Get in Touch</h2>
            <form onSubmit={handleSubmit} noValidate>
              <input type="text" name="name" placeholder="Full Name" required />
              {/* Only numbers, +, space and - are allowed */}
              <input
                type="tel"
                name="mobile"
                placeholder="Mobile Contact"
                inputMode="numeric"
                required
                onInput={(e) => {
                  e.currentTarget.value = e.currentTarget.value.replace(
                    /[^\d+\s-]/g,
                    ""
                  );
                }}
              />
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                required
              />
              <textarea
                name="message"
                placeholder="Your message"
                maxLength={MAX_MESSAGE}
                required
                onChange={(e) => setMsgLength(e.target.value.length)}
              />
              <p className="char-count">
                {msgLength}/{MAX_MESSAGE}
              </p>
              {status && (
                <p
                  className={`form-status ${status.type}`}
                  role="status"
                  aria-live="polite"
                >
                  {status.text}
                </p>
              )}
              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
