"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { skillsData } from "@/data";
import { ensureGsapRegistered, gsap } from "@/lib/gsapRegistry";
import { handChoreography } from "@/lib/handChoreography";

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const strengthsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll("[data-skill-card]") ?? [];
      const bars = gridRef.current?.querySelectorAll("[data-skill-bar]") ?? [];
      const pills = strengthsRef.current?.querySelectorAll("[data-strength]") ?? [];

      gsap.set(headerRef.current, { opacity: 0, y: 24 });
      cards.forEach((card, i) => {
        const fromLeft = i % 2 === 0;
        gsap.set(card, {
          opacity: 0,
          x: fromLeft ? -55 : 55,
          y: -18,
          rotateZ: fromLeft ? -2.5 : 2.5,
          scale: 0.9,
        });
      });
      gsap.set(bars, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(pills, { opacity: 0, y: 16 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 84%",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            handChoreography.updateSection("skills", self.progress, self.isActive);
          },
          onLeave: () => handChoreography.updateSection("skills", 1, false),
          onLeaveBack: () => handChoreography.updateSection("skills", 0, false),
        },
      });

      tl.to(headerRef.current, { opacity: 1, y: 0, duration: 0.14 }, 0.02);

      // Hands sequentially pick & set each of the 11 technology cards one by one
      cards.forEach((card, idx) => {
        const startAt = 0.08 + idx * 0.062;
        tl.to(
          card,
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotateZ: 0,
            scale: 1,
            duration: 0.14,
            ease: "power3.out",
          },
          startAt
        );
        if (bars[idx]) {
          tl.to(
            bars[idx],
            {
              scaleX: 1,
              duration: 0.12,
              ease: "power2.out",
            },
            startAt + 0.06
          );
        }
      });

      tl.to(
        pills,
        {
          opacity: 1,
          y: 0,
          stagger: 0.03,
          duration: 0.14,
          ease: "power2.out",
        },
        0.78
      );

      // Hands exit cleanly
      tl.to({}, { duration: 0.1 }, 0.9);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0b0c0e] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={headerRef} className="max-w-3xl">
          <div className="text-xs font-mono tracking-[0.22em] text-[#d6c3a5] uppercase">
            {skillsData.eyebrow}
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#f5f2ec] sm:text-5xl">
            {skillsData.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#a0a7b4] sm:text-base">
            {skillsData.subheading}
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {skillsData.items.map((skill, idx) => (
            <div
              key={skill.id}
              data-skill-card
              className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#12141a] p-5 transition-colors duration-300 hover:border-[#d6c3a5]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono tracking-[0.18em] text-[#8c93a0] uppercase">
                    {skill.category}
                  </span>
                  <span className="rounded border border-[#d6c3a5]/25 bg-[#d6c3a5]/[0.07] px-2 py-0.5 text-[10px] font-mono text-[#e2d0b4]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#f5f2ec]">
                  {skill.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9aa1ae]">
                  {skill.summary}
                </p>
              </div>

              <div className="mt-5 pt-3">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#888f9c]">{skill.focusTag}</span>
                  <span className="text-[#d6c3a5]">{skill.proficiency}%</span>
                </div>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    data-skill-bar
                    style={{ width: `${skill.proficiency}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-[#b89f79] to-[#e6d5b8]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Core Production Strengths Strip */}
        <div
          ref={strengthsRef}
          className="mt-10 rounded-2xl border border-white/[0.07] bg-white/[0.015] p-6"
        >
          <div className="text-[11px] font-mono tracking-[0.18em] text-[#8d94a0] uppercase">
            Engineering &amp; Codebase Capabilities
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skillsData.coreStrengths.map((item) => (
              <div
                key={item}
                data-strength
                className="flex items-center gap-2.5 text-sm text-[#e6e0d6]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#d6c3a5]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
