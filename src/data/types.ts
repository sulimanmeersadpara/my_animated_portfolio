export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "contact";

export interface ProfileData {
  /** Placeholder developer name — replace with your real name */
  name: string;
  /** Short studio/brand mark used in the navbar and signature */
  brandMark: string;
  /** Core professional title */
  title: string;
  /** Secondary specialization subtitle */
  subtitle: string;
  /** Location / timezone badge (placeholder) */
  location: string;
  /** Live availability badge */
  availability: string;
  /** Short opening statement shown cleanly on first load */
  heroLead: string;
  /** Expanded statement written by the 3D hands during Hero assembly */
  heroCraftedStatement: string;
  /** Local image path for the profile portrait */
  portraitImage: string;
  portraitAlt: string;
  /** Primary & secondary Hero CTAs */
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  /** High-level engineering discipline pills */
  disciplines: string[];
  /** Quick telemetry stats displayed in the hero studio card */
  highlights: { label: string; value: string }[];
}

export interface AboutCapability {
  id: string;
  code: string;
  title: string;
  description: string;
}

export interface AboutCredential {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface AboutData {
  eyebrow: string;
  heading: string;
  narrativeTitle: string;
  paragraphs: string[];
  workspaceImage: string;
  workspaceImageAlt: string;
  workspaceCaption: string;
  capabilities: AboutCapability[];
  credentials: AboutCredential[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: "Backend & AI" | "Frontend" | "Data & Infra" | "Workflow";
  proficiency: number; // 0-100
  summary: string;
  focusTag: string;
}

export interface SkillsData {
  eyebrow: string;
  heading: string;
  subheading: string;
  items: SkillItem[];
  coreStrengths: string[];
}

export type ProjectLayoutVariant =
  | "featured-wide"
  | "editorial-split"
  | "tall-gallery"
  | "blueprint-grid"
  | "telemetry-card";

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  layoutVariant: ProjectLayoutVariant;
  liveUrl: string;
  repoUrl: string;
  isDemoPlaceholder: boolean;
}

export interface ProjectsData {
  eyebrow: string;
  heading: string;
  subheading: string;
  disclaimerNote: string;
  items: ProjectItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  status: "Current" | "Previous";
  durationLabel: string;
  summary: string;
  responsibilities: string[];
  stackFocus: string[];
}

export interface ExperienceData {
  eyebrow: string;
  heading: string;
  subheading: string;
  items: ExperienceItem[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export interface ContactData {
  eyebrow: string;
  heading: string;
  subheading: string;
  email: string;
  availabilityNote: string;
  responseTime: string;
  socials: SocialLink[];
  ctaLabel: string;
}
