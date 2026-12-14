"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Code2,
  Eye,
  Layers,
  X,
} from "lucide-react";
import { projectsData, type ProjectItem } from "@/data";
import {
  addScrubTypewriter,
  addStrokeDraw,
  ensureGsapRegistered,
  gsap,
  ScrollTrigger,
} from "@/lib/gsapRegistry";
import { handChoreography } from "@/lib/handChoreography";
import { CraftedBorderFrame } from "@/components/ui/CraftedBorderFrame";

const FILTER_GROUPS = [
  { id: "all", label: "All Systems (10)" },
  { id: "ai", label: "AI & SaaS" },
  { id: "api", label: "Automation & APIs" },
  { id: "enterprise", label: "Enterprise & Security" },
  { id: "commerce", label: "Commerce & BI" },
] as const;

type FilterId = (typeof FILTER_GROUPS)[number]["id"];

function matchesFilter(project: ProjectItem, filter: FilterId): boolean {
  if (filter === "all") return true;
  const cat = project.category.toLowerCase();
  if (filter === "ai") return cat.includes("ai") || cat.includes("chatbot") || cat.includes("content");
  if (filter === "api") return cat.includes("automation") || cat.includes("api");
  if (filter === "enterprise")
    return cat.includes("enterprise") || cat.includes("admin") || cat.includes("secure");
  if (filter === "commerce") return cat.includes("e-commerce") || cat.includes("analytics");
  return true;
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(
    () => projectsData.items.filter((p) => matchesFilter(p, activeFilter)),
    [activeFilter]
  );

  useEffect(() => {
    ensureGsapRegistered();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Section-level hand presence & master gallery scrub
      ScrollTrigger.create({
        trigger: section,
        start: "top 80%",
        end: "bottom 85%",
        onUpdate: (self) => {
          handChoreography.updateSection("projects", self.progress, self.isActive);
        },
        onLeave: () => handChoreography.updateSection("projects", 1, false),
        onLeaveBack: () => handChoreography.updateSection("projects", 0, false),
      });

      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            end: "top 58%",
            scrub: 0.5,
          },
        }
      );

      // Per-project card individual hand-assembled timeline (screenshot -> border -> title -> badges -> actions)
      const cards = section.querySelectorAll<HTMLElement>("[data-project-card]");
      cards.forEach((card, idx) => {
        const media = card.querySelector<HTMLElement>("[data-project-media]");
        const stroke = card.querySelector<SVGRectElement>("[data-project-stroke]");
        const titleEl = card.querySelector<HTMLElement>("[data-project-title]");
        const titleCursor = card.querySelector<HTMLElement>("[data-project-cursor]");
        const fullTitle = titleEl?.dataset.fullTitle ?? "";
        const badges = card.querySelectorAll<HTMLElement>("[data-project-badge]");
        const actions = card.querySelector<HTMLElement>("[data-project-actions]");
        const fromLeft = idx % 2 === 0;

        gsap.set(card, { opacity: 0, y: 34 });
        if (media) {
          gsap.set(media, {
            opacity: 0,
            x: fromLeft ? -56 : 56,
            y: -14,
            rotateZ: fromLeft ? -2.2 : 2.2,
            scale: 0.92,
          });
        }
        gsap.set(badges, { opacity: 0, scale: 0.85, y: 10 });
        if (actions) gsap.set(actions, { opacity: 0, y: 14 });

        const cardTl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            end: "top 40%",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        cardTl.to(card, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, 0);

        if (media) {
          cardTl.to(
            media,
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotateZ: 0,
              scale: 1,
              duration: 0.38,
              ease: "power3.out",
            },
            0.05
          );
        }

        if (stroke) {
          addStrokeDraw(cardTl, stroke, 0.2, 0.35);
        }

        if (titleEl && fullTitle) {
          addScrubTypewriter(cardTl, titleEl, fullTitle, 0.28, 0.4, titleCursor);
        }

        if (badges.length > 0) {
          cardTl.to(
            badges,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              stagger: 0.04,
              duration: 0.24,
              ease: "power2.out",
            },
            0.55
          );
        }

        if (actions) {
          cardTl.to(
            actions,
            { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" },
            0.72
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, [visibleProjects]);

  useEffect(() => {
    const timer = setTimeout(() => ScrollTrigger.refresh(), 80);
    return () => clearTimeout(timer);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0d0e12] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          ref={headerRef}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <div className="text-xs font-mono tracking-[0.22em] text-[#d6c3a5] uppercase">
              {projectsData.eyebrow}
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#f5f2ec] sm:text-5xl">
              {projectsData.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#a0a7b4] sm:text-base">
              {projectsData.subheading}
            </p>
            <p className="mt-2 text-xs font-mono text-[#7c8391]">
              {projectsData.disclaimerNote}
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTER_GROUPS.map((group) => {
              const active = activeFilter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveFilter(group.id)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "border-[#d6c3a5] bg-[#d6c3a5] text-[#0b0c0e]"
                      : "border-white/10 bg-white/[0.03] text-[#aeb5c2] hover:border-[#d6c3a5]/40 hover:text-[#f5f2ec]"
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Bento & Split Showcase Grid */}
        <div className="mt-14 grid gap-7 lg:grid-cols-12">
          {visibleProjects.map((project, idx) => {
            const isFeaturedWide = project.layoutVariant === "featured-wide";
            const isEditorialSplit = project.layoutVariant === "editorial-split";
            const isTallGallery = project.layoutVariant === "tall-gallery";

            const colSpanClass = isFeaturedWide
              ? "lg:col-span-12"
              : isEditorialSplit
                ? "lg:col-span-7"
                : isTallGallery
                  ? "lg:col-span-5"
                  : "lg:col-span-6";

            return (
              <article
                key={project.id}
                data-project-card
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#12141a] p-5 sm:p-7 ${colSpanClass}`}
              >
                <CraftedBorderFrame
                  data-project-stroke
                  rx={16}
                  strokeColor="rgba(214, 195, 165, 0.42)"
                />

                <div
                  className={`grid gap-6 ${
                    isFeaturedWide
                      ? "lg:grid-cols-12 lg:items-center lg:gap-9"
                      : "grid-cols-1"
                  }`}
                >
                  {/* Project Media Pedestal */}
                  <div
                    data-project-media
                    className={`relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#0a0b0e] ${
                      isFeaturedWide
                        ? idx % 2 === 0
                          ? "lg:col-span-7"
                          : "lg:order-2 lg:col-span-7"
                        : ""
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden ${
                        isTallGallery ? "aspect-[4/3]" : "aspect-[16/10]"
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 95vw, 680px"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0c0e]/70 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0c0e]/80 px-3 py-1 text-[10px] font-mono tracking-[0.16em] text-[#e8dfd1] uppercase backdrop-blur-sm">
                        <span>{project.indexLabel}</span>
                        <span className="text-white/30">/</span>
                        <span className="text-[#d6c3a5]">{project.category}</span>
                      </div>
                    </div>
                  </div>

                  {/* Project Copy, Tech Badges & Actions */}
                  <div
                    className={`flex flex-col justify-between ${
                      isFeaturedWide
                        ? idx % 2 === 0
                          ? "lg:col-span-5"
                          : "lg:order-1 lg:col-span-5"
                        : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#8b92a0]">
                        <span>SHOWCASE CONCEPT</span>
                        <span className="text-[#d6c3a5]">
                          {project.layoutVariant.replace("-", " ").toUpperCase()}
                        </span>
                      </div>

                      <h3 className="mt-3 min-h-[2.25rem] text-2xl font-semibold tracking-tight text-[#f5f2ec] sm:text-3xl">
                        <span
                          data-project-title
                          data-full-title={project.title}
                        >
                          {project.title}
                        </span>
                        <span
                          data-project-cursor
                          aria-hidden="true"
                          className="ml-0.5 inline-block h-6 w-[2px] translate-y-1 bg-[#d6c3a5] opacity-0"
                        />
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#a6adb9]">
                        {project.summary}
                      </p>

                      {isFeaturedWide && (
                        <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-[#c7cdd6]">
                          {project.highlights.slice(0, 2).map((hl) => (
                            <li key={hl} className="flex items-start gap-2">
                              <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d6c3a5]" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6">
                      {/* Technology Badges */}
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            data-project-badge
                            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-[#d8d3c8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Project Action Buttons */}
                      <div
                        data-project-actions
                        className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-full bg-[#d6c3a5] px-4 py-2 text-xs font-semibold text-[#0b0c0e] transition-transform hover:-translate-y-0.5 hover:bg-[#e4d4ba]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Inspect Architecture
                        </button>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.025] px-4 py-2 text-xs font-medium text-[#e7e2d9] transition-colors hover:border-[#d6c3a5]/45"
                        >
                          <Code2 className="h-3.5 w-3.5 text-[#d6c3a5]" />
                          Repository
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Architecture Case-Study Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/12 bg-[#111318] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#e5e0d7] hover:border-[#d6c3a5]/50"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-[11px] font-mono tracking-[0.2em] text-[#d6c3a5] uppercase">
              {selectedProject.indexLabel} {"//"} {selectedProject.category}
            </div>
            <h3 className="mt-2 text-2xl font-semibold text-[#f5f2ec] sm:text-3xl">
              {selectedProject.title}
            </h3>

            <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-xl border border-white/10 bg-[#0b0c0e]">
              <Image
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fill
                sizes="(max-width: 768px) 95vw, 720px"
                className="object-cover"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#b9c0cc] sm:text-base">
              {selectedProject.description}
            </p>

            <div className="mt-6">
              <div className="text-xs font-mono tracking-[0.16em] text-[#8d94a0] uppercase">
                Key Architectural Highlights
              </div>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2.5 text-sm text-[#e6e0d6]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d6c3a5]" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.technologies.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-mono text-[#e2d6c2]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <span className="text-xs font-mono text-[#7c8390]">
                Editable showcase concept in src/data/projects.ts
              </span>
              <a
                href={selectedProject.liveUrl}
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-2 rounded-full bg-[#d6c3a5] px-5 py-2.5 text-xs font-semibold text-[#0b0c0e] hover:bg-[#e5d6bd]"
              >
                Discuss Similar Architecture
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
