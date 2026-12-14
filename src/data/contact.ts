import type { ContactData } from "./types";

/**
 * ============================================================================
 * CONTACT CONFIGURATION (EDIT HERE TO PERSONALIZE)
 * ============================================================================
 * Replace the placeholder email and social profile URLs with your real links.
 */
export const contactData: ContactData = {
  eyebrow: "05 / INITIATE COLLABORATION",
  heading: "Let's Build Something Enduring.",
  subheading:
    "Available for full-stack AI architecture, complex production system enhancements, security hardening, and high-craft web engineering.",
  email: "hello@developer-studio.dev", // Placeholder — replace with your email
  availabilityNote: "Currently building at TS Ventures · Open to select technical discussions",
  responseTime: "Typically replies within 24 hours",
  socials: [
    {
      id: "social-github",
      label: "GitHub",
      handle: "@developer-studio",
      href: "https://github.com",
    },
    {
      id: "social-linkedin",
      label: "LinkedIn",
      handle: "/in/fullstack-ai-dev",
      href: "https://linkedin.com",
    },
    {
      id: "social-x",
      label: "X / Twitter",
      handle: "@fullstack_ai",
      href: "https://x.com",
    },
  ],
  ctaLabel: "Transmit Project Brief",
};
