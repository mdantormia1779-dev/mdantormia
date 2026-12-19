"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  FaArrowRight,
  FaExternalLinkAlt,
  FaFolderOpen,
  FaGithub,
  FaLayerGroup,
} from "react-icons/fa";
import Card, { fallbackProjects, sortProjectsByRecent } from "../Card.jsx/Card";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* =====================================================
   SETTINGS
   ===================================================== */

const CATEGORIES = ["All", "Full Stack", "Frontend", "Next.js"];
const LIMIT = 3; // how many projects to show on this section

/* =====================================================
   HELPERS
   Read a project's fields safely, whatever the field names are.
   ===================================================== */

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

const getProject = (project) => ({
  title: pick(project, ["title", "name", "projectName"]) || "Untitled project",
  description: pick(project, ["description", "shortDescription", "desc", "summary"]),
  image: getImage(project),
  tech: getTech(project),
  live: pick(project, ["liveLink", "liveUrl", "live", "demo", "demoLink", "liveDemo", "link", "url"]),
  github: pick(project, ["githubLink", "github", "githubUrl", "repo", "repoLink", "sourceCode", "gitHub"]),
  category: [].concat(pick(project, ["category", "type"]) || []).join(", "),
});

const matchesCategory = (project, category) => {
  if (category === "All") return true;
  const { category: cat, tech, title } = getProject(project);
  const haystack = `${cat} ${tech.join(" ")} ${title}`.toLowerCase();
  const wanted = category.toLowerCase();
  if (wanted === "full stack") {
    return /full[\s-]?stack|mern|node|express|mongo|prisma|postgres/.test(haystack);
  }
  return haystack.includes(wanted);
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]";

/* =====================================================
   ONE BIG PROJECT CARD
   ===================================================== */

