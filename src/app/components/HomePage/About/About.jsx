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
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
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
      className="relative min-h-screen w-full bg-[#0B1526] text-[#F1F5F9] overflow-hidden flex items-center"
    >
      {/* Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-[48%]"
      >
        <img
          src="/antor.png"
          alt=""
          className="w-full h-full object-cover object-top opacity-60 md:opacity-95 select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#0B1526] via-[#0B1526]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1526]/80 via-transparent to-[#0B1526]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto max-w-6xl px-6 sm:px-10 lg:px-12 py-20 flex justify-end">
        <div className="w-full md:w-[54%] flex flex-col gap-7 bg-[#0B1526]/75 md:bg-transparent backdrop-blur-md md:backdrop-blur-none rounded-3xl p-6 sm:p-8 md:p-0">
          {/* Status */}
          <div className="about-reveal inline-flex items-center gap-2 w-fit px-3 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to work
          </div>

          {/* Name + role */}
          <div className="about-reveal space-y-3">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.05]">
              Md Antor Mia
            </h2>
            <p className="text-lg sm:text-xl font-medium text-[#38BDF8]">
              Full-Stack Developer
            </p>
            <div className="w-20 h-[2px] bg-gradient-to-r from-[#38BDF8] to-[#2563EB]" />
          </div>

          {/* What I build */}
          <ul className="about-reveal grid grid-cols-1 sm:grid-cols-3 gap-3">
            {BUILDS.map(({ Icon, title, note }) => (
              <li
                key={title}
                className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-[#38BDF8]/10 to-[#2563EB]/5 border border-[#38BDF8]/20 px-3.5 py-3"
              >
                <Icon
                  size={22}
                  className="shrink-0 text-[#38BDF8]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white leading-tight">
                    {title}
                  </p>
                  <p className="text-[11px] text-[#94A3B8] leading-tight mt-0.5">
                    {note}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Key facts: icon + value */}
          <div className="about-reveal grid grid-cols-1 sm:grid-cols-3 gap-3">
            {FACTS.map(({ Icon, value, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl bg-[#11223A]/85 border border-slate-400/15 px-3.5 py-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-base font-bold text-white leading-tight truncate">
                    {value}
                  </p>
                  <p className="text-[11px] text-[#94A3B8] leading-tight mt-0.5">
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
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0B1526] text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              <FaDownload aria-hidden="true" />
              Download CV
            </a>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#11223A]/85 hover:bg-[#182F4D] border border-slate-400/20 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              Full profile
              <FaArrowRight
                className="text-xs text-[#38BDF8] group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Contact row */}
          <div className="about-reveal flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-400/15">
            <div className="flex flex-col gap-2 text-sm text-[#CBD5E1]">
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-[#38BDF8]" aria-hidden="true" />
                <a
                  href={`mailto:${EMAIL}`}
                  className="hover:text-[#38BDF8] transition-colors"
                >
                  {EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? "Email copied" : "Copy email"}
                  className="p-1.5 rounded-lg bg-[#11223A]/80 hover:bg-[#182F4D] border border-slate-400/20 text-[#94A3B8] hover:text-[#38BDF8] transition-colors cursor-pointer"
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
                  <FaMapMarkerAlt className="text-[#38BDF8]" aria-hidden="true" />
                  Dhaka, Bangladesh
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
                className="w-10 h-10 rounded-xl bg-[#11223A]/85 hover:bg-[#182F4D] border border-slate-400/20 flex items-center justify-center text-[#CBD5E1] hover:text-[#38BDF8] transition-colors"
              >
                <FaGithub size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/mdantormia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-[#11223A]/85 hover:bg-[#182F4D] border border-slate-400/20 flex items-center justify-center text-[#CBD5E1] hover:text-[#38BDF8] transition-colors"
              >
                <FaLinkedinIn size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;