"use client";

import React, { useEffect, useRef } from "react";
import {
  FaCalendarAlt,
  FaCode,
  FaGraduationCap,
  FaLaptopCode,
  FaLayerGroup,
  FaMapMarkerAlt,
} from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* =====================================================
   EDIT YOUR DETAILS HERE
   ===================================================== */

const EDU = {
  logo: "/habiganj.jpeg",
  degree: "Diploma in Computer Science & Technology",
  school: "Habiganj Polytechnic Institute",
  period: "2024 – Present",
  graduation: "Graduating 2028",
  location: "Habiganj, Sylhet, Bangladesh",
  summary:
    "Programming, software engineering, data structures and full-stack web development.",
  // Progress bar: current semester out of total semesters
  semester: 4,
  totalSemesters: 8,
};

const FOCUS = [
  { Icon: FaCode, title: "Core focus", value: "Software & Web Engineering" },
  { Icon: FaLaptopCode, title: "Key studies", value: "Full-Stack Development" },
  { Icon: FaLayerGroup, title: "Goal", value: "Full-Stack App Design" },
];

/* =====================================================
   COMPONENT
   ===================================================== */

const Education = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 88%",
          once: true,
        },
      });

      tl.fromTo(
        ".edu-reveal",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
      )
        .fromTo(
          ".edu-step",
          { scaleY: 0, opacity: 0 },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.35,
            stagger: 0.07,
            ease: "back.out(2)",
            transformOrigin: "bottom",
          },
          "-=0.2"
        )
        .fromTo(
          ".edu-tile",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: "power2.out" },
          "-=0.4"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const percent = Math.round((EDU.semester / EDU.totalSemesters) * 100);

  return (
    <div ref={containerRef} className="pt-6">
      {/* Title */}
      <h2 className="mb-6 flex items-center gap-3 text-xl font-bold text-white sm:text-2xl">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8] ring-1 ring-[#38BDF8]/20">
          <FaGraduationCap size={16} aria-hidden="true" />
        </span>
        Education
        <span
          aria-hidden="true"
          className="ml-1 h-px flex-1 bg-gradient-to-r from-slate-400/25 to-transparent"
        />
      </h2>

      {/* Card with gradient border */}
      <div className="edu-reveal group rounded-3xl bg-gradient-to-br from-[#38BDF8]/60 via-slate-400/15 to-[#2563EB]/50 p-[1px] shadow-2xl shadow-black/30 transition-shadow duration-500 hover:shadow-[#38BDF8]/10">
        <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-gradient-to-br from-[#12263F] to-[#0D1A2E] p-6 sm:p-9">
          {/* Decorations */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#38BDF8]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-[#2563EB]/10 blur-3xl"
          />
          <FaGraduationCap
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 right-4 text-[11rem] text-white/[0.03] sm:text-[14rem]"
          />

          {/* Top: logo + degree */}
          <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:gap-8 md:text-left">
            {/* Logo with gradient ring + glow */}
            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-[#38BDF8]/20 blur-2xl"
              />
              <div className="relative rounded-3xl bg-gradient-to-br from-[#38BDF8] via-[#38BDF8]/30 to-[#2563EB] p-[2px]">
                <span className="flex h-28 w-28 overflow-hidden rounded-[calc(1.5rem-2px)] bg-[#0B1526] sm:h-32 sm:w-32">
                  <img
                    src={EDU.logo}
                    alt={EDU.school}
                    className="h-full w-full object-contain"
                  />
                </span>
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Ongoing
                </span>
                <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-xs font-medium text-[#7DD3FC]">
                  {EDU.graduation}
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                {EDU.degree}
              </h3>
              <p className="mt-1.5 text-base font-semibold text-[#38BDF8] sm:text-lg">
                {EDU.school}
              </p>

              <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#CBD5E1] md:justify-start">
                <li className="flex items-center gap-2">
                  <FaCalendarAlt className="text-[#38BDF8]" size={13} aria-hidden="true" />
                  {EDU.period}
                </li>
                <li className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-[#38BDF8]" size={13} aria-hidden="true" />
                  {EDU.location}
                </li>
              </ul>
            </div>
          </div>

          {/* Semester progress */}
          <div className="relative mt-8 rounded-2xl border border-slate-400/15 bg-[#0B1526]/60 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-white">
                Semester {EDU.semester} of {EDU.totalSemesters}
              </span>
              <span className="font-semibold text-[#38BDF8]">{percent}%</span>
            </div>
            <div
              className="flex gap-1.5 sm:gap-2"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={EDU.totalSemesters}
              aria-valuenow={EDU.semester}
              aria-label="Semester progress"
            >
              {Array.from({ length: EDU.totalSemesters }, (_, i) => {
                const done = i < EDU.semester - 1;
                const current = i === EDU.semester - 1;
                return (
                  <span
                    key={i}
                    className={`edu-step h-2.5 flex-1 rounded-full ${
                      done
                        ? "bg-[#38BDF8]"
                        : current
                        ? "bg-gradient-to-r from-[#38BDF8] to-[#38BDF8]/30 shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                        : "bg-slate-400/20"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <p className="relative mt-6 max-w-2xl text-center text-sm leading-relaxed text-[#94A3B8] md:text-left">
            {EDU.summary}
          </p>

          {/* Focus tiles */}
          <ul className="relative mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {FOCUS.map(({ Icon, title, value }) => (
              <li
                key={title}
                className="edu-tile flex items-center gap-3 rounded-xl border border-slate-400/15 bg-[#0B1526]/60 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#38BDF8]/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#38BDF8]/20 to-[#2563EB]/10 text-[#38BDF8] ring-1 ring-[#38BDF8]/20">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] leading-tight text-[#94A3B8]">{title}</p>
                  <p className="mt-0.5 text-sm font-semibold leading-tight text-white">
                    {value}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Education;