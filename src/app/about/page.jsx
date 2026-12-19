"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaAward,
  FaBriefcase,
  FaCertificate,
  FaCheckCircle,
  FaCode,
  FaDownload,
  FaCss3Alt,
  FaEnvelope,
  FaExternalLinkAlt,
  FaHtml5,
  FaGithub,
  FaGraduationCap,
  FaLanguage,
  FaLayerGroup,
  FaLinkedinIn,
  FaGlobe,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaServer,
  FaShieldAlt,
} from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import {
  SiExpress,
  SiGoogle,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiReacthookform,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

/* =====================================================
   EDIT YOUR DETAILS HERE
   ===================================================== */

const PROFILE = {
  name: "Md Antor Mia",
  role: "Full-Stack Developer",
  summary:
    "I build responsive, production-ready web apps, from the interface to the API and database.",
  location: "Dhaka, Bangladesh",
  phone: "+8801318964063",
  email: "mdantormia1779@gmail.com",
  // Leave empty ("") to hide a link
  github: "",
  linkedin: "",
  portfolio: "",
};

const FACTS = [
  { Icon: FaAward, value: "Outstanding", label: "Internship grade" },
  { Icon: FaCertificate, value: "2", label: "Certifications" },
  { logo: "/habiganj.jpeg", value: "4th sem", label: "Diploma in CST" },
];

// color = brand color of the icon. Leave Icon out to get a generic icon.
const SKILLS = [
  {
    title: "Frontend",
    Icon: FaCode,
    items: [
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "React.js", Icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "HTML5", Icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", Icon: FaCss3Alt, color: "#1572B6" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
      { name: "ShadCN UI" },
    ],
  },
  {
    title: "Backend & Database",
    Icon: FaServer,
    items: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", Icon: SiExpress, color: "#FFFFFF" },
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
      { name: "Prisma", Icon: SiPrisma, color: "#FFFFFF" },
      { name: "Mongoose" },
      { name: "REST APIs" },
    ],
  },
  {
    title: "Auth & State",
    Icon: FaShieldAlt,
    items: [
      { name: "JWT", Icon: SiJsonwebtokens, color: "#F5426C" },
      { name: "Better Auth" },
      { name: "Google OAuth", Icon: SiGoogle, color: "#4285F4" },
      { name: "Redux Toolkit", Icon: SiRedux, color: "#764ABC" },
      { name: "React Hook Form", Icon: SiReacthookform, color: "#EC5990" },
      { name: "Yup" },
    ],
  },
];

const EXPERIENCE = {
  role: "MERN Stack Developer Intern",
  org: "JEVXO",
  logo: "/jevxo.jpg",
  period: "Jul – Aug 2026",
  badge: "Outstanding",
  points: [
    "Built role-based dashboards with React, Next.js, TypeScript and Tailwind CSS",
    "Worked on features end to end: components, API integration and database",
  ],
  demo: "", // Live demo link (optional)
  github: "", // GitHub link (optional)
};

// link: certificate URL (optional)
const CERTIFICATES = [
  {
    title: "Complete Web Development Course",
    issuer: "Programming Hero",
    logo: "/programminghero.jpg",
    meta: "Batch 13",
    link: "",
  },
  {
    title: "MERN Stack Developer Internship",
    issuer: "JEVXO",
    logo: "/jevxo.jpg",
    meta: "Grade: Outstanding",
    link: "",
  },
];

const EDUCATION = {
  degree: "Diploma in Computer Science & Technology",
  school: "Habiganj Polytechnic Institute",
  status: "4th semester",
  graduation: "Graduating 2028",
};

const LANGUAGES = [
  { name: "Bengali", level: "Native", dots: 5 },
  { name: "English", level: "Conversational", dots: 3 },
];

/* =====================================================
   SMALL PIECES
   ===================================================== */

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl bg-[#11223A]/80 border border-slate-400/15 ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({ Icon, children }) => (
  <h2 className="flex items-center gap-2.5 text-xl sm:text-2xl font-bold text-white mb-6">
    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
      <Icon size={16} aria-hidden="true" />
    </span>
    {children}
  </h2>
);

const IconLink = ({ href, label, children }) => {
  if (!href) return null;
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#11223A]/85 border border-slate-400/20 text-[#CBD5E1] hover:text-[#38BDF8] hover:border-[#38BDF8]/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
    >
      {children}
    </a>
  );
};

const Logo = ({ src, alt, size = "h-12 w-12" }) => (
  <span
    className={`flex ${size} shrink-0 overflow-hidden rounded-xl border border-slate-400/20`}
  >
    <img src={src} alt={alt} className="h-full w-full object-cover" />
  </span>
);

/* =====================================================
   PAGE
   ===================================================== */

