"use client";

import Image from "next/image";
import React from "react";
import { FaGithub, FaFolder, FaCode, FaBolt } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import {
  SiNextdotjs,
  SiReact,
  SiMongodb,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiRedux,
  SiTypescript,
  SiChartdotjs,
  SiDaisyui,
  SiFramer,
  SiPostgresql,
  SiPrisma,
} from "react-icons/si";
import { MdSecurity } from "react-icons/md";

export const fallbackProjects = [
  {
    _id: "p1",
    name: "DevSphere - Developer Community Platform",
    description:
      "A full-stack social platform for developers featuring technical article publishing, interactive code snippets, bookmarking, and discussion threads.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    category: "Full Stack",
    tech: ["Next.js 15", "React", "MongoDB", "Tailwind CSS", "Better Auth"],
    github: "https://github.com/mdantormia1779-dev",
    live: "https://mdantormia.vercel.app",
    featured: true,
    updatedAt: "2026-08-28T18:00:00.000Z",
  },
  {
    _id: "p2",
    name: "ShopVibe - Modern E-Commerce Platform",
    description:
      "Modern e-commerce store with product filtering, cart drawer, checkout workflow, Stripe payment gateway, and responsive dashboard.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    category: "Full Stack",
    tech: ["React.js", "Node.js", "Express.js", "Redux Toolkit", "MongoDB"],
    github: "https://github.com/mdantormia1779-dev",
    live: "https://mdantormia.vercel.app",
    featured: true,
    updatedAt: "2026-08-27T12:00:00.000Z",
  },
  {
    _id: "p3",
    name: "TaskSync - Team Task Management Dashboard",
    description:
      "Collaborative task management tool with drag-and-drop kanban boards, priority tagging, analytics chart reporting, and real-time status updates.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    category: "Frontend",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Chart.js", "DaisyUI"],
    github: "https://github.com/mdantormia1779-dev",
    live: "https://mdantormia.vercel.app",
    featured: true,
    updatedAt: "2026-08-26T10:00:00.000Z",
  },
  {
    _id: "p4",
    name: "PulseUI - SaaS Landing & Component System",
    description:
      "Ultra-modern SaaS landing page with dark glassmorphic design, smooth GSAP animations, pricing calculators, and responsive interactive elements.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    category: "Frontend",
    tech: ["React.js", "GSAP", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/mdantormia1779-dev",
    live: "https://mdantormia.vercel.app",
    featured: false,
    updatedAt: "2026-08-25T08:00:00.000Z",
  },
  {
    _id: "p5",
    name: "LearnNest - Educational Course Hub",
    description:
      "Online learning platform allowing students to browse curated video tutorials, track quiz progress, download notes, and receive certificates.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    category: "Full Stack",
    tech: ["Next.js", "MongoDB", "Express", "Node.js", "Tailwind"],
    github: "https://github.com/mdantormia1779-dev",
    live: "https://mdantormia.vercel.app",
    featured: false,
    updatedAt: "2026-08-24T06:00:00.000Z",
  },
];

const TECH_ICON_MAP = [
  { match: "next", Icon: SiNextdotjs },
  { match: "react", Icon: SiReact },
  { match: "mongo", Icon: SiMongodb },
  { match: "postgres", Icon: SiPostgresql },
  { match: "prisma", Icon: SiPrisma },
  { match: "tailwind", Icon: SiTailwindcss },
  { match: "node", Icon: SiNodedotjs },
  { match: "express", Icon: SiExpress },
  { match: "redux", Icon: SiRedux },
  { match: "typescript", Icon: SiTypescript },
  { match: "chart", Icon: SiChartdotjs },
  { match: "daisy", Icon: SiDaisyui },
  { match: "gsap", Icon: FaBolt },
  { match: "framer", Icon: SiFramer },
  { match: "auth", Icon: MdSecurity },
];

const getTechIcon = (techName = "") => {
  const lower = techName.toLowerCase();
  const found = TECH_ICON_MAP.find((item) => lower.includes(item.match));
  return found ? found.Icon : FaCode;
};

export const sortProjectsByRecent = (projects = []) => {
  if (!Array.isArray(projects)) return [];
  return [...projects].sort((a, b) => {
    const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
    const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
    if (dateA && dateB && dateA !== dateB) return dateB - dateA;

    const createA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const createB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    if (createA && createB && createA !== createB) return createB - createA;

    if (
      typeof a._id === "string" &&
      typeof b._id === "string" &&
      a._id.length === 24 &&
      b._id.length === 24
    ) {
      return b._id.localeCompare(a._id);
    }

    return 0;
  });
};

const Card = ({ projectData = [], limit, category = "All" }) => {
  const rawList =
    Array.isArray(projectData) && projectData.length > 0
      ? sortProjectsByRecent(projectData)
      : fallbackProjects;

  const filtered =
    category === "All"
      ? rawList
      : rawList.filter(
          (p) =>
            p.category?.toLowerCase() === category.toLowerCase() ||
            p.tech?.some((t) =>
              t.toLowerCase().includes(category.toLowerCase())
            )
        );

  const displayData = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      {displayData.map((project, index) => (
        <article
          key={project.id || project._id || index}
          className="project-card group relative bg-[#11223A]/85 backdrop-blur-xl border border-slate-400/18 hover:border-[#38BDF8]/50 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(2,8,20,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#182F4D]/75 flex flex-col justify-between"
        >
          <div>
            {/* PROJECT PREVIEW IMAGE */}
            <div className="relative h-52 w-full overflow-hidden bg-[#0B1526]">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.name || "Project"}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#0B1526] text-slate-500">
                  <FaFolder size={44} />
                </div>
              )}

              {/* Seamless Alpine Gradient Fade */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#11223A] via-[#0B1526]/25 to-transparent" />

              {/* Category Pill */}
              {project.category && (
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full bg-[#0B1526]/85 backdrop-blur-md text-[#38BDF8] border border-slate-400/20 font-semibold tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                    {project.category}
                  </span>
                </div>
              )}
            </div>

            {/* CONTENT AREA */}
            <div className="p-6">
              <h3 className="text-lg sm:text-xl font-bold text-[#F1F5F9] group-hover:text-[#38BDF8] transition-colors line-clamp-1 mb-2">
                {project.name}
              </h3>

              <p className="text-[#94A3B8] text-sm leading-relaxed line-clamp-3 mb-5">
                {project.description}
              </p>

              {/* TECH ICONS & BADGES */}
              <div className="flex flex-wrap gap-2">
                {project.tech?.map((t, idx) => {
                  const Icon = getTechIcon(t);
                  return (
                    <span
                      key={idx}
                      title={t}
                      className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-xl bg-[#0B1526]/75 text-[#E2E8F0] border border-slate-400/15 group-hover:border-[#38BDF8]/35 transition-colors font-medium"
                    >
                      <Icon className="text-[13px] text-[#38BDF8] shrink-0" />
                      <span>{t}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS FOOTER */}
          <div className="px-6 py-4 border-t border-slate-400/15 mt-auto flex items-center justify-between gap-3 bg-[#0B1526]/35">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#94A3B8] hover:text-[#F1F5F9] transition-colors"
              >
                <FaGithub size={15} className="text-[#38BDF8]" />
                <span>Code</span>
              </a>
            ) : (
              <span className="text-xs text-slate-500">Source Private</span>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0B1526] text-xs sm:text-sm font-semibold transition-all group/live active:scale-95"
              >
                <span>Live Demo</span>
                <FiArrowUpRight className="text-sm group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5 transition-transform" />
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
};

export default Card;