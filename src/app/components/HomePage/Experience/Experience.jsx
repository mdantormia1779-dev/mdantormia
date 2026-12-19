"use client";

import React, { useEffect, useRef } from "react";
import {
  FaBriefcase,
  FaCalendarAlt,
  FaCheckCircle,
  FaGitAlt,
  FaLaptopCode,
  FaLayerGroup,
  FaMapMarkerAlt,
  FaUserCheck,
} from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import {
  SiJsonwebtokens,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* =====================================================
   EDIT YOUR DETAILS HERE
   logo: image in the public folder (optional). If empty, an icon is shown.
   ===================================================== */

const EXPERIENCES = [
  {
    badge: "Professional Internship",
    role: "Frontend Developer Intern",
    company: "JEVXO Software",
    logo: "/jevxo.jpg",
    Icon: FaBriefcase,
    duration: "2-Month Internship",
    location: "Remote / Bangladesh",
    responsibilities: [
      "Built responsive dashboards and reusable UI components using React.js and Next.js.",
      "Implemented modern UI styling with Tailwind CSS and ShadCN UI.",
      "Ensured code maintainability and version control using Git and GitHub workflows.",
    ],
    tools: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "ShadCN UI", "Git & GitHub"],
  },
  {
    badge: "Project-Based Experience",
    role: "MERN-Stack & Next.js Developer",
    company: "Smart Attendance System (SaaS Platform)",
    logo: "", // e.g. "/attendance.png"
    Icon: FaUserCheck,
    duration: "Project-Based Development",
    location: "Full-Stack Architecture",
    responsibilities: [
      "Developed an enterprise Smart Attendance System using Next.js, TypeScript, Prisma, and PostgreSQL.",
      "Integrated AI Face Recognition, Liveness Verification, and GPS Geofencing attendance tracking.",
      "Engineered secure authentication and mobile application bridges via React Native.",
    ],
    tools: ["Next.js", "TypeScript", "Prisma ORM", "PostgreSQL", "React Native", "Face Recognition", "JWT"],
  },
];

