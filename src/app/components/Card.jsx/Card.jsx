"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  FaGithub,
  FaFolder,
  FaCode,
  FaBolt,
  FaExternalLinkAlt,
  FaLayerGroup,
} from "react-icons/fa";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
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
  SiExpo,
  SiNestjs,
  SiSupabase,
  SiCloudinary,
  SiStripe,
  SiJavascript,
  SiVercel,
  SiFirebase,
  SiMysql,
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
  { match: "neon", Icon: SiPostgresql },
  { match: "mysql", Icon: SiMysql },
  { match: "prisma", Icon: SiPrisma },
  { match: "supabase", Icon: SiSupabase },
  { match: "firebase", Icon: SiFirebase },
  { match: "cloudinary", Icon: SiCloudinary },
  { match: "stripe", Icon: SiStripe },
  { match: "expo", Icon: SiExpo },
  { match: "nest", Icon: SiNestjs },
  { match: "vercel", Icon: SiVercel },
  { match: "javascript", Icon: SiJavascript },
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

/* =====================================================
   SHARED HELPERS (used by the Project section)
   Read a project's fields safely, whatever the field names are.
   ===================================================== */

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]";

const pick = (project, keys) => {
  for (const key of keys) {
    const value = project?.[key];
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return "";
};

const getImage = (project) => {
  const value = pick(project, [
    "image",
    "thumbnail",
    "img",
    "imageUrl",
    "photo",
    "cover",
    "screenshot",
    "images",
  ]);
  if (Array.isArray(value)) {
    const first = value[0];
    return typeof first === "string" ? first : first?.url || "";
  }
  if (value && typeof value === "object") return value.url || value.src || "";
  return value || "";
};

const getTech = (project) => {
  const value = pick(project, [
    "technologies",
    "techStack",
    "tech",
    "tags",
    "stack",
    "tools",
  ]);
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === "string") {
    return value.split(",").map((t) => t.trim()).filter(Boolean);
  }
  return [];
};

export const getProject = (project) => ({
  title: pick(project, ["title", "name", "projectName"]) || "Untitled project",
  description: pick(project, ["description", "shortDescription", "desc", "summary"]),
  image: getImage(project),
  tech: getTech(project),
  live: pick(project, ["liveLink", "liveUrl", "live", "demo", "demoLink", "liveDemo", "link", "url"]),
  github: pick(project, ["githubLink", "github", "githubUrl", "repo", "repoLink", "sourceCode", "gitHub"]),
  category: [].concat(pick(project, ["category", "type"]) || []).join(", "),
});

export const matchesCategory = (project, category) => {
  if (category === "All") return true;
  const { category: cat, tech, title } = getProject(project);
  const haystack = `${cat} ${tech.join(" ")} ${title}`.toLowerCase();
  const wanted = category.toLowerCase();
  if (wanted === "full stack") {
    return /full[\s-]?stack|mern|node|express|mongo|prisma|postgres/.test(haystack);
  }
  return haystack.includes(wanted);
};

/* =====================================================
   BIG DECK CARD (one project, used by the Project section)
   `data-card` and `data-shade` are what GSAP animates: keep them.
   ===================================================== */

