"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { profileData } from "@/data";
import {
  addScrubTypewriter,
  addStrokeDraw,
  ensureGsapRegistered,
  gsap,
} from "@/lib/gsapRegistry";
import { handChoreography } from "@/lib/handChoreography";
import { CraftedBorderFrame } from "@/components/ui/CraftedBorderFrame";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameStrokeRef = useRef<SVGRectElement>(null);
  const statementBoxRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const portraitBlueprintRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitStrokeRef = useRef<SVGRectElement>(null);
  const telemetryRef = useRef<HTMLDivElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const disciplinesRef = useRef<HTMLDivElement>(null);
  const scrollPromptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Initial pre-assembled states (clean hero opening at scrollY=0, zero hands)
      gsap.set(statementBoxRef.current, { opacity: 0 });
      gsap.set(portraitWrapRef.current, {
        opacity: 0,
        x: 110,
        y: -24,
        rotateY: -14,
        rotateZ: 3,
        scale: 0.9,
      });
      gsap.set(telemetryRef.current, {
        opacity: 0,
        x: -85,
        y: 26,
        rotateZ: -2,
        scale: 0.94,
      });
      gsap.set(ctaWrapRef.current, { opacity: 0, y: 28, scale: 0.95 });
      gsap.set(disciplinesRef.current, { opacity: 0, y: 18 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=1150",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            handChoreography.updateSection("hero", self.progress, self.isActive);
          },
          onLeave: () => {
            handChoreography.updateSection("hero", 1, false);
          },
          onLeaveBack: () => {
            handChoreography.updateSection("hero", 0, false);
          },
        },
      });

      // Fade subtle scroll cue as crafting begins
      tl.to(scrollPromptRef.current, { opacity: 0, y: -10, duration: 0.1 }, 0.02);

      // 1. Left hand draws studio frame; Right hand types expanded statement
      addStrokeDraw(tl, frameStrokeRef.current, 0.08, 0.28);
      tl.to(statementBoxRef.current, { opacity: 1, duration: 0.06 }, 0.08);
      addScrubTypewriter(
        tl,
        statementRef.current,
        profileData.heroCraftedStatement,
        0.1,
        0.28,
        cursorRef.current
      );

      // 2. Right hand lifts & sets framed Portrait; Left hand sets Career Telemetry card
      tl.to(
        portraitBlueprintRef.current,
        { opacity: 0, duration: 0.12 },
        0.24
      );
      tl.to(
        portraitWrapRef.current,
        {
          opacity: 1,
          x: 0,
          y: 0,
          rotateY: 0,
          rotateZ: 0,
          scale: 1,
          duration: 0.26,
          ease: "power3.out",
        },
        0.36
      );
      addStrokeDraw(tl, portraitStrokeRef.current, 0.44, 0.22);

      tl.to(
        telemetryRef.current,
        {
          opacity: 1,
          x: 0,
          y: 0,
          rotateZ: 0,
          scale: 1,
          duration: 0.24,
          ease: "power3.out",
        },
        0.4
      );

      // 3. Hands snap CTAs and engineering discipline pills into place
      tl.to(
        ctaWrapRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.18,
          ease: "power2.out",
        },
        0.66
      );
      tl.to(
        disciplinesRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.16,
          ease: "power2.out",
        },
        0.72
      );

      // Final clean buffer (0.88 -> 1.0) while hands exit off-screen
      tl.to({}, { duration: 0.12 }, 0.88);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0b0c0e] pt-18 pb-8 sm:pt-20 sm:pb-10"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_55%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="relative rounded-2xl border border-white/[0.06] bg-white/[0.015] p-6 sm:p-9 lg:p-11">
          <CraftedBorderFrame
            ref={frameStrokeRef}
            rx={16}
            strokeColor="rgba(214, 195, 165, 0.5)"
          />

          {/* Subtle architectural corner marks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 -left-1.5 h-3 w-3 border-t border-l border-[#d6c3a5]/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-1.5 -bottom-1.5 h-3 w-3 border-r border-b border-[#d6c3a5]/60"
          />

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#d6c3a5]/25 bg-[#d6c3a5]/[0.07] px-3.5 py-1.5 text-[11px] font-mono tracking-[0.2em] text-[#e5d5ba] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#d6c3a5]" />
                {profileData.title}
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[#f5f2ec] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
                {profileData.name}
                <span className="mt-2 block font-serif text-2xl font-normal italic text-[#d6c3a5] sm:text-4xl">
                  Architecting Full-Stack &amp; AI Systems.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a8afb9] sm:text-lg">
                {profileData.heroLead}
              </p>

              {/* Hand-typed expanded architectural statement */}
              <div
                ref={statementBoxRef}
                className="mt-5 min-h-[3.25rem] border-l border-[#d6c3a5]/40 pl-4"
              >
                <p className="text-sm leading-relaxed text-[#e6dfd4] sm:text-base">
                  <span ref={statementRef} />
                  <span
                    ref={cursorRef}
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-[#d6c3a5] opacity-0"
                  />
                </p>
              </div>

              {/* Hand-placed Career Telemetry Strip */}
              <div
                ref={telemetryRef}
                className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {profileData.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/[0.08] bg-[#121419]/90 px-4 py-3"
                  >
                    <div className="text-[10px] font-mono tracking-[0.16em] text-[#848b98] uppercase">
                      {item.label}
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#f2eee7]">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Hand-aligned CTAs */}
              <div
                ref={ctaWrapRef}
                className="mt-7 flex flex-wrap items-center gap-4"
              >
                <a
                  href={profileData.primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#d6c3a5] px-6 py-3 text-sm font-semibold text-[#0b0c0e] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#e3d3b9]"
                >
                  {profileData.primaryCta.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={profileData.secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-[#ece7de] transition-colors hover:border-[#d6c3a5]/50 hover:bg-white/[0.06]"
                >
                  {profileData.secondaryCta.label}
                </a>
              </div>

              {/* Discipline Tags */}
              <div
                ref={disciplinesRef}
                className="mt-7 flex flex-wrap items-center gap-2"
              >
                {profileData.disciplines.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-[11px] font-mono text-[#9ba2ae]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Portrait Pedestal Column */}
            <div className="relative lg:col-span-5">
              {/* Subtle architectural blueprint pedestal visible cleanly at scrollY=0 */}
              <div
                ref={portraitBlueprintRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mx-auto hidden max-w-sm flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.08] bg-white/[0.01] p-6 text-center lg:flex"
              >
                <div className="h-12 w-12 rounded-full border border-[#d6c3a5]/25 bg-[#d6c3a5]/[0.04]" />
                <div className="mt-4 text-[11px] font-mono tracking-[0.2em] text-[#7c8391] uppercase">
                  Studio Frame // Ready
                </div>
                <div className="mt-1.5 max-w-[14rem] text-xs text-[#5d6472]">
                  Scroll down to watch the hands mount the studio portrait &amp; telemetry
                </div>
              </div>

              <div
                ref={portraitWrapRef}
                className="relative mx-auto max-w-sm rounded-2xl border border-white/[0.09] bg-[#111318] p-3 shadow-2xl"
              >
                <CraftedBorderFrame
                  ref={portraitStrokeRef}
                  rx={16}
                  strokeColor="rgba(214, 195, 165, 0.55)"
                />
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#0e1014]">
                  <Image
                    src={profileData.portraitImage}
                    alt={profileData.portraitAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 380px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b0c0e] via-[#0b0c0e]/70 to-transparent p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-mono tracking-[0.16em] text-[#d6c3a5] uppercase">
                          Production Craft
                        </div>
                        <div className="mt-0.5 text-sm font-medium text-[#f5f2ec]">
                          {profileData.location}
                        </div>
                      </div>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                        <ShieldCheck className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean opening scroll cue (fades out once hands start building) */}
        <div
          ref={scrollPromptRef}
          className="mt-5 flex items-center justify-center gap-2.5 text-xs font-mono tracking-[0.18em] text-[#8d94a0] uppercase"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#d6c3a5]" />
          <span>Scroll down — watch the studio hands craft each layer</span>
        </div>
      </div>
    </section>
  );
}