// Icons for tool chips. Tools not listed here get a generic icon.
const TOOL_ICONS = {
  "React.js": { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: RiNextjsFill, color: "#FFFFFF" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#38BDF8" },
  "Git & GitHub": { Icon: FaGitAlt, color: "#F05032" },
  "Prisma ORM": { Icon: SiPrisma, color: "#FFFFFF" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  "React Native": { Icon: SiReact, color: "#61DAFB" },
  JWT: { Icon: SiJsonwebtokens, color: "#F5426C" },
};

/* =====================================================
   COMPONENT
   ===================================================== */

const Experience = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Header + cards fade in
      gsap.fromTo(
        ".exp-reveal",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      // Timeline line draws itself downwards
      gsap.fromTo(
        ".exp-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.2,
          ease: "power2.out",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#0B1526] py-6 text-[#F1F5F9]"
    >
      {/* Background glow + soft dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-[#38BDF8]/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148,163,184,0.18) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "linear-gradient(to bottom, black, transparent 80%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 80%)",
        }}
      />

      <div className="container relative z-10 mx-auto border-b border-slate-400/15 px-4 pb-16 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <div className="exp-reveal mb-12 text-center md:text-left">
          <h2 className="flex items-center justify-center gap-3 text-2xl font-bold text-white sm:text-3xl md:justify-start md:text-4xl">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8] ring-1 ring-[#38BDF8]/20">
              <FaBriefcase size={18} aria-hidden="true" />
            </span>
            Work Experience
          </h2>
          <p className="mt-2 max-w-2xl text-sm font-normal text-[#94A3B8] sm:text-base">
            Real-world internship and full-stack project work.
          </p>
        </div>

        {/* TIMELINE */}
        <div className="relative pl-8 sm:pl-12">
          {/* Vertical line */}
          <span
            aria-hidden="true"
            className="exp-line absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-[#38BDF8] via-[#38BDF8]/40 to-transparent sm:left-[11px]"
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp) => {
              const { Icon } = exp;
              return (
                <div key={exp.role} className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-9 flex h-4 w-4 items-center justify-center rounded-full bg-[#0B1526] ring-2 ring-[#38BDF8] shadow-[0_0_14px_rgba(56,189,248,0.7)] sm:-left-12 sm:h-6 sm:w-6"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] sm:h-2 sm:w-2" />
                  </span>

                  {/* Card with gradient border */}
                  <article className="exp-reveal group rounded-3xl bg-gradient-to-br from-[#38BDF8]/50 via-slate-400/15 to-[#2563EB]/40 p-[1px] shadow-2xl shadow-black/30 transition-shadow duration-500 hover:shadow-[#38BDF8]/10">
                    <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-gradient-to-br from-[#12263F] to-[#0D1A2E] p-6 sm:p-8">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#38BDF8]/10 blur-3xl"
                      />

                      {/* Header */}
                      <header className="relative flex flex-col gap-5 border-b border-slate-400/15 pb-6 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-4 sm:gap-5">
                          {/* Logo / icon */}
                          <div className="relative shrink-0">
                            <div
                              aria-hidden="true"
                              className="absolute -inset-2 rounded-3xl bg-[#38BDF8]/20 blur-xl"
                            />
                            <div className="relative rounded-2xl bg-gradient-to-br from-[#38BDF8] via-[#38BDF8]/30 to-[#2563EB] p-[2px]">
                              <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-[14px] bg-[#0B1526] sm:h-20 sm:w-20">
                                {exp.logo ? (
                                  <img
                                    src={exp.logo}
                                    alt={exp.company}
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  <Icon
                                    className="text-3xl text-[#38BDF8] sm:text-4xl"
                                    aria-hidden="true"
                                  />
                                )}
                              </span>
                            </div>
                          </div>

                          <div className="min-w-0">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-xs font-medium text-[#7DD3FC]">
                              <FaLaptopCode size={11} aria-hidden="true" />
                              {exp.badge}
                            </span>
                            <h3 className="mt-2 text-xl font-extrabold leading-tight tracking-tight text-white sm:text-2xl">
                              {exp.role}
                            </h3>
                            <p className="mt-0.5 text-sm font-semibold text-[#38BDF8] sm:text-base">
                              {exp.company}
                            </p>
                          </div>
                        </div>

                        <ul className="flex flex-col gap-2.5 text-sm text-[#CBD5E1] md:items-start">
                          <li className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                              <FaCalendarAlt size={13} aria-hidden="true" />
                            </span>
                            {exp.duration}
                          </li>
                          <li className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                              <FaMapMarkerAlt size={13} aria-hidden="true" />
                            </span>
                            {exp.location}
                          </li>
                        </ul>
                      </header>

                      {/* Contributions */}
                      <ul className="relative space-y-3 py-6">
                        {exp.responsibilities.map((resp) => (
                          <li
                            key={resp}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#CBD5E1]"
                          >
                            <FaCheckCircle
                              className="mt-1 shrink-0 text-[#38BDF8]"
                              size={13}
                              aria-hidden="true"
                            />
                            {resp}
                          </li>
                        ))}
                      </ul>

                      {/* Tools */}
                      <ul
                        className="relative flex flex-wrap gap-2 border-t border-slate-400/15 pt-5"
                        aria-label="Technologies used"
                      >
                        {exp.tools.map((tool) => {
                          const match = TOOL_ICONS[tool];
                          const ToolIcon = match?.Icon || FaLayerGroup;
                          return (
                            <li
                              key={tool}
                              className="inline-flex items-center gap-2 rounded-lg border border-slate-400/15 bg-[#0B1526]/60 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/40 hover:text-white"
                            >
                              <ToolIcon
                                size={13}
                                style={{ color: match?.color || "#38BDF8" }}
                                aria-hidden="true"
                              />
                              {tool}
                            </li>
                          );
                        })}
                      </ul>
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
};

export default Experience;