const AboutPage = () => {
  const reduce = useReducedMotion();

  const reveal = {
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.45, ease: "easeOut" },
  };

  return (
    <main className="relative min-h-screen bg-[#0B1526] text-[#F1F5F9] overflow-hidden py-14 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[320px] rounded-full bg-[#38BDF8]/[0.07] blur-3xl"
      />

      <div className="relative z-10 container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* ============ HERO ============ */}
        <motion.section
          {...reveal}
          className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-center"
        >
          {/* Portrait */}
          <div className="relative mt-6  mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative overflow-hidden rounded-2xl border border-[#38BDF8]/25 aspect-[4/5] lg:aspect-auto lg:h-[600px]">
              <img
                src="/antor.png"
                alt={PROFILE.name}
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1526]/70 via-transparent to-transparent"
              />
            </div>

            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#0B1526]/80 backdrop-blur-md border border-emerald-400/30 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to work
            </div>

            <div className="absolute -bottom-4 left-4 right-4 sm:left-6 sm:right-auto flex items-center gap-3 rounded-2xl bg-[#11223A]/95 backdrop-blur-md border border-slate-400/20 px-4 py-3 shadow-xl">
              <Logo src="/jevxo.jpg" alt="JEVXO" size="h-10 w-10" />
              <div>
                <p className="text-sm font-bold text-white leading-tight">
                  Outstanding intern
                </p>
                <p className="text-xs text-[#94A3B8]">JEVXO, 2026</p>
              </div>
            </div>
          </div>

          {/* Intro */}
          <div className="space-y-6 text-center lg:text-left pt-4 lg:pt-0">
            <div>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.05]">
                {PROFILE.name}
              </h1>
              <p className="mt-2 text-lg sm:text-xl font-medium text-[#38BDF8]">
                {PROFILE.role}
              </p>
            </div>

            <p className="max-w-lg text-base leading-relaxed text-[#CBD5E1] mx-auto lg:mx-0">
              {PROFILE.summary}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-1.5 text-sm text-[#94A3B8]">
              <span className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-[#38BDF8]" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <a
                href={`tel:${PROFILE.phone}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <FaPhoneAlt size={12} className="text-[#38BDF8]" aria-hidden="true" />
                {PROFILE.phone}
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <FaEnvelope size={13} className="text-[#38BDF8]" aria-hidden="true" />
                {PROFILE.email}
              </a>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {FACTS.map(({ Icon, logo, value, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-xl bg-[#11223A]/80 border border-slate-400/15 px-3.5 py-3 text-left"
                >
                  {logo ? (
                    <Logo src={logo} alt="Habiganj Polytechnic Institute" size="h-10 w-10" />
                  ) : (
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white leading-tight">{value}</p>
                    <p className="text-[11px] text-[#94A3B8] leading-tight mt-0.5">{label}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="/api/cv/download"
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0B1526] text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <FaDownload aria-hidden="true" />
                Download resume
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#11223A]/85 hover:bg-[#182F4D] border border-slate-400/20 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <FiSend className="text-[#38BDF8]" aria-hidden="true" />
                Let’s talk
              </Link>
              <div className="flex gap-2">
                <IconLink href={PROFILE.github} label="GitHub">
                  <FaGithub size={17} />
                </IconLink>
                <IconLink href={PROFILE.linkedin} label="LinkedIn">
                  <FaLinkedinIn size={17} />
                </IconLink>
                <IconLink href={PROFILE.portfolio} label="Portfolio">
                  <FaGlobe size={17} />
                </IconLink>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ============ SKILLS ============ */}
        <motion.section {...reveal}>
          <SectionTitle Icon={FaCode}>Tech stack</SectionTitle>
          <div className="grid lg:grid-cols-3 gap-4">
            {SKILLS.map(({ title, Icon, items }) => (
              <Card key={title} className="p-5">
                <h3 className="flex items-center gap-2 text-base font-semibold text-white mb-4">
                  <Icon className="text-[#38BDF8]" size={15} aria-hidden="true" />
                  {title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {items.map(({ name, Icon: Skill, color }) => (
                    <li
                      key={name}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0B1526]/60 border border-slate-400/15 px-3 py-1.5 text-xs font-medium text-[#CBD5E1]"
                    >
                      {Skill ? (
                        <Skill size={14} style={{ color }} aria-hidden="true" />
                      ) : (
                        <FaLayerGroup size={12} className="text-[#38BDF8]" aria-hidden="true" />
                      )}
                      {name}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </motion.section>

        {/* ============ EXPERIENCE ============ */}
        <motion.section {...reveal}>
          <SectionTitle Icon={FaBriefcase}>Experience</SectionTitle>
          <Card className="p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-4">
                <Logo src={EXPERIENCE.logo} alt={EXPERIENCE.org} size="h-14 w-14" />
                <div>
                  <h3 className="text-lg font-bold text-white">{EXPERIENCE.role}</h3>
                  <p className="text-sm font-medium text-[#38BDF8]">{EXPERIENCE.org}</p>
                  <p className="text-xs text-[#94A3B8] mt-0.5">{EXPERIENCE.period}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/30 px-3 py-1 text-xs font-medium text-emerald-300">
                <FaAward aria-hidden="true" />
                {EXPERIENCE.badge}
              </span>
            </div>

            <ul className="mt-5 space-y-2.5">
              {EXPERIENCE.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                  <FaCheckCircle className="mt-0.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>

            {(EXPERIENCE.demo || EXPERIENCE.github) && (
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                {EXPERIENCE.demo && (
                  <a
                    href={EXPERIENCE.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#38BDF8] hover:text-[#7DD3FC] transition-colors"
                  >
                    Live demo
                    <FaExternalLinkAlt size={11} aria-hidden="true" />
                  </a>
                )}
                {EXPERIENCE.github && (
                  <a
                    href={EXPERIENCE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#38BDF8] hover:text-[#7DD3FC] transition-colors"
                  >
                    <FaGithub aria-hidden="true" />
                    GitHub
                  </a>
                )}
              </div>
            )}
          </Card>
        </motion.section>

        {/* ============ CERTIFICATIONS ============ */}
        <motion.section {...reveal}>
          <SectionTitle Icon={FaCertificate}>Certifications</SectionTitle>
          <div className="grid md:grid-cols-2 gap-4">
            {CERTIFICATES.map(({ title, issuer, logo, meta, link }) => (
              <Card
                key={title}
                className="p-6 border-[#38BDF8]/25 bg-gradient-to-br from-[#38BDF8]/10 to-[#11223A]/80"
              >
                <div className="flex items-center gap-4">
                  <Logo src={logo} alt={issuer} size="h-14 w-14" />
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-white leading-snug">{title}</h3>
                    <p className="text-sm text-[#94A3B8] mt-0.5">{issuer}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1526]/60 border border-slate-400/15 px-3 py-1 text-xs text-[#CBD5E1]">
                    <FaCheckCircle className="text-emerald-400" aria-hidden="true" />
                    {meta}
                  </span>
                  {link && (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#38BDF8] hover:text-[#7DD3FC] transition-colors"
                    >
                      View certificate
                      <FaExternalLinkAlt size={11} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </motion.section>

        {/* ============ EDUCATION + LANGUAGES ============ */}
        <motion.section {...reveal} className="grid md:grid-cols-[1.4fr_1fr] gap-4">
          <div>
            <SectionTitle Icon={FaGraduationCap}>Education</SectionTitle>
            <Card className="p-6 flex items-start gap-4 h-[calc(100%-4.25rem)]">
              <Logo src="/habiganj.jpeg" alt={EDUCATION.school} size="h-14 w-14" />
              <div>
                <h3 className="text-lg font-bold text-white">{EDUCATION.degree}</h3>
                <p className="text-sm font-medium text-[#38BDF8]">{EDUCATION.school}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#CBD5E1]">
                  <span className="rounded-full bg-[#0B1526]/60 border border-slate-400/15 px-3 py-1">
                    {EDUCATION.status}
                  </span>
                  <span className="rounded-full bg-[#0B1526]/60 border border-slate-400/15 px-3 py-1">
                    {EDUCATION.graduation}
                  </span>
                </div>
              </div>
            </Card>
          </div>

          <div>
            <SectionTitle Icon={FaLanguage}>Languages</SectionTitle>
            <Card className="p-6 space-y-5 h-[calc(100%-4.25rem)]">
              {LANGUAGES.map(({ name, level, dots }) => (
                <div key={name} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">{name}</p>
                    <p className="text-xs text-[#94A3B8]">{level}</p>
                  </div>
                  <div
                    className="flex gap-1.5"
                    role="img"
                    aria-label={`${dots} out of 5`}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`h-2.5 w-2.5 rounded-full ${
                          n <= dots ? "bg-[#38BDF8]" : "bg-slate-400/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </motion.section>

        {/* ============ CLOSING CTA ============ */}
        <motion.section
          {...reveal}
          className="rounded-3xl border border-[#38BDF8]/25 bg-gradient-to-br from-[#38BDF8]/10 to-[#2563EB]/5 px-6 py-10 text-center space-y-5"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Looking for a developer to join your team?
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0B1526] text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              <FiSend aria-hidden="true" />
              Get in touch
            </Link>
            <a
              href="/api/cv/download"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#11223A]/85 hover:bg-[#182F4D] border border-slate-400/20 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              <FaDownload className="text-[#38BDF8]" aria-hidden="true" />
              Download resume
            </a>
          </div>
        </motion.section>
      </div>
    </main>
  );
};

export default AboutPage;