"use client";

import React, { useEffect, useRef } from "react";
import {
  FaCss3Alt,
  FaGitAlt,
  FaHtml5,
  FaJs,
  FaNode,
  FaReact,
  FaLayerGroup,
} from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import {
  SiBetterauth,
  SiExpress,
  SiFigma,
  SiMongodb,
  SiTailwindcss,
  SiRedux,
  SiTypescript,
  SiPrisma,
  SiReacthookform,
  SiMysql,
  SiPython,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { MdVerified, MdLayers } from "react-icons/md";
import gsap from "gsap";
import Education from "../Education/Education";

/* =====================================================
   SKILLS (two rows, always moving)
   ===================================================== */

// Row 1
const ROW_ONE = [
  { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
  { name: "Next.js", icon: <RiNextjsFill className="text-white" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-400" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS3 / DaisyUI", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "Node.js", icon: <FaNode className="text-emerald-400" /> },
  { name: "Express.js", icon: <SiExpress className="text-gray-300" /> },
  { name: "Better Auth", icon: <SiBetterauth className="text-indigo-400" /> },
  { name: "REST APIs", icon: <MdVerified className="text-teal-400" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
  { name: "Mongoose", icon: <SiMongodb className="text-emerald-500" /> },
];

// Row 2
const ROW_TWO = [
  { name: "Prisma ORM", icon: <SiPrisma className="text-cyan-300" /> },
  { name: "MySQL / SQL", icon: <SiMysql className="text-blue-400" /> },
  { name: "Redux Toolkit", icon: <SiRedux className="text-purple-400" /> },
  { name: "React Hook Form", icon: <SiReacthookform className="text-pink-400" /> },
  { name: "Yup Validation", icon: <MdVerified className="text-emerald-400" /> },
  { name: "Component Systems", icon: <MdLayers className="text-amber-400" /> },
  { name: "Git & GitHub", icon: <FaGitAlt className="text-orange-500" /> },
  { name: "VS Code", icon: <VscVscode className="text-blue-400" /> },
  { name: "Figma UI/UX", icon: <SiFigma className="text-pink-500" /> },
  { name: "Vercel", icon: <RiNextjsFill className="text-white" /> },
  { name: "Python Basics", icon: <SiPython className="text-yellow-300" /> },
  { name: "Responsive Design", icon: <FaLayerGroup className="text-indigo-400" /> },
];

const SkillItem = ({ skill }) => (
  <li className="group flex h-24 w-24 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-slate-400/15 bg-[#11223A]/80 px-2 transition-colors duration-300 hover:border-[#38BDF8]/40 hover:bg-[#182F4D]/80 sm:h-32 sm:w-32 sm:gap-2.5 lg:h-36 lg:w-36 lg:gap-3">
    <span className="text-4xl transition-transform duration-300 group-hover:scale-110 sm:text-5xl lg:text-6xl">
      {skill.icon}
    </span>
    <span className="line-clamp-2 text-center text-[10px] font-medium leading-tight text-[#CBD5E1] sm:text-xs">
      {skill.name}
    </span>
  </li>
);

/* =====================================================
   ONE MOVING ROW
   direction: "left"  = moves right -> left
              "right" = moves left -> right
   duration:  bigger number = slower
   ===================================================== */

const MarqueeRow = ({ items, direction = "left", duration = 45, label }) => {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      // The track holds two identical copies, so moving it 50% loops seamlessly.
      if (direction === "left") {
        gsap.fromTo(
          track,
          { xPercent: 0 },
          { xPercent: -50, duration, ease: "none", repeat: -1 }
        );
      } else {
        gsap.fromTo(
          track,
          { xPercent: -50 },
          { xPercent: 0, duration, ease: "none", repeat: -1 }
        );
      }
    }, trackRef);

    return () => ctx.revert();
  }, [direction, duration]);

  return (
    <div ref={trackRef} className="flex w-max will-change-transform">
      {/* Copy 1 */}
      <ul className="flex shrink-0 gap-3 pr-3 sm:gap-5 sm:pr-5" aria-label={label}>
        {items.map((skill) => (
          <SkillItem key={skill.name} skill={skill} />
        ))}
      </ul>
      {/* Copy 2 (for the seamless loop, hidden from screen readers) */}
      <ul className="flex shrink-0 gap-3 pr-3 sm:gap-5 sm:pr-5" aria-hidden="true">
        {items.map((skill) => (
          <SkillItem key={`copy-${skill.name}`} skill={skill} />
        ))}
      </ul>
    </div>
  );
};

/* =====================================================
   COMPONENT
   ===================================================== */

const Skill = () => {
  return (
    <div className="relative overflow-x-clip bg-[#0B1526] py-2 text-[#F1F5F9]">
      {/* Background glow + soft dot grid (same as About page) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[240px] w-[320px] rounded-full bg-[#38BDF8]/[0.07] blur-3xl sm:h-[320px] sm:w-[520px]"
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

      <section className="container relative z-10 mx-auto border-b border-slate-400/15 px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        {/* SECTION HEADER */}
        <div className="mb-8 text-center sm:mb-10 md:text-left">
          <h2 className="flex items-center justify-center gap-3 text-2xl font-bold text-white sm:text-3xl md:justify-start md:text-4xl">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8] ring-1 ring-[#38BDF8]/20 sm:h-10 sm:w-10">
              <FaLayerGroup size={18} aria-hidden="true" />
            </span>
            Skills & Tech Stack
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm font-normal text-[#94A3B8] sm:text-base md:mx-0">
            Modern technologies I use to build scalable web products.
          </p>
        </div>

        {/* SKILLS: TWO ROWS, ALWAYS MOVING */}
        <div
          className="relative -mx-4 flex flex-col gap-3 overflow-hidden py-3 sm:-mx-6 sm:gap-5 sm:py-4 lg:-mx-8"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
          }}
        >
          {/* Row 1: right -> left */}
          <MarqueeRow items={ROW_ONE} direction="left" duration={45} label="Skills, row 1" />
          {/* Row 2: left -> right (change to "left" to move the same way as row 1) */}
          <MarqueeRow items={ROW_TWO} direction="right" duration={40} label="Skills, row 2" />
        </div>

        {/* INTEGRATED EDUCATION COMPONENT */}
        <div className="mt-10 sm:mt-14">
          <Education />
        </div>
      </section>
    </div>
  );
};

export default Skill;