import type { AboutData } from "./types";

export const aboutData: AboutData = {
  eyebrow: "01 / ABOUT & ENGINEERING PHILOSOPHY",
  heading: "Built for Production Reality, Not Just Demos.",
  narrativeTitle:
    "Understanding complex systems deeply—and making them stronger.",
  paragraphs: [
    "As a Full-Stack AI Developer currently building software at TS Ventures—and following roughly a year of hands-on engineering at 4XCode—my work spans greenfield AI-powered applications as well as complex, living production systems.",
    "Real engineering goes far beyond scaffolding fresh templates. A large share of high-impact work means diving into established codebases, tracing subtle architectural bottlenecks, eliminating security vulnerabilities, and shipping new capabilities without breaking mission-critical flows.",
    "Whether designing PostgreSQL schemas and FastAPI/Django services, integrating LLM pipelines, or crafting refined Next.js interfaces, I focus on maintainable architecture, clean contracts, and measurable reliability.",
  ],
  workspaceImage: "/images/about-workspace.jpg",
  workspaceImageAlt: "Minimalist architectural software engineering studio desk",
  workspaceCaption: "Systems Design · Code Audits · Production AI",
  capabilities: [
    {
      id: "cap-fullstack",
      code: "01",
      title: "Full-Stack & AI Systems",
      description:
        "End-to-end delivery of modern React/Next.js frontends paired with Python, Django, and FastAPI backends plus structured AI model integrations.",
    },
    {
      id: "cap-modernization",
      code: "02",
      title: "Complex Codebase Enhancement",
      description:
        "Stepping into existing multi-module applications to ship new features, refactor brittle logic, and elevate maintainability.",
    },
    {
      id: "cap-security",
      code: "03",
      title: "Security & Code Audits",
      description:
        "Systematic code reviews to identify auth flaws, injection risks, misconfigurations, and race conditions—then hardening them cleanly.",
    },
    {
      id: "cap-perf",
      code: "04",
      title: "Performance & Database Craft",
      description:
        "Optimizing PostgreSQL queries, API latencies, caching strategies, and frontend rendering pipelines for responsive production workloads.",
    },
  ],
  credentials: [
    {
      id: "cred-current",
      label: "Current Position",
      value: "TS Ventures",
      detail: "Software Developer · Full-Stack & AI",
    },
    {
      id: "cred-previous",
      label: "Previous Experience",
      value: "4XCode",
      detail: "Software Developer · ~1 Year",
    },
    {
      id: "cred-focus",
      label: "Primary Discipline",
      value: "Production Systems",
      detail: "Architecture, APIs, Security & UI",
    },
    {
      id: "cred-approach",
      label: "Engineering Standard",
      value: "Audit-First Rigor",
      detail: "Clean types, resilient contracts, zero bloat",
    },
  ],
};
