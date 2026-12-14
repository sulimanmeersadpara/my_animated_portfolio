import type { ProjectsData } from "./types";

/**
 * ============================================================================
 * PROJECTS CATALOG (REPLACE WITH YOUR REAL PROJECTS LATER)
 * ============================================================================
 * Note: The 10 items below are showcase placeholder concepts created so the
 * portfolio is complete end-to-end. Swap any title, summary, image path,
 * highlights, technologies, and URLs here—the UI updates automatically.
 */
export const projectsData: ProjectsData = {
  eyebrow: "03 / SELECTED ARCHITECTURE & CONCEPTS",
  heading: "Crafted Systems & Showcase Projects.",
  subheading:
    "Ten full-stack, AI, and enterprise showcase architectures spanning SaaS platforms, automation engines, security backends, and analytics consoles.",
  disclaimerNote:
    "Showcase placeholder portfolio concepts — structured for instant replacement with real case studies.",
  items: [
    {
      id: "nexus-ai-studio",
      indexLabel: "01",
      title: "NexusAI Studio",
      category: "AI-Powered SaaS Platform",
      summary:
        "Multi-tenant AI workspace enabling teams to orchestrate prompt pipelines, evaluate model outputs, and monitor token latency in real time.",
      description:
        "A production-architected SaaS platform built with Next.js App Router and FastAPI. Features workspace RBAC, streaming inference workers, semantic cache invalidation, and live cost telemetry.",
      highlights: [
        "Multi-provider LLM router with automatic fallback & latency tracking",
        "Row-level tenant isolation in PostgreSQL with audited API keys",
        "Real-time streaming canvas and versioned prompt registry",
      ],
      technologies: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "AI Integrations"],
      image: "/images/project-nexus-ai.jpg",
      imageAlt: "NexusAI Studio dark-mode AI SaaS platform interface",
      layoutVariant: "featured-wide",
      liveUrl: "#contact",
      repoUrl: "https://github.com",
      isDemoPlaceholder: true,
    },
    {
      id: "flowforge-orchestrator",
      indexLabel: "02",
      title: "FlowForge Orchestrator",
      category: "Intelligent Automation System",
      summary:
        "Visual event-driven workflow engine combining deterministic webhook triggers with AI classification and retry-safe task queues.",
      description:
        "Designed to automate repetitive operational pipelines across CRMs, billing hooks, and internal databases with idempotent execution logs and dead-letter recovery.",
      highlights: [
        "DAG-based task runner with exponential backoff & replay controls",
        "AI document triage node extracting structured JSON schemas",
        "Signed HMAC webhook verification and rate-limited connectors",
      ],
      technologies: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "REST APIs"],
      image: "/images/project-automation.jpg",
      imageAlt: "FlowForge Orchestrator visual automation pipeline dashboard",
      layoutVariant: "editorial-split",
      liveUrl: "#contact",
      repoUrl: "https://github.com",
      isDemoPlaceholder: true,
    },
    {
      id: "atelier-commerce",
      indexLabel: "03",
      title: "Atelier Commerce",
      category: "E-Commerce Platform",
      summary:
        "High-speed editorial storefront and inventory backend with sub-second catalog filtering, smart recommendations, and hardened checkout flows.",
      description:
        "Full-stack luxury commerce architecture pairing a statically optimized Next.js storefront with a Django inventory and order reconciliation backend.",
      highlights: [
        "Optimistic inventory locking preventing oversell under concurrent load",
        "AI-assisted semantic catalog search and attribute matching",
        "Idempotent payment webhook handler with full ledger audit trail",
      ],
      technologies: ["Next.js", "React", "Django", "Python", "PostgreSQL", "REST APIs"],
      image: "/images/project-ecommerce.jpg",
      imageAlt: "Atelier Commerce minimalist dark storefront mockup",
      layoutVariant: "tall-gallery",
      liveUrl: "#contact",
      repoUrl: "https://github.com",
      isDemoPlaceholder: true,
    },
    {
      id: "sentinelops-console",
      indexLabel: "04",
      title: "SentinelOps Console",
      category: "Advanced Admin Dashboard",
      summary:
        "Centralized operational control plane for managing users, feature flags, audit events, and multi-region service health.",
      description:
        "Built for engineering and operations teams needing fine-grained permission policies, real-time audit search, and safe configuration rollouts.",
      highlights: [
        "Granular RBAC matrix with immutable security audit log export",
        "Live service heartbeat monitoring and incident annotation",
        "Keyboard-first command palette and virtualized log explorer",
      ],
      technologies: ["React", "TypeScript", "Django", "PostgreSQL", "REST APIs"],
      image: "/images/project-admin.png",
      imageAlt: "SentinelOps Console operational admin dashboard",
      layoutVariant: "telemetry-card",
      liveUrl: "#contact",
      repoUrl: "https://github.com",
      isDemoPlaceholder: true,
    },
    {
      id: "lexamind-concierge",
      indexLabel: "05",
      title: "LexaMind Concierge",
      category: "AI Chatbot Application",
      summary:
        "Context-aware RAG assistant grounded strictly in private company documentation with inline source citations and confidence scoring.",
      description:
        "End-to-end conversational AI application engineered to eliminate hallucinations via hybrid vector + keyword retrieval and strict citation verification.",
      highlights: [
        "Hybrid retrieval pipeline with chunk provenance and page citations",
        "Prompt-injection sanitization and PII redaction middleware",
        "Streaming token UI with instant conversation export",
      ],
      technologies: ["Next.js", "TypeScript", "Python", "FastAPI", "AI Integrations"],
      image: "/images/project-chatbot.jpg",
      imageAlt: "LexaMind Concierge split-pane AI chat interface",
      layoutVariant: "editorial-split",
      liveUrl: "#contact",
      repoUrl: "https://github.com",
      isDemoPlaceholder: true,
    },
    {
      id: "coreledger-erp",
      indexLabel: "06",
      title: "CoreLedger ERP",
      category: "Enterprise Management System",
      summary:
        "Modular resource, procurement, and approval management suite engineered for multi-department organizations with complex workflows.",
      description:
        "Architected around strict transactional integrity, multi-stage approval state machines, and role-scoped reporting dashboards.",
      highlights: [
        "Deterministic multi-step approval engine with full change history",
        "Indexed PostgreSQL reporting views for instant financial summaries",
        "Clean REST contract layer supporting external ERP sync",
      ],
      technologies: ["Django", "Python", "React", "JavaScript", "PostgreSQL"],
      image: "/images/project-enterprise.png",
      imageAlt: "CoreLedger ERP enterprise control interface",
      layoutVariant: "blueprint-grid",
      liveUrl: "#contact",
      repoUrl: "https://github.com",
      isDemoPlaceholder: true,
    },
    {
      id: "bridgegrid-gateway",
      indexLabel: "07",
      title: "BridgeGrid Gateway",
      category: "API Integration Platform",
      summary:
        "Unified API aggregation and schema-normalization hub connecting third-party SaaS webhooks, billing providers, and internal microservices.",
      description:
        "Solves brittle point-to-point integrations by enforcing Pydantic contract validation, per-client rate quotas, and observable request tracing.",
      highlights: [
        "Declarative payload transformation & schema drift alerting",
        "Per-tenant token bucket throttling and circuit-breaker isolation",
        "Replayable request inspector with latency waterfall telemetry",
      ],
      technologies: ["FastAPI", "Python", "TypeScript", "Next.js", "REST APIs", "PostgreSQL"],
      image: "/images/project-api-gateway.png",
      imageAlt: "BridgeGrid Gateway API routing and telemetry interface",
      layoutVariant: "featured-wide",
      liveUrl: "#contact",
      repoUrl: "https://github.com",
      isDemoPlaceholder: true,
    },
    {
      id: "pulsemetric-bi",
      indexLabel: "08",
      title: "PulseMetric BI",
      category: "Modern Analytics Dashboard",
      summary:
        "Executive product & funnel telemetry workbench turning raw event streams into interactive cohort retention and revenue metrics.",
      description:
        "Combines pre-aggregated PostgreSQL materialized views with fluid React data visualizations and natural-language metric querying.",
      highlights: [
        "Sub-100ms cohort filtering backed by materialized rollups",
        "Natural-language to validated read-only SQL query assistant",
        "Scheduled anomaly alerts and clean CSV/JSON exports",
      ],
      technologies: ["Next.js", "React", "TypeScript", "Python", "PostgreSQL", "AI Integrations"],
      image: "/images/project-analytics.png",
      imageAlt: "PulseMetric BI executive analytics charts interface",
      layoutVariant: "telemetry-card",
      liveUrl: "#contact",
      repoUrl: "https://github.com",
      isDemoPlaceholder: true,
    },
    {
      id: "draftpulse-ai",
      indexLabel: "09",
      title: "DraftPulse Studio",
      category: "AI Content Generation Tool",
      summary:
        "Structured editorial generation suite enforcing brand voice constraints, multi-format repurposing, and human-in-the-loop review.",
      description:
        "Moves beyond generic chat boxes by offering structured briefs, tone calibration controls, diff-based revisions, and automated SEO metadata checks.",
      highlights: [
        "Reusable brand voice profiles and deterministic JSON output templates",
        "Side-by-side revision diffing and collaborative approval states",
        "Async batch generation queue with progress webhooks",
      ],
      technologies: ["Next.js", "TypeScript", "FastAPI", "Python", "AI Integrations"],
      image: "/images/project-content-ai.png",
      imageAlt: "DraftPulse Studio AI editorial workspace mockup",
      layoutVariant: "tall-gallery",
      liveUrl: "#contact",
      repoUrl: "https://github.com",
      isDemoPlaceholder: true,
    },
    {
      id: "vaultguard-backend",
      indexLabel: "10",
      title: "VaultGuard Auth & Audit",
      category: "Secure Backend Application",
      summary:
        "Zero-trust authentication, key rotation, and vulnerability-hardened API core designed as a security foundation for production apps.",
      description:
        "Built with a security-audit mindset: short-lived asymmetric JWTs, rotating refresh tokens with reuse detection, strict CORS/CSP headers, and tamper-evident logs.",
      highlights: [
        "Refresh token family revocation on replay/theft detection",
        "Automated static & runtime security header and dependency checks",
        "Scoped service-to-service credentials with PostgreSQL audit trail",
      ],
      technologies: ["Python", "Django", "FastAPI", "PostgreSQL", "REST APIs", "Git & GitHub"],
      image: "/images/project-security.jpg",
      imageAlt: "VaultGuard security backend console visualization",
      layoutVariant: "blueprint-grid",
      liveUrl: "#contact",
      repoUrl: "https://github.com",
      isDemoPlaceholder: true,
    },
  ],
};
