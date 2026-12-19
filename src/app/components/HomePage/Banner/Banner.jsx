"use client";

import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { FaDownload, FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowRight, FiMail } from "react-icons/fi";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import gsap from "gsap";

const SOCIAL_LINKS = [
  {
    icon: FaGithub,
    href: "https://github.com/mdantormia1779-dev",
    label: "GitHub",
  },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/mdantormia",
    label: "LinkedIn",
  },
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/md.antormia.1779",
    label: "Facebook",
  },
];

const Banner = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-stagger",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/api/cv/download";
    link.setAttribute("download", "Md_Antor_Mia_CV.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[600px] w-full items-end overflow-x-clip bg-slate-950 text-white lg:min-h-[100svh]"
    >
      {/* MOUNTAIN LAKE BACKGROUND IMAGE */}
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-[0.02] lg:scale-[1.02] bg-[position:65%_center] bg-cover bg-no-repeat sm:bg-center"
        style={{
          backgroundImage: `url('/bannerimage.jpeg')`,
        }}
      />

      {/* CINEMATIC DARK BLUE OVERLAY FOR TEXT READABILITY */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/65 to-slate-950/95 lg:bg-gradient-to-r lg:from-slate-950/90 lg:via-slate-950/60 lg:to-slate-950/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40"
      />

      {/* SEAMLESS BLEND INTO NEXT SECTION (#0B1526) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 bg-gradient-to-t from-[#0B1526] via-[#0B1526]/75 to-transparent sm:h-36"
      />

      {/* CONTENT CONTAINER */}
      <div className="container relative z-10 mx-auto w-full max-w-6xl px-4 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pt-24 xl:pt-28">
        <div className="grid grid-cols-1 items-end gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: HERO TYPOGRAPHY & CTAs */}
          <div className="space-y-3 pb-4 text-center sm:space-y-4 sm:pb-6 lg:col-span-7 lg:pb-10 lg:text-left">
            <p className="hero-stagger pt-2 text-sm font-semibold tracking-wide text-blue-400 sm:text-base lg:pt-4 lg:text-lg">
              Hello, I&apos;m
            </p>

            {/* SMALLER, CLEAN NAME */}
            <h1 className="hero-stagger text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] sm:text-4xl lg:text-5xl">
              Md Antor Mia
            </h1>

            {/* ROLE TITLE: wraps safely on narrow phones, stays crisp on desktop */}
            <div className="hero-stagger flex min-h-[2.75rem] items-center justify-center text-[clamp(1.25rem,5.5vw,1.9rem)] font-extrabold leading-tight tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] sm:min-h-[3.5rem] sm:text-3xl lg:min-h-[4.5rem] lg:justify-start lg:text-[2.95rem] xl:text-[3.3rem]">
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  1800,
                  "Web Application Developer",
                  2000,
                  "Scalable Systems Developer",
                  1800,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="inline-block max-w-full text-center leading-tight lg:text-left"
              />
            </div>

            <p className="hero-stagger mx-auto max-w-xl pt-1 text-sm leading-relaxed text-slate-200/90 sm:text-base lg:mx-0 lg:max-w-lg lg:text-[17px]">
              I’m a Full-Stack Developer specializing in modern web
              applications, scalable SaaS platforms, and high-performance
              digital solutions. I turn complex ideas into clean, efficient, and
              user-focused experiences.
            </p>

            {/* PRIMARY & SECONDARY CTAs */}
            <div className="hero-stagger flex flex-wrap items-center justify-center gap-2.5 pt-2 sm:gap-3.5 sm:pt-3 lg:justify-start">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/project"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/60 transition-colors hover:bg-blue-500 sm:px-6 sm:py-3 sm:text-base"
                >
                  <span>View My Work</span>
                  <FiArrowRight className="text-base" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-slate-950/55 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-blue-400/60 hover:bg-slate-900/80 sm:px-6 sm:py-3 sm:text-base"
                >
                  <FiMail className="text-sky-300" />
                  <span>Contact Me</span>
                </Link>
              </motion.div>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleDownload}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-slate-100 backdrop-blur-md transition-colors hover:bg-white/15 sm:px-5 sm:py-3 sm:text-base"
              >
                <FaDownload className="text-xs text-sky-300" />
                <span>Download CV</span>
              </motion.button>
            </div>

            {/* SOCIAL LINKS */}
            <div className="hero-stagger flex flex-wrap items-center justify-center gap-2 pt-2 sm:gap-3 sm:pt-4 lg:justify-start">
              <span className="text-xs text-slate-300/85 sm:text-sm">
                Connect with me:
              </span>
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-slate-950/55 text-slate-200 backdrop-blur-md transition-all hover:border-sky-400/60 hover:bg-blue-600/80 hover:text-white"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: WIDER, SEAMLESS PORTRAIT CUTOUT */}
          <div className="flex items-end justify-center self-end lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[290px] sm:max-w-[420px] md:max-w-[480px] lg:max-w-[600px]">
              <motion.img
                src="/antor.png"
                alt="Md Antor Mia"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="pointer-events-none h-[clamp(240px,46svh,360px)] w-full select-none object-contain object-bottom drop-shadow-[0_18px_35px_rgba(0,0,0,0.65)] sm:h-[clamp(320px,54svh,480px)] lg:h-[min(660px,80svh)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1526] via-[#0B1526]/55 to-transparent sm:h-24"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;