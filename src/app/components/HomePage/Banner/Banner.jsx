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
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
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
      className="relative min-h-[92vh] w-full overflow-hidden pt-0 flex items-end lg:items-center text-white bg-slate-950"
    >
      {/* MOUNTAIN LAKE BACKGROUND IMAGE */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.02]"
        style={{
          backgroundImage: `url('/bannerimage.jpeg')`,
        }}
      />

      {/* CINEMATIC DARK BLUE OVERLAY FOR TEXT READABILITY */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40"
      />

      {/* CONTENT CONTAINER */}
      <div className="relative z-10 container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          {/* LEFT COLUMN: HERO TYPOGRAPHY & CTAs */}
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left pb-6 lg:pb-20 pt-6 lg:pt-0">
            <p className="hero-stagger text-blue-400 font-semibold text-base sm:text-lg tracking-wide">
              Hello, I&apos;m
            </p>

            {/* SMALLER, CLEAN NAME */}
            <h1 className="hero-stagger text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]">
              Md Antor Mia
            </h1>

            {/* LARGER, BOLDER ROLE TITLE (LOCKED SINGLE-LINE INLINE) */}
            <div className="hero-stagger flex items-center justify-center lg:justify-start text-2xl sm:text-4xl lg:text-[3.1rem] xl:text-[3.35rem] font-extrabold tracking-tight leading-none text-white h-[42px] sm:h-[58px] lg:h-[72px] overflow-visible drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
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
                className="inline-block whitespace-nowrap leading-none"
              />
            </div>

            <p className="hero-stagger text-slate-200/90 text-sm sm:text-base lg:text-[17px] max-w-lg mx-auto lg:mx-0 leading-relaxed pt-1">
              I’m a Full-Stack Developer specializing in modern web
              applications, scalable SaaS platforms, and high-performance
              digital solutions. I turn complex ideas into clean, efficient, and user-focused experiences.
            </p>

            {/* PRIMARY & SECONDARY CTAs */}
            <div className="hero-stagger flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-3">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/project"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-950/60 transition-colors"
                >
                  <span>View My Work</span>
                  <FiArrowRight className="text-base" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-950/55 hover:bg-slate-900/80 text-white font-semibold text-sm sm:text-base border border-white/25 hover:border-blue-400/60 backdrop-blur-md transition-colors"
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
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 text-slate-100 font-medium text-sm sm:text-base border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
              >
                <FaDownload className="text-xs text-sky-300" />
                <span>Download CV</span>
              </motion.button>
            </div>

            {/* SOCIAL LINKS */}
            <div className="hero-stagger pt-4 flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs sm:text-sm text-slate-300/85">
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
                    className="w-9 h-9 rounded-lg bg-slate-950/55 hover:bg-blue-600/80 border border-white/15 hover:border-sky-400/60 flex items-center justify-center text-slate-200 hover:text-white transition-all backdrop-blur-md"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: WIDER, SEAMLESS PORTRAIT CUTOUT */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end items-end self-end">
            <div className="relative w-full max-w-[460px] sm:max-w-[540px] lg:max-w-[620px]">
              <motion.img
                src="/antor.png"
                alt="Md Antor Mia"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full h-[460px] sm:h-[580px] lg:h-[680px] object-cover object-top drop-shadow-[0_18px_35px_rgba(0,0,0,0.65)] select-none pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;