const BigProjectCard = ({ project, index, total }) => {
  const { title, description, image, tech, live, github, category } = getProject(project);
  const number = String(index + 1).padStart(2, "0");
  const reversed = index % 2 === 1;

  return (
    <div
      className="proj-stack mb-8 lg:sticky lg:top-[calc(6rem+var(--stack)*14px)] lg:mb-10"
      style={{ "--stack": index }}
    >
      <div className="proj-reveal">
        <article className="proj-card rounded-3xl bg-gradient-to-br from-[#38BDF8]/50 via-slate-400/15 to-[#2563EB]/40 p-[1px] shadow-2xl shadow-black/40 will-change-transform">
          <div
            className={`relative grid overflow-hidden rounded-[calc(1.5rem-1px)] bg-gradient-to-br from-[#12263F] to-[#0D1A2E] lg:min-h-[calc(100vh-10rem)] lg:grid-cols-[1.3fr_1fr] ${
              reversed ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#38BDF8]/10 blur-3xl"
            />

            {/* IMAGE (browser frame) */}
            <div className="relative flex items-center p-5 sm:p-8 lg:p-10">
              <div className="w-full overflow-hidden rounded-2xl border border-slate-400/20 bg-[#0B1526] shadow-2xl shadow-black/50 transition-transform duration-500 hover:scale-[1.015]">
                <div className="flex items-center gap-1.5 border-b border-slate-400/15 bg-[#11223A] px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="aspect-[16/10] w-full bg-[#0B1526]">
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
            <div className="relative flex flex-col justify-center gap-5 p-6 pt-2 sm:p-8 sm:pt-2 lg:p-10 lg:pl-4">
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

              <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                {title}
              </h3>

              {description && (
                <p className="line-clamp-5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  {description}
                </p>
              )}

              {tech.length > 0 && (
                <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                  {tech.slice(0, 8).map((t) => (
                    <li
                      key={t}
                      className="rounded-lg border border-slate-400/15 bg-[#0B1526]/60 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/40 hover:text-white"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              {(live || github) && (
                <div className="mt-1 flex flex-wrap gap-3">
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
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

/* =====================================================
   SECTION
   ===================================================== */

const Project = () => {
  const [projectData, setProjectData] = useState(sortProjectsByRecent(fallbackProjects));
  const [activeCategory, setActiveCategory] = useState("All");
  const containerRef = useRef(null);
  const listRef = useRef(null);

  // Fast background fetch with timeout and sorting
  useEffect(() => {
    const fetchProjects = async () => {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      try {
        const response = await fetch(`${apiUrl}/projects`, { signal: controller.signal });
        clearTimeout(timeoutId);
        const result = await response.json();
        if (result.success && Array.isArray(result.data) && result.data.length > 0) {
          setProjectData(sortProjectsByRecent(result.data));
        } else if (Array.isArray(result) && result.length > 0) {
          setProjectData(sortProjectsByRecent(result));
        }
      } catch {
        // Silently use fallback projects
      }
    };

    fetchProjects();
  }, []);

  const visible = useMemo(
    () => projectData.filter((p) => matchesCategory(p, activeCategory)).slice(0, LIMIT),
    [projectData, activeCategory]
  );

  // Scroll animations
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = containerRef.current;
    if (!root) return;

    const mm = gsap.matchMedia(root);

    // Header + cards fade in (skipped when the device asks for reduced motion)
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ".project-header-reveal",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" }
      );

      gsap.utils.toArray(".proj-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });
    });

    // Big screens: when the next project slides over, the previous one
    // shrinks and fades back, like a stack of cards.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const stacks = gsap.utils.toArray(".proj-stack");
      stacks.forEach((stack, i) => {
        const next = stacks[i + 1];
        if (!next) return;
        gsap.to(stack.querySelector(".proj-card"), {
          scale: 0.92,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: next,
            start: "top 90%",
            end: "top 25%",
            scrub: true,
          },
        });
      });
    });

    ScrollTrigger.refresh();

    return () => mm.revert();
  }, [visible.length, activeCategory]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-x-clip bg-[#0B1526] py-6 text-[#F1F5F9]"
    >
      {/* Background glow + soft dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/2 h-[400px] w-[400px] rounded-full bg-[#38BDF8]/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[600px] opacity-[0.3]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148,163,184,0.18) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />

      <div className="container relative z-10 mx-auto px-4 pb-16 sm:px-6 lg:px-8">
        {/* HEADER & FILTER */}
        <div className="project-header-reveal mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="text-center md:text-left">
            <h2 className="flex items-center justify-center gap-3 text-2xl font-bold text-white sm:text-3xl md:justify-start md:text-4xl">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8] ring-1 ring-[#38BDF8]/20">
                <FaFolderOpen size={18} aria-hidden="true" />
              </span>
              Recent Projects
            </h2>
            <p className="mt-2 max-w-xl text-sm font-normal text-[#94A3B8] sm:text-base">
              Web applications I built, from idea to deployment.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 md:justify-end">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${focusRing} ${
                  activeCategory === cat
                    ? "bg-[#38BDF8] text-[#0B1526] shadow-lg shadow-[#38BDF8]/20"
                    : "border border-slate-400/20 bg-[#11223A]/85 text-[#CBD5E1] hover:border-[#38BDF8]/40 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}

            <Link
              href="/project"
              className={`group ml-1 hidden items-center gap-1.5 rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-1.5 text-xs font-semibold text-[#7DD3FC] transition-colors hover:text-white sm:text-sm lg:inline-flex ${focusRing}`}
            >
              Explore All
              <FaArrowRight
                size={11}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* BIG PROJECT CARDS (one by one, stacked while scrolling) */}
        <div ref={listRef} key={activeCategory}>
          {visible.length > 0 ? (
            visible.map((project, i) => (
              <BigProjectCard
                key={project._id || project.id || getProject(project).title}
                project={project}
                index={i}
                total={visible.length}
              />
            ))
          ) : (
            <p className="rounded-2xl border border-slate-400/15 bg-[#11223A]/80 px-6 py-10 text-center text-sm text-[#94A3B8]">
              No projects in this category yet.
            </p>
          )}
        </div>

        {/* MOBILE VIEW ALL */}
        <div className="mt-6 text-center lg:hidden">
          <Link
            href="/project"
            className={`inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#0B1526] shadow-lg shadow-[#38BDF8]/20 transition-transform active:scale-95 ${focusRing}`}
          >
            View All Projects
            <FaArrowRight size={11} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Project;