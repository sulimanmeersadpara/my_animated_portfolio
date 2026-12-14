"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { contactData, profileData } from "@/data";
import {
  addScrubTypewriter,
  addStrokeDraw,
  ensureGsapRegistered,
  gsap,
} from "@/lib/gsapRegistry";
import { handChoreography } from "@/lib/handChoreography";
import { CraftedBorderFrame } from "@/components/ui/CraftedBorderFrame";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const linksWrapRef = useRef<HTMLDivElement>(null);
  const formWrapRef = useRef<HTMLDivElement>(null);
  const formStrokeRef = useRef<SVGRectElement>(null);
  const submitBtnRef = useRef<HTMLButtonElement>(null);

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    ensureGsapRegistered();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const linkCards = linksWrapRef.current?.querySelectorAll("[data-contact-link]") ?? [];

      gsap.set(linkCards, { opacity: 0, x: -45, scale: 0.94 });
      gsap.set(formWrapRef.current, { opacity: 0, x: 55, scale: 0.95 });
      gsap.set(submitBtnRef.current, { opacity: 0, y: 18, scale: 0.94 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          end: "bottom 92%",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            handChoreography.updateSection("contact", self.progress, self.isActive);
          },
          onLeave: () => handChoreography.updateSection("contact", 1, false),
          onLeaveBack: () => handChoreography.updateSection("contact", 0, false),
        },
      });

      addScrubTypewriter(
        tl,
        headingRef.current,
        contactData.heading,
        0.04,
        0.26,
        cursorRef.current
      );

      tl.to(
        linkCards,
        {
          opacity: 1,
          x: 0,
          scale: 1,
          stagger: 0.06,
          duration: 0.22,
          ease: "power3.out",
        },
        0.16
      );

      tl.to(
        formWrapRef.current,
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.28,
          ease: "power3.out",
        },
        0.34
      );
      addStrokeDraw(tl, formStrokeRef.current, 0.4, 0.28);

      tl.to(
        submitBtnRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.18,
          ease: "back.out(1.6)",
        },
        0.68
      );

      tl.to({}, { duration: 0.14 }, 0.86);
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill out your name, email address, and project brief.");
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0d0e12] pt-24 pb-16 sm:pt-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Heading, Email & Social Links */}
          <div className="lg:col-span-5">
            <div className="text-xs font-mono tracking-[0.22em] text-[#d6c3a5] uppercase">
              {contactData.eyebrow}
            </div>

            <h2 className="mt-3 min-h-[4rem] text-3xl font-semibold tracking-tight text-[#f5f2ec] sm:text-5xl">
              <span ref={headingRef} />
              <span
                ref={cursorRef}
                aria-hidden="true"
                className="ml-1 inline-block h-8 w-[2px] translate-y-1 bg-[#d6c3a5] opacity-0"
              />
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#a2a9b5] sm:text-base">
              {contactData.subheading}
            </p>

            <div ref={linksWrapRef} className="mt-8 space-y-3">
              {/* Direct Email Card */}
              <div
                data-contact-link
                className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#12141a] p-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#d6c3a5]/30 bg-[#d6c3a5]/10 text-[#d6c3a5]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono tracking-[0.16em] text-[#888f9c] uppercase">
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${contactData.email}`}
                      className="block truncate text-sm font-medium text-[#f4f0e8] hover:text-[#d6c3a5]"
                    >
                      {contactData.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-mono text-[#d8d3c8] hover:border-[#d6c3a5]/45"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Social Links */}
              {contactData.socials.map((soc) => (
                <a
                  key={soc.id}
                  data-contact-link
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#12141a] p-4 transition-colors hover:border-[#d6c3a5]/45"
                >
                  <div>
                    <div className="text-[10px] font-mono tracking-[0.16em] text-[#888f9c] uppercase">
                      {soc.label}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-[#f4f0e8] group-hover:text-[#d6c3a5]">
                      {soc.handle}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8c93a0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d6c3a5]" />
                </a>
              ))}
            </div>

            <div className="mt-6 text-xs font-mono text-[#7f8693]">
              {contactData.availabilityNote} · {contactData.responseTime}
            </div>
          </div>

          {/* Right Column: Interactive Hand-Assembled Contact Form */}
          <div className="lg:col-span-7">
            <div
              ref={formWrapRef}
              className="relative rounded-2xl border border-white/[0.08] bg-[#12141a] p-6 sm:p-9"
            >
              <CraftedBorderFrame
                ref={formStrokeRef}
                rx={16}
                strokeColor="rgba(214, 195, 165, 0.45)"
              />

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-400/10 text-emerald-300">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-[#f5f2ec]">
                    Brief Ready for Transmission
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#a4abb7]">
                    Thank you, {name}. Connect this form handler to your preferred
                    API route or email endpoint (e.g. Resend / FastAPI webhook) to
                    receive submissions directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-6 rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-[#efe8dc] hover:border-[#d6c3a5]"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-mono tracking-[0.16em] text-[#9aa1ae] uppercase"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Mercer"
                        className="mt-2 w-full rounded-xl border border-white/[0.09] bg-[#0b0c0e] px-4 py-3 text-sm text-[#f4f0e8] placeholder-[#5a616e] outline-none transition-colors focus:border-[#d6c3a5]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-mono tracking-[0.16em] text-[#9aa1ae] uppercase"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="mt-2 w-full rounded-xl border border-white/[0.09] bg-[#0b0c0e] px-4 py-3 text-sm text-[#f4f0e8] placeholder-[#5a616e] outline-none transition-colors focus:border-[#d6c3a5]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-brief"
                      className="block text-[11px] font-mono tracking-[0.16em] text-[#9aa1ae] uppercase"
                    >
                      Project or System Scope
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the full-stack product, AI integration, security audit, or existing codebase enhancement you have in mind..."
                      className="mt-2 w-full resize-none rounded-xl border border-white/[0.09] bg-[#0b0c0e] px-4 py-3 text-sm text-[#f4f0e8] placeholder-[#5a616e] outline-none transition-colors focus:border-[#d6c3a5]"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-mono text-amber-300">{errorMsg}</p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="text-xs font-mono text-[#7c8391]">
                      Direct · Secure · Production-Minded
                    </span>
                    <button
                      ref={submitBtnRef}
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#d6c3a5] px-7 py-3 text-sm font-semibold text-[#0b0c0e] transition-transform hover:-translate-y-0.5 hover:bg-[#e4d4ba]"
                    >
                      <Send className="h-4 w-4" />
                      {contactData.ctaLabel}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Minimalist Footer */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs font-mono text-[#787f8c] sm:flex-row">
          <div>
            © 2026 {profileData.name} · {profileData.title}
          </div>
          <div>
            Crafted with Next.js, TypeScript, Tailwind CSS, GSAP ScrollTrigger &amp; Three.js
          </div>
        </footer>
      </div>
    </section>
  );
}
