import { ThemeToggle } from "../components/theme-toggle";
import { SkillsCarousel } from "../components/skills-carousel";
import { experience } from "../lib/portfolio";

export default function Home() {
  return (
    <main
      id="top"
      className="site-shell mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
    >
      <header className="site-header">
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about" className="nav-link">
            About
          </a>
          <a href="#experience" className="nav-link">
            Path
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>
        <ThemeToggle />
      </header>

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" /> Fullstack AI
            Engineer{" "}
            <span className="eyebrow-location">Amsterdam, Netherlands</span>
          </p>
          <h1 id="hero-title">
            Shahryar <em>Aboutorabi</em>
          </h1>
          <div className="hero-intro">
            <p className="hero-lead">
              Designing and building robust digital products and{" "}
              <strong>AI-enabled experiences</strong> across frontend and
              backend engineering, microservices, and model integrations. I have
              shipped <strong>production-ready AI products</strong> — RAG
              pipelines, document intelligence, and agentic workflows that{" "}
              <em>plan tasks</em>, <em>use tools</em>, and{" "}
              <em>connect to real-world systems</em>.
            </p>
          </div>
          <div className="hero-actions">
            <a href="#about" className="text-link">
              Explore profile{" "}
              <span className="link-arrow" aria-hidden="true">
                ↘
              </span>
            </a>
            <a
              href="/docs/Shahryar_Aboutorabi_Resume.pdf"
              download
              className="text-link text-link--down"
            >
              Download resume{" "}
              <span className="link-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
        </div>
      </section>

      <section
        className="editorial-section toolkit-section"
        aria-labelledby="toolkit-title"
      >
        <div className="section-number">
          01 <span>AI toolkit</span>
        </div>
        <div className="section-content">
          <p className="kicker">Models, workflows &amp; methods</p>
          <h2 id="toolkit-title">
            AI systems
            <br className="hidden sm:block" /> built for useful work.
          </h2>
          <SkillsCarousel />
        </div>
      </section>

      <section
        id="about"
        className="editorial-section"
        aria-labelledby="about-title"
      >
        <div className="section-number">
          02 <span>Profile</span>
        </div>
        <div className="section-content profile-content">
          <p className="kicker">The short version</p>
          <h2 id="about-title">
            10+ years turning complex products and intelligent systems into
            clear digital experiences.
          </h2>
          <p className="body-copy">
            Fullstack AI Engineer with 10+ years of experience, specializing in
            ReactJs, NextJS, VueJs, Typescript, NodeJs, ExpressJs, Python,
            FastAPI, Flask, and Go. I design and ship production-ready AI
            products, from document ingestion, chunking, retrieval, and grounded
            generation in RAG systems to document summarization, information
            extraction, classification, and review experiences. I also create
            agentic workflows that plan tasks, call tools, coordinate multiple
            steps, manage context, and connect to external systems through MCP.
          </p>
          <p className="body-copy ai-detail">
            My AI work includes agentic system design with LangGraph, CrewAI,
            LangChain, Deep Agents, and MCP, alongside building reliable product
            interfaces and integrations around AI models.
          </p>
        </div>
        <div className="stat-strip">
          <div>
            <strong>10+</strong>
            <span>Years experience</span>
          </div>
          <div>
            <strong>08</strong>
            <span>Career chapters</span>
          </div>
          <div>
            <strong>25</strong>
            <span>Core tools</span>
          </div>
          <div>
            <strong>NL</strong>
            <span>Based in Amsterdam</span>
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="editorial-section experience-section"
        aria-labelledby="experience-title"
      >
        <div className="section-number">
          03 <span>Experience</span>
        </div>
        <div className="section-content">
          <p className="kicker">Selected timeline</p>
          <h2 id="experience-title">The path so far.</h2>
          <ol className="timeline" aria-label="Professional experience">
            {experience.map((item, index) => (
              <li
                key={`${item.company}-${item.dates}`}
                className={`timeline-row ${index === 0 ? "is-current" : ""}`}
              >
                <div className="timeline-marker" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="timeline-date-wrap">
                  <p className="timeline-date">{item.dates}</p>
                  {index === 0 && (
                    <span className="timeline-status">
                      <span className="live-dot" />
                      Current role
                    </span>
                  )}
                </div>
                <div className="timeline-detail">
                  <h3>
                    <span className="timeline-role">{item.role}</span>
                    <span className="timeline-company">{item.company}</span>
                  </h3>
                  <div className="timeline-meta">
                    <span className="timeline-meta-item">
                      <b>Location</b>
                      {item.place}
                    </span>
                    <span className="timeline-meta-item">
                      <b>Domain</b>
                      {item.field}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="contact"
        className="contact-section"
        aria-labelledby="contact-title"
      >
        <div className="section-number">
          04 <span>Contact</span>
        </div>
        <div className="contact-content">
          <p className="kicker">Open channel</p>
          <h2 id="contact-title">
            Have a good
            <br />
            <em>challenge?</em>
          </h2>
          <div className="contact-links">
            <a href="mailto:shahryar.aboutorabi@gmail.com">
              shahryar.aboutorabi@gmail.com <span>↗</span>
            </a>
            <a href="tel:+31642154763">
              +31 - 0642154763 <span>↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/shahryar-aboutorabi/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <p>Shahryar Aboutorabi</p>
        <p>© {new Date().getFullYear()}</p>
      </footer>
    </main>
  );
}
