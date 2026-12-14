"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { aboutData } from "@/data";
import {
  addScrubTypewriter,
  addStrokeDraw,
  ensureGsapRegistered,
  gsap,
} from "@/lib/gsapRegistry";
import { handChoreography } from "@/lib/handChoreography";
import { CraftedBorderFrame } from "@/components/ui/CraftedBorderFrame";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const narrativeTitleRef = useRef<HTMLHeadingElement>(null);
  const narrativeCursorRef = useRef<HTMLSpanElement>(null);
  const paragraphsRef = useRef<HTMLDivElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const imageStrokeRef = useRef<SVGRectElement>(null);
  const capabilitiesRef = useRef<HTMLDivElement>(null);
  const credentialsRef = useRef<HTMLDivElement>(null);
  const dividerLineRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const capCards = capabilitiesRef.current?.querySelectorAll("[data-cap-card]");
      const credCards = credentialsRef.current?.querySelectorAll("[data-cred-card]");
      const paraItems = paragraphsRef.current?.querySelectorAll("[data-para]");

      gsap.set(headerRef.current, { opacity: 0, x: -75, rotateZ: -1.5 });
      gsap.set(paraItems ?? [], { opacity: 0, y: 20 });
      gsap.set(imageCardRef.current, {
        opacity: 0,
        x: 95,
        y: -18,
        rotateY: -10,
        scale: 0.92,
      });
      gsap.set(capCards ?? [], { opacity: 0, y: 28, scale: 0.94 });
      gsap.set(credCards ?? [], { opacity: 0, x: -32, scale: 0.95 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          end: "bottom 86%",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            handChoreography.updateSection("about", self.progress, self.isActive);
          },
          onLeave: () => handChoreography.updateSection("about", 1, false),
          onLeaveBack: () => handChoreography.updateSection("about", 0, false),
        },
      });

      // 1. Left hand brings in section heading; Right hand types narrative title
      tl.to(
        headerRef.current,
        { opacity: 1, x: 0, rotateZ: 0, duration: 0.18, ease: "power3.out" },
        0.04
      );
      addScrubTypewriter(
        tl,
        narrativeTitleRef.current,
        aboutData.narrativeTitle,
        0.08,
        0.24,
        narrativeCursorRef.current
      );
      tl.to(
        paraItems ?? [],
        { opacity: 1, y: 0, stagger: 0.06, duration: 0.18, ease: "power2.out" },
        0.2
      );

      // 2. Right hand places workspace studio photo & draws border
      tl.to(
        imageCardRef.current,
        {
          opacity: 1,
          x: 0,
          y: 0,
          rotateY: 0,
          scale: 1,
          duration: 0.24,
          ease: "power3.out",
        },
        0.34
      );
      addStrokeDraw(tl, imageStrokeRef.current, 0.4, 0.2);

      // Decorative SVG divider line
      addStrokeDraw(tl, dividerLineRef.current, 0.48, 0.22);

      // 3. Hands place Capability cards and Experience/Education Credential cards
      tl.to(
        capCards ?? [],
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.055,
          duration: 0.22,
          ease: "power3.out",
        },
        0.5
      );
      tl.to(
        credCards ?? [],
        {
          opacity: 1,
          x: 0,
          scale: 1,
          stagger: 0.05,
          duration: 0.2,
          ease: "power3.out",
        },
        0.64
      );

      // Tail buffer for hands to exit cleanly
      tl.to({}, { duration: 0.14 }, 0.86);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0d0e12] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={headerRef} className="max-w-3xl">
          <div className="text-xs font-mono tracking-[0.22em] text-[#d6c3a5] uppercase">
            {aboutData.eyebrow}
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#f5f2ec] sm:text-5xl">
            {aboutData.heading}
          </h2>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
          {/* Narrative & Capabilities */}
          <div className="lg:col-span-7">
            <h3 className="min-h-[3.5rem] font-serif text-2xl italic text-[#e8dfd0] sm:text-3xl">
              <span ref={narrativeTitleRef} />
              <span
                ref={narrativeCursorRef}
                aria-hidden="true"
                className="ml-1 inline-block h-6 w-[2px] translate-y-1 bg-[#d6c3a5] opacity-0"
              />
            </h3>

            <div ref={paragraphsRef} className="mt-6 space-y-4">
              {aboutData.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  data-para
                  className="text-sm leading-relaxed text-[#a8afb9] sm:text-base"
                >
                  {text}
                </p>
              ))}
            </div>

            {/* Hand-drawn decorative divider */}
            <svg
              aria-hidden="true"
              className="my-9 h-4 w-full overflow-visible"
              preserveAspectRatio="none"
            >
              <line
                ref={dividerLineRef}
                x1="0"
                y1="8"
                x2="100%"
                y2="8"
                stroke="rgba(214, 195, 165, 0.35)"
                strokeWidth="1"
                pathLength={100}
              />
            </svg>

            {/* Capability Pillars */}
            <div
              ref={capabilitiesRef}
              className="grid gap-4 sm:grid-cols-2"
            >
              {aboutData.capabilities.map((cap) => (
                <div
                  key={cap.id}
                  data-cap-card
                  className="rounded-xl border border-white/[0.08] bg-[#13151b] p-5 transition-colors hover:border-[#d6c3a5]/35"
                >
                  <div className="text-[11px] font-mono tracking-[0.18em] text-[#d6c3a5]">
                    {cap.code}
                  </div>
                  <h4 className="mt-2 text-base font-semibold text-[#f3efe8]">
                    {cap.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#9ca3af] sm:text-sm">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Studio Workspace Image & Credential Cards */}
          <div className="space-y-6 lg:col-span-5">
            <div
              ref={imageCardRef}
              className="relative rounded-2xl border border-white/[0.09] bg-[#12141a] p-3"
            >
              <CraftedBorderFrame
                ref={imageStrokeRef}
                rx={16}
                strokeColor="rgba(214, 195, 165, 0.5)"
              />
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#0b0c0e]">
                <Image
                  src={aboutData.workspaceImage}
                  alt={aboutData.workspaceImageAlt}
                  fill
                  sizes="(max-width: 1024px) 95vw, 480px"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-[11px] font-mono text-[#9ca3af]">
                <span>{aboutData.workspaceCaption}</span>
                <span className="text-[#d6c3a5]">STUDIO // 01</span>
              </div>
            </div>

            <div
              ref={credentialsRef}
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {aboutData.credentials.map((cred) => (
                <div
                  key={cred.id}
                  data-cred-card
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
                >
                  <div className="text-[10px] font-mono tracking-[0.16em] text-[#888f9b] uppercase">
                    {cred.label}
                  </div>
                  <div className="mt-1.5 text-base font-semibold text-[#f4f0e8]">
                    {cred.value}
                  </div>
                  <div className="mt-1 text-xs text-[#9ca3af]">{cred.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
