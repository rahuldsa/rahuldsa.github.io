import { useEffect, useState } from "react";
import resumeUrl from "./assets/documents/Rahul.Gupta.Resume.pdf";
import portraitUrl from "./assets/images/profile-image.png";
import { profile } from "./data/profile";
import { projects } from "./data/projects";

const navItems = [
  ["Home", "home", "home"],
  ["About", "about", "about"],
  ["Experience", "experience", "experience"],
  ["Skills", "skills", "skills"],
  ["Projects", "projects", "projects"],
  ["Education", "education", "education"],
  ["Contact", "contact", "contact"],
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav id="nav-menu" className={scrolled ? "navbar scrolled" : "navbar"} aria-label="Primary navigation">
      <div className="nav-shell">
        <a className="brand" href="#home" aria-label="Rahul Gupta, home">
          <span className="brand-mark">RG</span>
          <span className="brand-text"><strong>Rahul Gupta</strong><small>Software Developer</small></span>
        </a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <span /><span /><span />
        </button>
        <ul className={open ? "menu open" : "menu"} id="navMenu">
          {navItems.map(([label, id, className]) => (
            <li key={id}><a className={`nav-link ${className}`} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
          <li id="resume-button-1">
            <a id="resume-link-1" className="nav-link resume resume-nav" href={resumeUrl} download="Rahul-Gupta-Resume.pdf" target="_blank" rel="noopener noreferrer">Download Resume</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

function SectionHeading({ number, label, title, intro }) {
  return (
    <header className="section-heading">
      <div>
        <p className="eyebrow"><span>{number}</span>{label}</p>
        <h2>{title}</h2>
      </div>
      {intro && <p className="section-intro">{intro}</p>}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-shell">
        <div className="hero-copy">
          <p className="availability"><span /> Available for professional opportunities</p>
          <h1 id="user-detail-name">Rahul <span>Gupta</span></h1>
          <p className="hero-role">React JS Developer | Software Developer</p>
          <p className="hero-lede" id="user-detail-intro">
            I work across JavaScript, HTML, CSS, React.js, Node.js, Express.js, MongoDB, and SQL to build responsive, maintainable web applications. Currently at CIPL, I contribute to frontend engineering for the <strong>Shram Suvidha government portal</strong>.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">View Projects <span>→</span></a>
            <span id="resume-button-2">
              <a id="resume-link-2" className="button secondary" href={resumeUrl} download="Rahul-Gupta-Resume.pdf" target="_blank" rel="noopener noreferrer">Download Resume <span>↓</span></a>
            </span>
          </div>
          <div className="social-links" aria-label="Professional profiles">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span>↗</span></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>
          </div>
        </div>
        <aside className="identity-card" aria-label="Professional profile">
          <div className="portrait-frame"><img className="home-img" src={portraitUrl} alt="Portrait of Rahul Gupta" /></div>
          <div className="identity-details">
            <p>Current Role</p>
            <strong>React JS Developer</strong>
            <span>CIPL · Shram Suvidha Portal</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about section" id="about">
      <div className="container">
        <SectionHeading number="01" label="Professional Profile" title="About" intro="A practical engineering approach shaped by full-stack training, data analytics, and real-world frontend development." />
        <div className="about-grid">
          <p className="about-copy">
            My professional journey has progressed from full-stack development training and data analytics at Meritshot to frontend engineering at CIPL. I apply <strong>frontend development</strong>, <strong>React.js application development</strong>, <strong>UI/UX implementation</strong>, problem-solving, and data-driven thinking to create clear and dependable interfaces.
          </p>
          <div className="focus-grid">
            {["Software development", "Frontend engineering", "React.js applications", "UI/UX implementation", "Problem-solving", "Data-driven thinking"].map((item, index) => (
              <article key={item}><span>0{index + 1}</span><strong>{item}</strong></article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <SectionHeading number="02" label="Professional Experience" title="Experience" />
        <div className="timeline">
          <article className="timeline-card current">
            <div className="timeline-marker"><span>Current</span></div>
            <div className="timeline-content">
              <p className="job-meta">CIPL · June 2026 – Present</p>
              <h3>React JS Developer</h3>
              <p className="project-name">Shram Suvidha Portal</p>
              <ul>
                <li>React.js frontend development within an established application</li>
                <li>Responsive user interfaces and reusable component implementation</li>
                <li>Form-based workflows, validations, and establishment information interfaces</li>
                <li>Document and PDF preview functionality</li>
                <li>UI improvements, debugging, browser testing, and issue resolution</li>
              </ul>
              <a className="text-link" href="https://shramsuvidha.gov.in/login" target="_blank" rel="noopener noreferrer">Visit public portal ↗</a>
            </div>
          </article>
          <article className="timeline-card">
            <div className="timeline-marker"><span>Previous</span></div>
            <div className="timeline-content">
              <p className="job-meta">Meritshot · August 2024 – January 2025</p>
              <h3>Data Analyst Intern</h3>
              <p>Applied data analysis practices and supported analytics-focused work during the internship period.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

const skillGroups = [
  { title: "Frontend Development", items: ["React.js", "JavaScript", "HTML", "CSS"] },
  { title: "Backend Development", items: ["Node.js", "Express.js"] },
  { title: "Databases", items: ["MongoDB", "SQL", "MySQL"] },
  { title: "Programming Languages", items: ["JavaScript", "Java"] },
  { title: "Tools & Platforms", items: ["Git", "GitHub", "Netlify"] },
  { title: "Data Analytics", items: ["Data Analysis", "Excel", "Data-driven reporting"] },
];

function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <SectionHeading number="03" label="Technical Skills" title="Skills & Capabilities" intro="Organized around the areas needed to develop, integrate, test, and maintain web applications." />
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="skills-card" key={group.title}>
              <div className="skills-card-head"><span>0{index + 1}</span><span className="icon-box">{group.title.charAt(0)}</span></div>
              <h3 className="skills-card-name">{group.title}</h3>
              <div className="skill-tags">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <SectionHeading number="04" label="Selected Work" title="Projects" intro="Application work spanning full-stack builds, frontend development, and personal product experiences." />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-image"><img src={project.image} alt={`${project.title} project preview`} loading="lazy" /></div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech-stack">{project.stack}</div>
                <div className="project-actions">
                  <a className="project-github-link" href={project.github} target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>
                  <a className="project-deployed-link" href={project.live} target="_blank" rel="noopener noreferrer">Live Demo <span>↗</span></a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <aside className="github-section">
          <div className="github-heading"><span>Open Source Activity</span><a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/rahuldsa ↗</a></div>
          <div className="react-activity-calendar">
            <img id="github-streak-stats" src="https://github-readme-streak-stats.herokuapp.com?user=rahuldsa" alt="Rahul Gupta GitHub streak statistics" loading="lazy" />
            <img id="github-top-langs" src="https://github-readme-stats.vercel.app/api/top-langs/?username=rahuldsa&layout=compact" alt="Rahul Gupta top programming languages" loading="lazy" />
            <img id="github-stats-card" src="https://github-readme-stats.vercel.app/api?username=rahuldsa&show_icons=true" alt="Rahul Gupta GitHub statistics" loading="lazy" />
          </div>
        </aside>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section education" id="education">
      <div className="container">
        <SectionHeading number="05" label="Academic Background" title="Education" />
        <div className="education-grid">
          <article><p>Full Stack Web Development Program</p><h3>Masai School</h3><span>Professional training</span></article>
          <article><p>Bachelor of Commerce</p><h3>Sri Aurobindo College</h3><span>Commerce education</span></article>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const subject = encodeURIComponent("Professional enquiry");
  const body = encodeURIComponent("Hello Rahul,\n\n");
  return (
    <section className="section contact" id="contact">
      <div className="container contact-grid">
        <div>
          <SectionHeading number="06" label="Get in Touch" title="Contact" />
          <p className="contact-lede">For professional opportunities, project discussions, or collaboration, you can reach me through the channels below.</p>
        </div>
        <div className="contact-details">
          <a id="contact-email" href={`mailto:${profile.email}?subject=${subject}&body=${body}`}><span>Email</span><strong>{profile.email}</strong></a>
          <a id="contact-phone" href={`tel:${profile.phone.replace(/\s/g, "")}`}><span>Phone</span><strong>{profile.phone}</strong></a>
          <a id="contact-linkedin" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><strong>rahulgupta011 ↗</strong></a>
          <a id="contact-github" href={profile.github} target="_blank" rel="noopener noreferrer"><span>GitHub</span><strong>rahuldsa ↗</strong></a>
          <div><span>Location</span><strong>{profile.location}</strong></div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div><strong>Rahul Gupta</strong><span>Software Developer</span></div>
        <p>© {new Date().getFullYear()} Rahul Gupta</p>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
