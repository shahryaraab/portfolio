"use client";

import Image from "next/image";
import { skills } from "../lib/portfolio";

const icons: Record<string, string> = {
  JavaScript: "/icon/javascript.png",
  TypeScript: "/icon/typescript.png",
  React: "/icon/reactjs.png",
  "Next.js": "/icon/nextjs.svg",
  LangGraph: "/icon/langgraph.png",
  CrewAI: "/icon/crewai.svg",
  LangChain: "/icon/langchain.png",
  "Deep Agents": "/icon/deep-agents.svg",
  MCP: "/icon/mcp.svg",
  Azure: "/icon/azure.svg",
  AWS: "/icon/aws.svg",
  Terraform: "/icon/terraform.svg",
  Bicep: "/icon/bicep.svg",
  "Node.js": "/icon/nodejs.png",
  Go: "/icon/go.png",
  "Vue.js": "/icon/vue.png",
  "Express.js": "/icon/express.png",
  FastAPI: "/icon/fastapi.png",
  Python: "/icon/python.png",
  Webpack: "/icon/webpack.png",
  Sass: "/icon/sass.png",
  MongoDB: "/icon/mongodb.png",
  PostgreSQL: "/icon/postgresql.png",
  Swagger: "/icon/swagger.png",
  Git: "/icon/git.png",
  Docker: "/icon/docker.png",
  Kubernetes: "/icon/kubernetes.png",
  Jenkins: "/icon/jenkins.png",
  GraphQL: "/icon/graphql.png",
  "Apache Kafka": "/icon/kafka.png",
};

function CapabilityIcon({ name }: { name: string }) {
  const shared = { viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

  if (name === "RAG systems") return <svg {...shared}><rect x="10" y="7" width="22" height="28" rx="2" /><path d="M16 14h10M16 20h10M16 26h6" /><path d="m31 29 6 6m-2-9a7 7 0 1 1-10 10 7 7 0 0 1 10-10Z" /></svg>;
  if (name === "AI agents" || name === "Deep Agents") return <svg {...shared}><rect x="10" y="13" width="28" height="23" rx="7" /><path d="M24 8v5M19 24h.01M29 24h.01M18 30c3 2 9 2 12 0" /><path d="M10 22H6m36 0h-4" /></svg>;
  if (name === "CrewAI") return <svg {...shared}><circle cx="17" cy="18" r="5" /><circle cx="31" cy="18" r="5" /><path d="M8 36c1-6 5-9 9-9s8 3 9 9M22 36c1-6 5-9 9-9s8 3 9 9" /></svg>;
  if (name === "LangChain") return <svg {...shared}><path d="M17 13a7 7 0 0 1 10 0l4 4a7 7 0 0 1-10 10l-2-2" /><path d="M31 35a7 7 0 0 1-10 0l-4-4a7 7 0 0 1 10-10l2 2" /></svg>;
  return <svg {...shared}><circle cx="24" cy="24" r="5" /><circle cx="10" cy="12" r="3" /><circle cx="38" cy="12" r="3" /><circle cx="10" cy="36" r="3" /><circle cx="38" cy="36" r="3" /><path d="M20 21 12 14m16 7 8-7m-16 13-8 7m16-7 8 7" /></svg>;
}

const aiSkills = new Set(["MCP", "LangGraph", "CrewAI", "LangChain", "Deep Agents"]);
const infrastructureSkills = new Set(["Azure", "AWS", "Terraform", "Bicep", "Docker", "Kubernetes", "Jenkins", "Apache Kafka"]);

function SkillMarquee({ items, label, reverse = false }: { items: string[]; label: string; reverse?: boolean }) {
  const shouldMove = items.length >= 10;
  const visibleItems = shouldMove ? [...items, ...items] : items;

  return (
    <div className="skills-row">
      <p className="skills-row-label">{label}</p>
      <div className={`skills-marquee ${reverse ? "is-reversed" : ""} ${shouldMove ? "" : "is-static"}`} role="region" aria-label={label} tabIndex={0}>
        <div className="skills-marquee-track">
          {visibleItems.map((skill, index) => (
            <article className="skill-tile" key={`${skill}-${index}`} aria-hidden={index >= items.length}>
              <div className="skill-icon">
                {icons[skill] ? <Image src={icons[skill]} alt="" width={48} height={48} /> : <CapabilityIcon name={skill} />}
              </div>
              <p>{skill}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkillsCarousel() {
  const aiTools = skills.filter((skill) => aiSkills.has(skill));
  const infrastructureTools = skills.filter((skill) => infrastructureSkills.has(skill));
  const softwareTools = skills.filter((skill) => !aiSkills.has(skill) && !infrastructureSkills.has(skill));

  return (
    <section className="skills-carousel" aria-label="Frameworks and tools">
      <SkillMarquee items={aiTools} label="AI tools & agentic systems" />
      <SkillMarquee items={softwareTools} label="Software frameworks" reverse />
      <SkillMarquee items={infrastructureTools} label="Cloud & infrastructure" />
    </section>
  );
}
