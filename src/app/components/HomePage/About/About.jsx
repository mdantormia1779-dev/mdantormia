"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaArrowRight,
  FaAward,
  FaCheck,
  FaCopy,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaGraduationCap,
  FaLanguage,
  FaLaptopCode,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaMobileAlt,
  FaRocket,
  FaServer,
} from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "mdantormia1779@gmail.com";

// What I build: icon + short title + one-line outcome
const BUILDS = [
  { Icon: FaLaptopCode, title: "Web Apps", note: "Fast, responsive UIs" },
  { Icon: FaMobileAlt, title: "Mobile Apps", note: "Cross-platform" },
  { Icon: FaServer, title: "Backend & APIs", note: "Secure, scalable" },
];

// Key facts: icon + big value + tiny label
const FACTS = [
  { Icon: FaAward, value: "Outstanding", label: "JEVXO Internship" },
  { Icon: FaRocket, value: "10+", label: "Projects shipped" },
  { Icon: FaGraduationCap, value: "CST • 4th", label: "Habiganj Polytechnic" },
];

const About = () => {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative flex min-h-[640px] w-full items-center overflow-x-clip bg-[#0B1526] py-10 text-[#F1F5F9] sm:py-16 md:py-0 lg:min-h-screen"
    >
      {/* Desktop/Tablet background portrait (md+) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[46%] md:block lg:w-[48%]"
      >
        <img
          src="/antor.png"
          alt=""
          className="h-full w-full select-none object-cover object-top opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#0B1526] via-[#0B1526]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1526]/80 via-transparent to-[#0B1526]/30" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-8 lg:px-12 md:py-20">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
          {/* Mobile/small-tablet portrait card */}
          <div className="about-reveal mx-auto w-full max-w-[300px] sm:max-w-[360px] md:hidden">
            <div className="relative overflow-hidden rounded-3xl border border-slate-400/20 bg-[#11223A]/70 shadow-2xl">
              <img
                src="/antor.png"
                alt="Md Antor Mia"
                className="h-[270px] w-full select-none object-cover object-top sm:h-[320px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1526] via-[#0B1526]/50 to-transparent"
              />
            </div>
          </div>

          {/* Spacer for desktop portrait column */}
          <div className="hidden md:col-span-5 md:block" aria-hidden="true" />

          {/* Right column */}
          <div className="flex w-full flex-col gap-5 rounded-3xl border border-slate-400/15 bg-[#0B1526]/85 p-5 backdrop-blur-md sm:gap-6 sm:p-7 md:col-span-7 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
            {/* Status */}
            <div className="about-reveal inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to work
            </div>

            {/* Name + role */}
            <div className="about-reveal space-y-2.5 sm:space-y-3">
              <h2 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Md Antor Mia
              </h2>
              <p className="text-base font-medium text-[#38BDF8] sm:text-xl">
                Full-Stack Developer
              </p>
              <div className="h-[2px] w-20 bg-gradient-to-r from-[#38BDF8] to-[#2563EB]" />
            </div>

            {/* What I build */}
            <ul className="about-reveal grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {BUILDS.map(({ Icon, title, note }) => (
                <li
                  key={title}
                  className="flex items-center gap-3 rounded-xl border border-[#38BDF8]/20 bg-gradient-to-br from-[#38BDF8]/10 to-[#2563EB]/5 px-3.5 py-3"
                >
                  <Icon
                    size={20}
                    className="shrink-0 text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold leading-tight text-white">
                      {title}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-tight text-[#94A3B8]">
                      {note}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Key facts: icon + value */}
            <div className="about-reveal grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {FACTS.map(({ Icon, value, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-slate-400/15 bg-[#11223A]/85 px-3.5 py-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold leading-tight text-white sm:text-base">
                      {value}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-tight text-[#94A3B8]">
                      {label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="about-reveal flex flex-wrap items-center gap-3">
              <a
                href="/api/cv/download"
                download
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-[#0B1526] transition-colors hover:bg-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:w-auto"
              >
                <FaDownload aria-hidden="true" />
                Download CV
              </a>
              <Link
                href="/about"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-400/20 bg-[#11223A]/85 px-5 py-3 text-sm font-semibold transition-colors hover:bg-[#182F4D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:w-auto"
              >
                Full profile
                <FaArrowRight
                  className="text-xs text-[#38BDF8] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Contact row */}
            <div className="about-reveal flex flex-col justify-between gap-4 border-t border-slate-400/15 pt-5 sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-col gap-2 text-sm text-[#CBD5E1]">
                <div className="flex flex-wrap items-center gap-2">
                  <FaEnvelope
                    className="shrink-0 text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${EMAIL}`}
                    className="break-all transition-colors hover:text-[#38BDF8]"
                  >
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? "Email copied" : "Copy email"}
                    className="shrink-0 cursor-pointer rounded-lg border border-slate-400/20 bg-[#11223A]/80 p-1.5 text-[#94A3B8] transition-colors hover:bg-[#182F4D] hover:text-[#38BDF8]"
                  >
                    {copied ? (
                      <FaCheck size={11} className="text-emerald-400" />
                    ) : (
                      <FaCopy size={11} />
                    )}
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[#94A3B8]">
                  <span className="flex items-center gap-2">
                    <FaMapMarkerAlt
                      className="text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    Gaibandha, Bangladesh
                  </span>
                  <span className="flex items-center gap-2">
                    <FaLanguage
                      size={16}
                      className="text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    Bengali • English
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href="https://github.com/mdantormia1779-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/20 bg-[#11223A]/85 text-[#CBD5E1] transition-colors hover:bg-[#182F4D] hover:text-[#38BDF8]"
                >
                  <FaGithub size={17} />
                </a>
                <a
                  href="https://www.linkedin.com/in/mdantormia"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/20 bg-[#11223A]/85 text-[#CBD5E1] transition-colors hover:bg-[#182F4D] hover:text-[#38BDF8]"
                >
                  <FaLinkedinIn size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;