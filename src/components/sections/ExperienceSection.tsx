"use client";

import { useEffect, useRef } from "react";
import { Briefcase, Calendar, Shield } from "lucide-react";
import { experienceData } from "@/data";
import {
  addStrokeDraw,
  ensureGsapRegistered,
  gsap,
} from "@/lib/gsapRegistry";
import { handChoreography } from "@/lib/handChoreography";
import { CraftedBorderFrame } from "@/components/ui/CraftedBorderFrame";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<SVGLineElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = listRef.current?.querySelectorAll("[data-exp-card]") ?? [];
      const nodes = listRef.current?.querySelectorAll("[data-exp-node]") ?? [];
      const strokes = listRef.current?.querySelectorAll<SVGRectElement>("[data-exp-stroke]") ?? [];

      gsap.set(headerRef.current, { opacity: 0, y: 24 });
      gsap.set(nodes, { scale: 0, opacity: 0 });
      cards.forEach((card, i) => {
        gsap.set(card, {
          opacity: 0,
          x: i % 2 === 0 ? 75 : -75,
          rotateZ: i % 2 === 0 ? 1.5 : -1.5,
          scale: 0.94,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 84%",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            handChoreography.updateSection("experience", self.progress, self.isActive);
          },
          onLeave: () => handChoreography.updateSection("experience", 1, false),
          onLeaveBack: () => handChoreography.updateSection("experience", 0, false),
        },
      });

      tl.to(headerRef.current, { opacity: 1, y: 0, duration: 0.14 }, 0.02);

      // Left hand traces vertical timeline spine downward
      addStrokeDraw(tl, spineRef.current, 0.08, 0.72);

      // Right/Left hands snap nodes and place TS Ventures & 4XCode cards
      cards.forEach((card, idx) => {
        const at = 0.18 + idx * 0.32;
        if (nodes[idx]) {
          tl.to(
            nodes[idx],
            { scale: 1, opacity: 1, duration: 0.12, ease: "back.out(2)" },
            at
          );
        }
        tl.to(
          card,
          {
            opacity: 1,
            x: 0,
            rotateZ: 0,
            scale: 1,
            duration: 0.24,
            ease: "power3.out",
          },
          at + 0.05
        );
        if (strokes[idx]) {
          addStrokeDraw(tl, strokes[idx], at + 0.12, 0.22);
        }
      });

      tl.to({}, { duration: 0.12 }, 0.88);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0b0c0e] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div ref={headerRef} className="max-w-3xl">
          <div className="text-xs font-mono tracking-[0.22em] text-[#d6c3a5] uppercase">
            {experienceData.eyebrow}
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#f5f2ec] sm:text-5xl">
            {experienceData.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#a0a7b4] sm:text-base">
            {experienceData.subheading}
          </p>
        </div>

        {/* Vertical Timeline Spine + Role Cards */}
        <div ref={listRef} className="relative mt-16 pl-7 sm:pl-12">
          {/* Hand-drawn SVG Timeline Spine */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-2.5 w-3 overflow-visible sm:left-4"
            preserveAspectRatio="none"
          >
            <line
              ref={spineRef}
              x1="4"
              y1="0"
              x2="4"
              y2="100%"
              stroke="rgba(214, 195, 165, 0.48)"
              strokeWidth="1.5"
              pathLength={100}
            />
          </svg>

          <div className="space-y-10">
            {experienceData.items.map((exp) => {
              const isCurrent = exp.status === "Current";
              return (
                <div key={exp.id} className="relative">
                  {/* Timeline Node */}
                  <div
                    data-exp-node
                    className={`absolute top-7 -left-[1.65rem] flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[2.55rem] ${
                      isCurrent
                        ? "border-emerald-400 bg-[#0b0c0e]"
                        : "border-[#d6c3a5] bg-[#0b0c0e]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isCurrent ? "bg-emerald-400" : "bg-[#d6c3a5]"
                      }`}
                    />
                  </div>

                  {/* Experience Card */}
                  <article
                    data-exp-card
                    className="relative rounded-2xl border border-white/[0.08] bg-[#12141a] p-6 sm:p-8"
                  >
                    <CraftedBorderFrame
                      data-exp-stroke
                      rx={16}
                      strokeColor="rgba(214, 195, 165, 0.38)"
                    />

                    <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-5 sm:flex-row sm:items-center">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[11px] font-mono ${
                              isCurrent
                                ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-300"
                                : "border-[#d6c3a5]/30 bg-[#d6c3a5]/10 text-[#e5d4b7]"
                            }`}
                          >
                            <Briefcase className="h-3 w-3" />
                            {exp.status}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8c93a0]">
                            <Calendar className="h-3.5 w-3.5" />
                            {exp.period} · {exp.durationLabel}
                          </span>
                        </div>

                        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#f5f2ec] sm:text-3xl">
                          {exp.company}
                        </h3>
                        <div className="mt-1 font-serif text-lg italic text-[#d6c3a5]">
                          {exp.role}
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 self-start rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2 text-xs font-mono text-[#aeb5c2] sm:self-center">
                        <Shield className="h-3.5 w-3.5 text-[#d6c3a5]" />
                        Production Engineering
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#adb4c0] sm:text-base">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border border-white/[0.05] bg-white/[0.015] p-3.5 text-xs leading-relaxed text-[#cfd5df] sm:text-sm"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d6c3a5]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.stackFocus.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-[#ddd5c8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
