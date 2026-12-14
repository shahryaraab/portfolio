export type ToolGroup = {
  label: string;
  items: string[];
};

export const toolGroups: ToolGroup[] = [
  {
    label: "AI tools & agentic systems",
    items: ["MCP", "LangGraph", "CrewAI", "LangChain", "Deep Agents"],
  },
  {
    label: "Software frameworks",
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Go",
      "Vue.js",
      "Express.js",
      "Python",
      "FastAPI",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  {
    label: "Cloud & infrastructure",
    items: ["Azure", "AWS", "Terraform", "Bicep", "Docker", "Kubernetes", "Jenkins", "Apache Kafka"],
  },
];

export const toolIcons: Record<string, string> = {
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
  MongoDB: "/icon/mongodb.png",
  PostgreSQL: "/icon/postgresql.png",
  Docker: "/icon/docker.png",
  Kubernetes: "/icon/kubernetes.png",
  Jenkins: "/icon/jenkins.png",
  "Apache Kafka": "/icon/kafka.png",
};

export type Job = {
  dates: string;
  role: string;
  company: string;
  place: string;
  field: string;
};

export const experience: Job[] = [
  {
    dates: "2025.1 - Present",
    role: "Fullstack developer",
    company: "Rabobank",
    place: "Utrecht - Netherlands",
    field: "Banking - AI Department",
  },
  {
    dates: "2023.07 - 2025.01",
    role: "Fullstack developer",
    company: "Kickstart-AI",
    place: "Delft - Netherlands",
    field: "AI",
  },
  {
    dates: "2022.09 - 2023.07",
    role: "Senior Frontend Developer",
    company: "StuDocu",
    place: "Amsterdam - Netherlands",
    field: "Document sharing",
  },
  {
    dates: "2021.09 - 2022.09",
    role: "Senior Frontend Developer",
    company: "Finology",
    place: "Kuala Lumpur - Malaysia",
    field: "Fintech & online insurance",
  },
  {
    dates: "2020.03 - 2021.09",
    role: "Senior Frontend Developer",
    company: "Arpco",
    place: "Tehran - Iran",
    field: "Network Instrument MarketPlace",
  },
  {
    dates: "2017.12 - 2020.04",
    role: "Senior Frontend Developer",
    company: "IFroute",
    place: "Tehran - Iran",
    field: "Online MarketPlace",
  },
  {
    dates: "2017.04 - 2017.11",
    role: "Frontend Developer",
    company: "Arosis",
    place: "Tehran - Iran",
    field: "Point of Sale (POS)",
  },
  {
    dates: "2016.04 - 2017.03",
    role: "Co-Founder and Frontend Developer",
    company: "Hyperka",
    place: "Tehran - Iran",
    field: "Online Grocery Store",
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatMonth(value: string): string {
  if (/present/i.test(value)) return "Now";
  const [year, month] = value.split(".");
  const name = MONTHS[Number(month) - 1];
  return name ? `${name} ${year}` : year;
}

/** "2023.07 - 2025.01" -> "Jul 2023 – Jan 2025" */
export function formatDateRange(dates: string): string {
  const [start, end = ""] = dates.split(" - ").map((part) => part.trim());
  return `${formatMonth(start)} – ${formatMonth(end)}`;
}

/** "Utrecht - Netherlands" -> "Utrecht, Netherlands" */
export function formatPlace(value: string): string {
  return value.replace(/\s+-\s+/g, ", ");
}

export function jobId(job: Job): string {
  return `job-${job.company.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}
