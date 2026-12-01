"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

const GITHUB_URL = "https://github.com/siaabianx03";
const EMAIL = "sophiabianca.licayan@hcdc.edu.ph";
const MAX_MESSAGE = 500;

type Theme = "dark" | "light";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#resume", label: "Resume" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const aboutPhotos = [
  { src: "/sopia.jpg", alt: "Sopia Pics 1" },
  { src: "/hopia.jpg", alt: "Sopia Pics 2" },
  { src: "/piyaya.jpg", alt: "Sopia Pics 3" },
];

const facts = [
  { title: "Location", text: "Davao City, Philippines" },
  { title: "Studying", text: "BS Information Technology" },
  { title: "Interests", text: "Gaming, web design, new tech" },
  { title: "Status", text: "Open to internships" },
];

const softSkills = [
  "Quick learner",
  "Problem solving",
  "Teamwork",
  "Attention to detail",
  "Time management",
];

const languages = ["English", "Filipino"];

// Replace each url with the real repo link and write a real description
const projects = [
  {
    title: "Project One",
    description: "A short description of what this project does.",
    tags: ["HTML", "CSS"],
    url: GITHUB_URL,
  },
  {
    title: "Project Two",
    description: "A short description of what this project does.",
    tags: ["HTML", "JavaScript"],
    url: GITHUB_URL,
  },
  {
    title: "Project Three",
    description: "A short description of what this project does.",
    tags: ["HTML", "CSS", "JavaScript"],
    url: GITHUB_URL,
  },
];

export default function Home() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [status, setStatus] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);
  const [msgLength, setMsgLength] = useState(0);
  const [copied, setCopied] = useState(false);

  // Load saved theme (or the device preference) on first load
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

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const mobile = String(data.get("mobile") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    // Validation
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
      {/* Navigation Bar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <strong>Sophia</strong>
          <span>Web Developer</span>
        </a>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? "☀ Light" : "🌙 Dark"}
        </button>
      </nav>

      {/* Hero Section */}
      <section id="home" className="home-section">
        <div className="hero-content">
          <p>Hello, I&apos;m</p>
          <h1>Sophia Bianca Licayan</h1>
          <h2>Web Developer &amp; Designer</h2>
          <p className="intro">
            I build simple, clean websites with <code>HTML</code>,{" "}
            <code>CSS</code> and <code>JavaScript</code>. Passionate about
            learning and creating.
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
        <div className="hero-image">
          <span className="badge">Open to internships</span>
          <div className="circle-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sbl.jpg" alt="Sophia Bianca Licayan" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-photos">
            {aboutPhotos.map((photo) => (
              <div className="about-photo" key={photo.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.src} alt={photo.alt} />
              </div>
            ))}
          </div>

          <p>
            Hi! I&apos;m Sophia Bianca Licayan, a student and aspiring BSIT
            graduate at Holy Cross of Davao College. I love gaming and learning
            new technologies. I work with HTML, CSS, and JavaScript, and I&apos;m
            currently exploring more about web development and design.
          </p>
          <p>
            My goal is to build projects that are simple, user-friendly, and
            helpful. I believe in learning by doing and continuously improving
            my skills.
          </p>

          <div className="about-facts">
            {facts.map((fact) => (
              <div className="fact" key={fact.title}>
                <h4>{fact.title}</h4>
                <p>{fact.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="resume-section">
        <h2>My Resume</h2>
        <p className="subtitle">
          A quick look at my education, skills, and experience
        </p>

        <div className="resume-content">
          <div className="resume-box resume-summary">
            <h3>Profile Summary</h3>
            <p>
              Motivated BSIT student with hands-on practice in front-end web
              development. Comfortable building responsive pages with HTML, CSS,
              and JavaScript, and eager to grow into full web applications. A
              fast learner who enjoys turning ideas into clean, usable
              interfaces.
            </p>
          </div>

          <div className="resume-columns">
            <div className="resume-box">
              <h3>Education</h3>
              <div className="resume-item">
                <h4>BS in Information Technology</h4>
                <p>Holy Cross of Davao College</p>
                {/* TODO: put your real start year, e.g. "2022 - Present" */}
                <p className="meta">2025 - Present</p>
                <ul>
                  <li>
                    Coursework in programming, web development, and information
                    systems
                  </li>
                  <li>
                    Building portfolio projects to practice what I learn in
                    class
                  </li>
                </ul>
              </div>
            </div>

            <div className="resume-box">
              <h3>Experience</h3>
              <div className="resume-item">
                <h4>Personal &amp; Academic Web Projects</h4>
                <p>Self-directed | Student</p>
                {/* TODO: put your real year */}
                <p className="meta">2025 - Present</p>
                <ul>
                  <li>
                    Designed and coded responsive websites with HTML, CSS, and
                    JavaScript
                  </li>
                  <li>Published code on GitHub and practiced version control</li>
                  <li>Built this portfolio from scratch</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="resume-box resume-summary">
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

          {/* Put your resume PDF in /public and name it resume.pdf */}
          <div className="resume-download">
            <a href="/resume.pdf" className="btn primary-btn" download>
              Download Resume (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <h2>My Projects</h2>
        <p className="subtitle">
          Here are 3 of my recent works - click to visit them on GitHub
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View on GitHub &rarr;
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-container">
          <div className="contact-info">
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

          <div className="contact-form">
            <h2>Get in Touch</h2>
            <form onSubmit={handleSubmit} noValidate>
              <input type="text" name="name" placeholder="Full Name" required />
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
