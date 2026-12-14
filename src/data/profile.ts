import type { ProfileData } from "./types";

/**
 * ============================================================================
 * PROFILE CONFIGURATION (EDIT HERE TO PERSONALIZE)
 * ============================================================================
 * Replace `name`, `brandMark`, `location`, and `portraitImage` with your
 * personal details. Career identity (Full-Stack AI Developer, TS Ventures,
 * 4XCode) is already aligned with your professional background.
 */
export const profileData: ProfileData = {
  name: "Hamza Tariq", // Placeholder display name — update with your full name
  brandMark: "HT // STUDIO",
  title: "Full-Stack AI Developer",
  subtitle:
    "Engineering production-grade full-stack applications, intelligent AI integrations, and resilient software architecture.",
  location: "Remote · Global Engineering",
  availability: "Software Developer at TS Ventures",
  heroLead:
    "Full-Stack AI Developer crafting reliable software systems, backend architecture, and modern user interfaces built for production scale.",
  heroCraftedStatement:
    "From AI-powered platforms to hardening complex legacy codebases—every layer is architected for security, clarity, and enduring performance.",
  portraitImage: "/images/profile-portrait.jpg",
  portraitAlt: "Studio portrait of the Full-Stack AI Developer",
  primaryCta: {
    label: "Explore Selected Work",
    href: "#projects",
  },
  secondaryCta: {
    label: "Start a Conversation",
    href: "#contact",
  },
  disciplines: [
    "Full-Stack Architecture",
    "AI Integrations",
    "Backend & APIs",
    "Security Hardening",
    "System Modernization",
  ],
  highlights: [
    { label: "Current Role", value: "TS Ventures" },
    { label: "Prior Tenure", value: "4XCode (~1 yr)" },
    { label: "Core Focus", value: "Full-Stack + AI" },
  ],
};