export const BigProjectCard = ({ project, index, total, deck = true }) => {
  const { title, description, image, tech, live, github, category } = getProject(project);
  const number = String(index + 1).padStart(2, "0");
  const reversed = index % 2 === 1;

  return (
    <div
      data-card
      aria-label={`Project ${index + 1} of ${total}: ${title}`}
      className={`pointer-events-none mb-8 will-change-transform ${
        deck ? "absolute inset-0 mb-0 flex items-center" : ""
      }`}
      style={{ zIndex: index + 1 }}
    >
      <article
        className={`proj-card pointer-events-auto w-full rounded-3xl bg-gradient-to-br from-[#38BDF8]/50 via-slate-400/15 to-[#2563EB]/40 p-[1px] shadow-2xl shadow-black/40 ${
          deck ? "h-full max-h-[680px]" : ""
        }`}
      >
        <div
          className={`relative grid overflow-hidden rounded-[calc(1.5rem-1px)] bg-gradient-to-br from-[#12263F] to-[#0D1A2E] ${
            reversed ? "lg:grid-cols-[1fr_1.3fr]" : "lg:grid-cols-[1.3fr_1fr]"
          } ${deck ? "h-full max-lg:grid-rows-[auto_minmax(0,1fr)]" : ""}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#38BDF8]/10 blur-3xl"
          />

          {/* IMAGE (browser frame) */}
          <div
            className={`relative flex min-h-0 items-center p-4 sm:p-6 lg:p-10 ${
              reversed ? "lg:order-2" : ""
            }`}
          >
            <div className="w-full overflow-hidden rounded-2xl border border-slate-400/20 bg-[#0B1526] shadow-2xl shadow-black/50 transition-transform duration-500 hover:scale-[1.015]">
              <div className="flex items-center gap-1.5 border-b border-slate-400/15 bg-[#11223A] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <div
                className={`aspect-[16/10] w-full bg-[#0B1526] ${
                  deck ? "max-h-[24svh] lg:max-h-[46svh]" : ""
                }`}
              >
                {image ? (
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#38BDF8]/10 to-[#2563EB]/10 text-[#38BDF8]/60">
                    <FaLayerGroup size={56} aria-hidden="true" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* DETAILS */}
          <div className="relative flex min-h-0 flex-col justify-center gap-3 p-5 pt-1 sm:gap-4 sm:p-7 sm:pt-1 lg:gap-5 lg:p-10 lg:pl-4 lg:pt-10">
            <div className="flex items-center gap-3 text-sm">
              <span className="font-extrabold text-[#38BDF8]">{number}</span>
              <span aria-hidden="true" className="h-px w-10 bg-slate-400/30" />
              <span className="text-[#94A3B8]">of {String(total).padStart(2, "0")}</span>
              {category && (
                <span className="ml-auto rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-xs font-medium text-[#7DD3FC]">
                  {category}
                </span>
              )}
            </div>

            <h3 className="text-xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
              {title}
            </h3>

            {description && (
              <p className="line-clamp-3 text-sm leading-relaxed text-[#94A3B8] sm:line-clamp-4 sm:text-base lg:line-clamp-5">
                {description}
              </p>
            )}

            {tech.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                {tech.slice(0, 8).map((t, idx) => {
                  const Icon = getTechIcon(t);
                  return (
                    <li
                      key={t}
                      title={t}
                      className={`inline-flex items-center gap-1.5 rounded-lg border border-slate-400/15 bg-[#0B1526]/60 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/40 hover:text-white ${
                        idx >= 4 ? "max-sm:hidden" : ""
                      }`}
                    >
                      <Icon className="shrink-0 text-[13px] text-[#38BDF8]" aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  );
                })}
              </ul>
            )}

            {(live || github) && (
              <div className="mt-1 flex flex-wrap gap-3">
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#0B1526] shadow-lg shadow-[#38BDF8]/20 transition-colors hover:bg-[#7DD3FC] ${focusRing}`}
                  >
                    Live demo
                    <FaExternalLinkAlt size={11} aria-hidden="true" />
                  </a>
                )}
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-[#11223A]/85 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#182F4D] ${focusRing}`}
                  >
                    <FaGithub className="text-[#38BDF8]" aria-hidden="true" />
                    GitHub
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Depth shade: GSAP fades this in as the card sinks into the deck */}
          <div
            data-shade
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#0B1526] opacity-0"
          />
        </div>
      </article>
    </div>
  );
};

/* =====================================================
   PROJECT DETAILS MODAL
   ===================================================== */

const formatDate = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const hostOf = (url) => {
  if (!url) return "preview";
  try {
    return new URL(url).host;
  } catch {
    return "preview";
  }
};

