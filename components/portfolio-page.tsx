import { ThemeToggle } from "./theme-toggle";
import { ToolsList } from "./tools-list";
import { experience, formatDateRange, formatPlace, jobId, toolGroups } from "../lib/portfolio";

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

const resumeHref = "/docs/Shahryar_Aboutorabi_Resume.pdf";
const email = "shahryar.aboutorabi@gmail.com";

const contactLinks = [
  { label: "Phone", value: "+31 6 4215 4763", href: "tel:+31642154763" },
  { label: "LinkedIn", value: "in/shahryar-aboutorabi", href: "https://www.linkedin.com/in/shahryar-aboutorabi/", external: true },
  { label: "Resume", value: "Download PDF", href: resumeHref, download: true },
];

const current = experience[0];
const first = experience[experience.length - 1];
const aiStart = experience.find((job) => job.company === "Kickstart-AI") ?? current;
const firstYear = first.dates.slice(0, 4);
const city = (place: string) => formatPlace(place).split(",")[0];
const agenticTools = toolGroups[0].items;

// The intro is written like a grounded answer: each claim cites the part of
// the page that backs it up.
const sources = [
  {
    n: 1,
    href: "#experience",
    title: `${experience.length} roles since ${firstYear}`,
    detail: `From co-founding ${first.company} in ${city(first.place)} to ${current.company} in ${city(current.place)}`,
  },
  {
    n: 2,
    href: `#${jobId(aiStart)}`,
    title: `${aiStart.company} and ${current.company}’s AI department`,
    detail: `AI work since ${aiStart.dates.slice(0, 4)}, in ${city(aiStart.place)} and ${city(current.place)}`,
  },
  {
    n: 3,
    href: "#tools",
    title: agenticTools.slice(0, -1).join(", ") + " and " + agenticTools[agenticTools.length - 1],
    detail: "The agentic toolkit in the current working set",
  },
];

function Cite({ n }: { n: number }) {
  const source = sources[n - 1];
  return (
    <a className="cite" data-cite={n} href={source.href} aria-label={`Source ${n}: ${source.title}`}>
      {n}
    </a>
  );
}

export function PortfolioPage() {
  return (
    <div className="page">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="wrap site-header-inner">
          <a className="brand" href="#top">Shahryar Aboutorabi</a>
          <nav className="site-nav" aria-label="Sections">
            {navItems.map((item) => (
              <a href={item.href} key={item.href}>{item.label}</a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" className="wrap">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <h1 className="hero-title" id="hero-title">
            <span>Shahryar</span> <span>Aboutorabi</span>
          </h1>
          <p className="hero-role">Fullstack AI Engineer, based in Amsterdam</p>

          <div className="hero-body">
            <div className="hero-main">
              <p className="hero-lead">
                <span className="claim" data-claim="1">Ten years building digital products</span>
                <Cite n={1} />, and <span className="claim" data-claim="2">the last few applying AI to real work</span>
                <Cite n={2} /> — <span className="claim" data-claim="3">RAG systems grounded in source documents, document intelligence, and agentic workflows that plan tasks and use tools</span>
                <Cite n={3} />.
              </p>

              <div className="hero-actions">
                <a className="button button--primary" href="#contact">Get in touch</a>
                <a className="button button--ghost" href={resumeHref} download>Download resume (PDF)</a>
                <p className="status">Open to work</p>
              </div>
            </div>

            <aside className="sources" aria-labelledby="sources-title">
              <h2 className="sources-title" id="sources-title">Sources</h2>
              <ol>
                {sources.map((source) => (
                  <li key={source.n} data-source={source.n}>
                    <a href={source.href}>
                      <span className="source-n" aria-hidden="true">{source.n}</span>
                      <span className="source-text">
                        <strong>{source.title}</strong>
                        <span>{source.detail}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </section>

        <section className="section" id="capabilities" aria-labelledby="capabilities-title">
          <div className="section-head">
            <h2 id="capabilities-title">Capabilities</h2>
            <p>What I work on</p>
          </div>
          <ul className="section-body capabilities">
            {capabilities.map((item) => (
              <li className="capability" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" id="tools" aria-labelledby="tools-title">
          <div className="section-head">
            <h2 id="tools-title">Tools</h2>
            <p>Current working set</p>
          </div>
          <div className="section-body">
            <ToolsList />
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-title">
          <div className="section-head">
            <h2 id="experience-title">Experience</h2>
            <p>{firstYear} – now</p>
          </div>
          <ol className="section-body timeline">
            {experience.map((job, index) => (
              <li className={`job${index === 0 ? " job--current" : ""}`} id={jobId(job)} key={jobId(job)}>
                <p className="job-dates">{formatDateRange(job.dates)}</p>
                <div className="job-main">
                  <h3 className="job-company">
                    {job.company}
                    {index === 0 && <span className="job-now">Current</span>}
                  </h3>
                  <p className="job-role">{job.role}</p>
                </div>
                <p className="job-meta">
                  <span>{formatPlace(job.place)}</span>
                  <span>{formatPlace(job.field)}</span>
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-title">
          <div className="section-head">
            <h2 id="contact-title">Contact</h2>
            <p>Open to work</p>
          </div>
          <div className="section-body">
            <p className="contact-copy">
              Based in Amsterdam and open to conversations about AI products, RAG systems, document intelligence, and agentic workflows.
            </p>
            <a className="contact-email" href={`mailto:${email}`}>{email}</a>
            <ul className="contact-links">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    {...(link.download ? { download: true } : {})}
                  >
                    <span className="contact-label">{link.label}</span>
                    <span className="contact-value">
                      {link.value}
                      {link.external && <span aria-hidden="true"> ↗</span>}
                      {link.external && <span className="visually-hidden"> (opens in a new tab)</span>}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <span>© {new Date().getFullYear()} Shahryar Aboutorabi</span>
        <a href="#top">Back to top</a>
      </footer>
    </div>
  );
}
