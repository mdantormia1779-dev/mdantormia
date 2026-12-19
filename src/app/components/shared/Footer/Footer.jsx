"use client";

import React from "react";
import Link from "next/link";
import {
  FaArrowUp,
  FaChevronRight,
  FaDownload,
  FaEnvelope,
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import { FiArrowUpRight, FiSend } from "react-icons/fi";
import {
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTypescript,
} from "react-icons/si";

/* =====================================================
   EDIT YOUR DETAILS HERE
   ===================================================== */

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Me", href: "/about" },
  { name: "All Projects", href: "/project" },
  { name: "Contact", href: "/contact" },
];

const CONTACTS = [
  {
    Icon: FaEnvelope,
    label: "mdantormia1779@gmail.com",
    href: "mailto:mdantormia1779@gmail.com",
  },
  {
    Icon: FaPhoneAlt,
    label: "+8801318964063",
    href: "tel:+8801318964063",
  },
  {
    Icon: FaMapMarkerAlt,
    label: "Dhaka, Bangladesh",
    href: "",
  },
];

// hover = brand color shown when you hover the button
const SOCIAL_LINKS = [
  {
    name: "GitHub",
    Icon: FaGithub,
    href: "https://github.com/mdantormia1779-dev",
    hover: "hover:text-white hover:border-white/40 hover:bg-white/10",
  },
  {
    name: "LinkedIn",
    Icon: FaLinkedin,
    href: "https://www.linkedin.com/in/mdantormia",
    hover: "hover:text-[#0A66C2] hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/10",
  },
  {
    name: "Facebook",
    Icon: FaFacebook,
    href: "https://www.facebook.com/md.antormia.1779",
    hover: "hover:text-[#1877F2] hover:border-[#1877F2]/50 hover:bg-[#1877F2]/10",
  },
];

const STACK = [
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
];

/* =====================================================
   SMALL PIECES
   ===================================================== */

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]";

const ColumnTitle = ({ children }) => (
  <h3 className="mb-5 flex items-center gap-3 text-base font-bold text-white">
    <span
      aria-hidden="true"
      className="h-4 w-1 rounded-full bg-gradient-to-b from-[#38BDF8] to-[#2563EB]"
    />
    {children}
  </h3>
);

/* =====================================================
   FOOTER
   ===================================================== */

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-400/15 bg-[#0B1526] text-[#CBD5E1]">
      {/* Top accent line + glow */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-28 w-[32rem] -translate-x-1/2 rounded-full bg-[#38BDF8]/10 blur-3xl"
      />
      {/* Soft dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148,163,184,0.18) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "linear-gradient(to bottom, black, transparent 70%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 70%)",
        }}
      />
      {/* Big watermark name */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[18vw] font-black leading-none tracking-tighter text-white/[0.025] lg:text-[11rem]"
      >
        Antor Mia
      </div>

      <div className="container relative z-10 mx-auto max-w-6xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        {/* ============ CTA BAND ============ */}
        <div className="relative mb-16 overflow-hidden rounded-3xl border border-[#38BDF8]/25 bg-gradient-to-br from-[#38BDF8]/15 via-[#11223A]/80 to-[#2563EB]/10 px-6 py-10 sm:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#38BDF8]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 rounded-full border border-[#38BDF8]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-1/4 h-44 w-72 rounded-full bg-[#38BDF8]/10 blur-3xl"
          />

          <div className="relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Have a project in mind?
              </h2>
              <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
                Let’s build something great together.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className={`group inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#0B1526] shadow-lg shadow-[#38BDF8]/25 transition-colors hover:bg-[#7DD3FC] ${focusRing}`}
              >
                <FiSend aria-hidden="true" />
                Get in touch
                <FiArrowUpRight
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href="/api/cv/download"
                download
                className={`inline-flex items-center gap-2 rounded-xl border border-slate-400/25 bg-[#0B1526]/60 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-[#38BDF8]/50 hover:bg-[#182F4D] ${focusRing}`}
              >
                <FaDownload className="text-[#38BDF8]" aria-hidden="true" />
                Resume
              </a>
            </div>
          </div>
        </div>

        {/* ============ MAIN GRID ============ */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-16">
          {/* Brand */}
          <div className="space-y-5 md:col-span-5">
            <Link
              href="/"
              className={`inline-flex items-center gap-3 rounded-lg ${focusRing}`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38BDF8] via-[#38BDF8]/40 to-[#2563EB] p-[2px] shadow-lg shadow-[#38BDF8]/25">
                <span className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#0B1526] text-xl font-extrabold text-white">
                  A
                </span>
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Md Antor Mia<span className="text-[#38BDF8]">.</span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              Full-Stack Developer building fast, scalable web and mobile apps.
            </p>

            {/* Stack icons */}
            <ul className="flex flex-wrap gap-2" aria-label="Main technologies">
              {STACK.map(({ name, Icon, color }) => (
                <li
                  key={name}
                  title={name}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/15 bg-[#11223A]/80 transition-colors hover:border-[#38BDF8]/40"
                >
                  <Icon size={16} style={{ color }} aria-label={name} />
                </li>
              ))}
            </ul>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to work
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <ColumnTitle>Navigation</ColumnTitle>
            <ul className="space-y-1">
              {NAV_LINKS.map(({ name, href }) => (
                <li key={name}>
                  <Link
                    href={href}
                    className={`group flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-[#CBD5E1] transition-colors hover:bg-[#11223A]/80 hover:text-white ${focusRing}`}
                  >
                    <FaChevronRight
                      size={10}
                      className="text-[#38BDF8]/60 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <ColumnTitle>Contact</ColumnTitle>
            <ul className="space-y-3">
              {CONTACTS.map(({ Icon, label, href }) => {
                const content = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/10 text-[#38BDF8] ring-1 ring-[#38BDF8]/20 transition-colors group-hover:bg-[#38BDF8]/20">
                      <Icon size={14} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 break-words text-sm">{label}</span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        className={`group flex items-center gap-3 rounded-lg text-[#CBD5E1] transition-colors hover:text-white ${focusRing}`}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-3 text-[#CBD5E1]">
                        {content}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex items-center gap-2">
              {SOCIAL_LINKS.map(({ name, Icon, href, hover }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border border-slate-400/20 bg-[#11223A]/85 text-[#CBD5E1] transition-all duration-300 hover:-translate-y-1 ${hover} ${focusRing}`}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ============ BOTTOM BAR ============ */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-400/15 pt-8 text-xs text-[#94A3B8] sm:flex-row">
          <p>© {new Date().getFullYear()} Md Antor Mia. All rights reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className={`group inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-400/20 bg-[#11223A]/85 py-1.5 pl-4 pr-1.5 text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/50 hover:text-white ${focusRing}`}
          >
            Back to top
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#38BDF8] text-[#0B1526] transition-transform group-hover:-translate-y-0.5">
              <FaArrowUp size={11} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;