const ProjectDetailsModal = ({ projects, index, onClose, onNavigate }) => {
  const project = projects[index];
  const { title, description, image, tech, live, github, category } = getProject(project);
  const updated = formatDate(project.updatedAt || project.createdAt);
  const total = projects.length;

  const panelRef = useRef(null);
  const scrollRef = useRef(null);
  const closeRef = useRef(null);
  const [shown, setShown] = useState(false);

  // Open animation + scroll lock + initial focus
  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Back to the top when switching projects
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [index]);

  // Keyboard: Esc closes, arrows navigate, Tab stays inside the dialog
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && index < total - 1) {
        onNavigate(index + 1);
      } else if (e.key === "ArrowLeft" && index > 0) {
        onNavigate(index - 1);
      } else if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const current = document.activeElement;
        if (!panelRef.current.contains(current)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && current === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && current === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total, onClose, onNavigate]);

  const navBtn =
    "flex h-9 w-9 items-center justify-center rounded-xl border border-slate-400/20 bg-[#11223A]/85 text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-400/20 disabled:hover:text-[#CBD5E1] cursor-pointer";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-details-title"
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-[#030712]/80 backdrop-blur-md transition-opacity duration-300 motion-reduce:transition-none ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className={`relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-slate-400/20 bg-gradient-to-br from-[#12263F] to-[#0A1424] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] transition-all duration-300 motion-reduce:transition-none sm:rounded-3xl ${
          shown ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-[0.97] opacity-0"
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-12 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#38BDF8]/10 blur-3xl"
        />

        {/* Top bar */}
        <div className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-b border-slate-400/15 px-4 py-3 sm:px-6">
          <span className="text-sm font-semibold tabular-nums text-[#CBD5E1]">
            {String(index + 1).padStart(2, "0")}
            <span className="text-[#94A3B8]"> / {String(total).padStart(2, "0")}</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate(index - 1)}
              disabled={index === 0}
              aria-label="Previous project"
              className={`${navBtn} ${focusRing}`}
            >
              <FiChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate(index + 1)}
              disabled={index === total - 1}
              aria-label="Next project"
              className={`${navBtn} ${focusRing}`}
            >
              <FiChevronRight size={18} aria-hidden="true" />
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className={`${navBtn} ${focusRing}`}
            >
              <FiX size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div ref={scrollRef} className="relative z-10 grid flex-1 overflow-y-auto lg:grid-cols-[1.2fr_1fr]">
          {/* Preview */}
          <div className="p-4 sm:p-6 lg:p-8 lg:pr-4">
            <div className="overflow-hidden rounded-2xl border border-slate-400/20 bg-[#0B1526] shadow-2xl shadow-black/50 lg:sticky lg:top-0">
              <div className="flex items-center gap-1.5 border-b border-slate-400/15 bg-[#11223A] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-0.5 text-[11px] text-[#94A3B8]">
                  {hostOf(live)}
                </span>
              </div>
              <div className="aspect-[16/10] w-full bg-[#0B1526]">
                {image ? (
                  <img
                    src={image}
                    alt={`${title} preview`}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#38BDF8]/10 to-[#2563EB]/10 text-[#38BDF8]/60">
                    <FaLayerGroup size={56} aria-hidden="true" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-6 p-5 pt-2 sm:p-8 sm:pt-2 lg:pl-4 lg:pt-8">
            <div className="space-y-3">
              {category && (
                <span className="inline-flex rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-xs font-medium text-[#7DD3FC]">
                  {category}
                </span>
              )}
              <h2
                id="project-details-title"
                className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl"
              >
                {title}
              </h2>
              {description && (
                <p className="whitespace-pre-line text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  {description}
                </p>
              )}
            </div>

            <dl className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-slate-400/15 bg-white/[0.03] p-3">
                <dt className="text-xs text-[#94A3B8]">Type</dt>
                <dd className="mt-1 truncate text-sm font-semibold text-white">
                  {category || "Web app"}
                </dd>
              </div>
              <div className="rounded-2xl border border-slate-400/15 bg-white/[0.03] p-3">
                <dt className="text-xs text-[#94A3B8]">Updated</dt>
                <dd className="mt-1 truncate text-sm font-semibold text-white">
                  {updated || "Recently"}
                </dd>
              </div>
              <div className="rounded-2xl border border-slate-400/15 bg-white/[0.03] p-3">
                <dt className="text-xs text-[#94A3B8]">Technologies</dt>
                <dd className="mt-1 text-sm font-semibold text-white">{tech.length}</dd>
              </div>
            </dl>

            {tech.length > 0 && (
              <div>
                <h3 className="mb-3 text-sm font-semibold text-[#CBD5E1]">Built with</h3>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                  {tech.map((t) => {
                    const Icon = getTechIcon(t);
                    return (
                      <li
                        key={t}
                        className="flex items-center gap-2 rounded-xl border border-slate-400/15 bg-[#0B1526]/60 px-3 py-2 text-sm font-medium text-[#E2E8F0]"
                      >
                        <Icon className="shrink-0 text-[15px] text-[#38BDF8]" aria-hidden="true" />
                        <span className="truncate">{t}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {(live || github) && (
              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-[#0B1526] shadow-lg shadow-[#38BDF8]/20 transition-colors hover:bg-[#7DD3FC] ${focusRing}`}
                  >
                    Live demo
                    <FaExternalLinkAlt size={11} aria-hidden="true" />
                  </a>
                )}
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-[#11223A]/85 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#182F4D] ${focusRing}`}
                  >
                    <FaGithub className="text-[#38BDF8]" aria-hidden="true" />
                    Source code
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

/* =====================================================
   GRID CARD (used on the /project page)
   Same props as before: projectData, limit, category.
   Click a card to open its full details.
   ===================================================== */

const Card = ({ projectData = [], limit, category = "All" }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const lastFocus = useRef(null);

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

  const openDetails = (i, e) => {
    lastFocus.current = e.currentTarget;
    setOpenIndex(i);
  };
  const closeDetails = useCallback(() => {
    setOpenIndex(null);
    requestAnimationFrame(() => lastFocus.current?.focus?.());
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {displayData.map((project, index) => {
          const { title, description, image, tech, live, github, category: cat } =
            getProject(project);
          const updated = formatDate(project.updatedAt || project.createdAt);

          return (
            <article
              key={project.id || project._id || index}
              className="project-card group relative rounded-3xl bg-gradient-to-br from-[#38BDF8]/35 via-slate-400/10 to-[#2563EB]/30 p-[1px] transition-all duration-300 hover:-translate-y-1.5 hover:from-[#38BDF8]/70 hover:shadow-[0_24px_60px_-18px_rgba(56,189,248,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-gradient-to-b from-[#11223A] to-[#0B1526]">
                {/* IMAGE (opens details) */}
                <button
                  type="button"
                  onClick={(e) => openDetails(index, e)}
                  aria-label={`View details of ${title}`}
                  className={`relative block h-56 w-full cursor-pointer overflow-hidden bg-[#0B1526] text-left ${focusRing}`}
                >
                  {image ? (
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#0B1526] text-slate-500">
                      <FaFolder size={44} />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1526] via-[#0B1526]/30 to-transparent" />

                  {cat && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-slate-400/20 bg-[#0B1526]/85 px-3 py-1 text-[11px] font-semibold text-[#38BDF8] backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                      {cat}
                    </span>
                  )}

                  {project.featured && (
                    <span className="absolute right-4 top-4 rounded-full bg-[#38BDF8] px-3 py-1 text-[11px] font-bold text-[#0B1526] shadow-lg shadow-[#38BDF8]/30">
                      Featured
                    </span>
                  )}

                  <span className="absolute bottom-4 left-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:transition-none">
                    View details
                    <FiArrowUpRight aria-hidden="true" />
                  </span>
                </button>

                {/* CONTENT */}
                <div className="flex flex-1 flex-col p-6">
                  {updated && (
                    <p className="mb-2 text-xs text-[#94A3B8]">Updated {updated}</p>
                  )}

                  <h3 className="mb-2 line-clamp-2 text-lg font-bold leading-snug text-[#F1F5F9] transition-colors group-hover:text-[#38BDF8] sm:text-xl">
                    {title}
                  </h3>

                  <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-[#94A3B8]">
                    {description}
                  </p>

                  {/* TECH ICONS */}
                  <div className="mt-auto flex flex-wrap gap-2">
                    {tech.slice(0, 4).map((t) => {
                      const Icon = getTechIcon(t);
                      return (
                        <span
                          key={t}
                          title={t}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/15 bg-[#0B1526]/75 px-2.5 py-1.5 text-xs font-medium text-[#E2E8F0] transition-colors group-hover:border-[#38BDF8]/35"
                        >
                          <Icon className="shrink-0 text-[13px] text-[#38BDF8]" aria-hidden="true" />
                          <span>{t}</span>
                        </span>
                      );
                    })}
                    {tech.length > 4 && (
                      <span
                        title={tech.slice(4).join(", ")}
                        className="inline-flex items-center rounded-xl border border-dashed border-slate-400/25 px-2.5 py-1.5 text-xs font-medium text-[#94A3B8]"
                      >
                        +{tech.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* FOOTER */}
                <div className="flex items-center justify-between gap-3 border-t border-slate-400/15 bg-[#0B1526]/40 px-6 py-4">
                  {github ? (
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F1F5F9] sm:text-sm ${focusRing}`}
                    >
                      <FaGithub size={15} className="text-[#38BDF8]" aria-hidden="true" />
                      <span>Code</span>
                    </a>
                  ) : (
                    <span className="text-xs text-slate-500">Source private</span>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => openDetails(index, e)}
                      className={`cursor-pointer rounded-xl border border-slate-400/20 bg-[#11223A]/85 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#38BDF8]/40 hover:bg-[#182F4D] sm:text-sm ${focusRing}`}
                    >
                      Details
                    </button>
                    {live && (
                      <a
                        href={live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group/live inline-flex items-center gap-1.5 rounded-xl bg-[#38BDF8] px-3.5 py-2 text-xs font-semibold text-[#0B1526] transition-all hover:bg-[#7DD3FC] active:scale-95 sm:text-sm ${focusRing}`}
                      >
                        <span>Live</span>
                        <FiArrowUpRight
                          className="text-sm transition-transform group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {openIndex !== null && displayData[openIndex] && (
        <ProjectDetailsModal
          projects={displayData}
          index={openIndex}
          onClose={closeDetails}
          onNavigate={setOpenIndex}
        />
      )}
    </>
  );
};

export default Card;