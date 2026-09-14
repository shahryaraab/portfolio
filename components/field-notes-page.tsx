import { SkillsCarousel } from "./skills-carousel";
import { ThemeToggle } from "./theme-toggle";
import { experience } from "../lib/portfolio";

const navItems = [
  { href: "#capabilities", label: "Capabilities" },
  { href: "#tools", label: "Tools" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const capabilities = [
  {
    title: "AI & agentic systems",
    detail:
      "Production RAG systems spanning document ingestion, chunking, retrieval, and grounded generation; agent workflow and agent system design for agentic workflows involving planning, tool use, and integration with real systems.",
  },
  {
    title: "Fullstack engineering",
    detail:
      "Product interfaces and services in React, Next.js, TypeScript, Node.js, Python, FastAPI, and Go, with API and microservice design end to end.",
  },
  {
    title: "Cloud & infrastructure",
    detail:
      "Azure, AWS, Terraform, Docker, Kubernetes, and CI/CD pipelines that keep delivery reliable and reproducible.",
  },
];

const channels = [
  { key: "Email", value: "shahryar.aboutorabi@gmail.com", href: "mailto:shahryar.aboutorabi@gmail.com", external: false, arrow: "↗" },
  { key: "Phone", value: "+31 - 0642154763", href: "tel:+31642154763", external: false, arrow: "↗" },
  { key: "LinkedIn", value: "in/shahryar-aboutorabi", href: "https://www.linkedin.com/in/shahryar-aboutorabi/", external: true, arrow: "↗" },
  { key: "Resume", value: "PDF", href: "/docs/Shahryar_Aboutorabi_Resume.pdf", external: false, arrow: "↓", download: true },
];

export function FieldNotesPage() {
  return (
    <div className="fn-os">
      <header className="fn-header">
        <a className="fn-brand" href="#top">Shahryar Aboutorabi</a>
        <nav className="fn-nav" aria-label="Field notes sections">
          {navItems.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <ThemeToggle />
      </header>

      <main className="fn-main" id="top">
        <section className="fn-hero" aria-labelledby="fn-title">
          <div className="fn-hero-copy">
            <p className="fn-role"><i aria-hidden="true" />Fullstack AI Engineer · Amsterdam, Netherlands</p>
            <h1 id="fn-title">Shahryar <em>Aboutorabi</em></h1>
            <p className="fn-lead">Ten years building digital products, and the last few applying AI to real work - RAG systems grounded in source documents, document intelligence, and agentic workflows that plan tasks and use tools.</p>
            <div className="fn-actions">
              <a className="fn-link fn-link--solid" href="#contact">Get in touch <span aria-hidden="true">↘</span></a>
              <a className="fn-link" href="/docs/Shahryar_Aboutorabi_Resume.pdf" download>Download resume <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <section className="fn-section" id="capabilities" aria-labelledby="fn-capabilities-title">
          <div className="fn-section-head"><h2 id="fn-capabilities-title">Capabilities</h2><span>What I work on</span></div>
          <ul className="fn-capabilities">{capabilities.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></li>)}</ul>
        </section>

        <section className="fn-section fn-tools" id="tools" aria-labelledby="fn-tools-title">
          <div className="fn-section-head"><h2 id="fn-tools-title">Tools</h2><span>Current working set</span></div>
          <SkillsCarousel />
        </section>

        <section className="fn-section" id="experience" aria-labelledby="fn-experience-title">
          <div className="fn-section-head"><h2 id="fn-experience-title">Experience</h2><span>2016 - present</span></div>
          <ol className="fn-experience" aria-label="Professional experience">
            {experience.map((item, index) => <li key={`${item.company}-${item.dates}`}><p className="fn-dates">{item.dates}</p><div className="fn-job"><h3 className="fn-job-role">{item.role} <span>/ {item.company}</span></h3><p className="fn-job-meta">{item.place} · {item.field}{index === 0 && <em className="fn-current">Current</em>}</p></div></li>)}
          </ol>
        </section>

        <section className="fn-section" id="contact" aria-labelledby="fn-contact-title">
          <div className="fn-section-head"><h2 id="fn-contact-title">Contact</h2><span>Open to work</span></div>
          <p className="fn-contact-copy">Based in Amsterdam and open to conversations about AI products, RAG systems, document intelligence, and agentic workflows.</p>
          <ul className="fn-channels">
            {channels.map((channel) => <li key={channel.key}><a href={channel.href} {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})} {...(channel.download ? { download: true } : {})}><span className="fn-channel-key">{channel.key}</span><strong className="fn-channel-value">{channel.value}</strong><span className="fn-channel-arrow" aria-hidden="true">{channel.arrow}</span></a></li>)}
          </ul>
        </section>

        <footer className="fn-footer"><span>Shahryar Aboutorabi - Amsterdam, NL</span><a href="#top">Back to top ↑</a><span>© {new Date().getFullYear()}</span></footer>
      </main>
    </div>
  );
}
