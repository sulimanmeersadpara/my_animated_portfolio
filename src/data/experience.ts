import type { ExperienceData } from "./types";

export const experienceData: ExperienceData = {
  eyebrow: "04 / CAREER TIMELINE",
  heading: "Engineering Experience in Active Production.",
  subheading:
    "Delivering new systems while strengthening, securing, and evolving real-world applications.",
  items: [
    {
      id: "exp-ts-ventures",
      company: "TS Ventures",
      role: "Software Developer — Full-Stack AI",
      period: "Present",
      status: "Current",
      durationLabel: "Current Role",
      summary:
        "Building full-stack and AI-integrated software products while enhancing, securing, and maintaining existing multi-service applications in production.",
      responsibilities: [
        "Architecting and shipping full-stack web features across Next.js/React frontends and Python/FastAPI/Django backend services.",
        "Integrating AI capabilities and external model APIs cleanly into structured user workflows and backend pipelines.",
        "Auditing existing codebases to resolve defects, harden security boundaries, and optimize database and API performance.",
        "Extending established software platforms with new modules while preserving stability across active production releases.",
      ],
      stackFocus: [
        "Python",
        "FastAPI",
        "Django",
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "AI Integrations",
      ],
    },
    {
      id: "exp-4xcode",
      company: "4XCode",
      role: "Software Developer",
      period: "Previous Tenure",
      status: "Previous",
      durationLabel: "~1 Year",
      summary:
        "Contributed across the full software development lifecycle for roughly one year—building web features, backend APIs, database integrations, and maintaining existing projects.",
      responsibilities: [
        "Developed full-stack features with modern JavaScript/React interfaces and Python-backed REST APIs.",
        "Worked inside existing production codebases to implement change requests, fix bugs, and improve code structure.",
        "Designed and maintained relational PostgreSQL schemas, queries, and API validation layers.",
        "Collaborated through Git & GitHub workflows with thorough code inspection and iterative performance refinements.",
      ],
      stackFocus: [
        "React",
        "JavaScript",
        "Python",
        "Django",
        "REST APIs",
        "PostgreSQL",
        "Git & GitHub",
      ],
    },
  ],
};
