"use client";

import { useEffect, useState } from "react";
import { profileData } from "@/data";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-30 transition-all duration-500 ${
        scrolled
          ? "bg-[#0b0c0e]/85 backdrop-blur-md border-b border-white/[0.08]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#hero"
          className="group flex items-center gap-3 text-xs font-mono tracking-[0.22em] text-[#e8e3da] uppercase"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#d6c3a5] transition-transform duration-300 group-hover:scale-125" />
          <span>{profileData.brandMark}</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] tracking-wide text-[#a3aab6] transition-colors duration-200 hover:text-[#f5f1ea]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[11px] font-mono text-[#a9b0bc]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {profileData.availability}
          </span>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d6c3a5]/35 bg-[#d6c3a5]/10 px-4 py-1.5 text-xs font-medium text-[#efe6d6] transition-all hover:border-[#d6c3a5] hover:bg-[#d6c3a5]/20"
          >
            Collaborate
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#e8e3da] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-b border-white/[0.08] bg-[#0b0c0e]/95 px-5 py-5 backdrop-blur-lg md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#d8d3c8] hover:text-[#d6c3a5]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
