"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { FaFolderOpen, FaSearch, FaTimes } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import Card, {
  fallbackProjects,
  focusRing,
  getProject,
  matchesCategory,
  sortProjectsByRecent,
} from "../components/Card.jsx/Card";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ["All", "Full Stack", "Frontend", "Next.js"];

const ProjectPage = () => {
  const [projectData, setProjectData] = useState(sortProjectsByRecent(fallbackProjects));
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const containerRef = useRef(null);
  const deckRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    const fetchProjects = async () => {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      try {
        const res = await fetch(`${apiUrl}/projects`, { signal: controller.signal });
        clearTimeout(timeoutId);
        const data = await res.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setProjectData(sortProjectsByRecent(data.data));
        } else if (Array.isArray(data) && data.length > 0) {
          setProjectData(sortProjectsByRecent(data));
        }
      } catch {
        // Silently use fallback projects
      }
    };

    fetchProjects();
  }, []);

  const rawProjects = useMemo(
    () => (projectData.length > 0 ? sortProjectsByRecent(projectData) : fallbackProjects),
    [projectData]
  );

  // Numbers shown under the heading
  const stats = useMemo(() => {
    const techs = new Set();
    let liveCount = 0;
    rawProjects.forEach((p) => {
      const { tech, live } = getProject(p);
      tech.forEach((t) => techs.add(t.toLowerCase()));
      if (live) liveCount += 1;
    });
    return { projects: rawProjects.length, techs: techs.size, live: liveCount };
  }, [rawProjects]);

  const categoryCounts = useMemo(() => {
    const counts = {};
    CATEGORIES.forEach((cat) => {
      counts[cat] = rawProjects.filter((p) => matchesCategory(p, cat)).length;
    });
    return counts;
  }, [rawProjects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rawProjects.filter((project) => {
      if (!matchesCategory(project, selectedCategory)) return false;
      if (!q) return true;
      const { title, description, tech } = getProject(project);
      return (
        title.toLowerCase().includes(q) ||
        String(description).toLowerCase().includes(q) ||
        tech.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [rawProjects, selectedCategory, searchQuery]);

  // Header entrance + ScrollTrigger cards & progress bar (reverses cleanly on scroll up)
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      gsap.fromTo(
        ".project-page-header",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: "power2.out" }
      );

      const deckEl = deckRef.current;
      if (!deckEl) return;

      const cards = gsap.utils.toArray(deckEl.querySelectorAll(".project-card"));

      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: deckEl,
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );
      }

      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          {
            y: 72,
            scale: 0.94,
            opacity: 0.35,
            transformOrigin: "center top",
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              end: "top 32%",
              scrub: 0.8,
            },
          }
        );

        // Subtle stacking depth as the next project rises over the current one
        const nextCard = cards[idx + 1];
        if (nextCard) {
          gsap.to(card, {
            scale: 0.965,
            y: -10,
            opacity: 0.72,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 78%",
              end: "top 22%",
              scrub: 0.8,
            },
          });
        }
      });

      gsap.fromTo(
        ".project-cta-card",
        { y: 36, opacity: 0.4 },
        {
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".project-cta-card",
            start: "top 92%",
            end: "top 65%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    const refreshTimer = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshTimer);
      ctx.revert();
    };
  }, [filteredProjects.length, selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-x-clip bg-[#07192d] py-12 text-white md:py-20"
    >
      {/* Background: glows + soft dot grid */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-cyan-600/10 blur-[150px]" />
      <div className="pointer-events-none absolute -left-32 top-[55%] h-[420px] w-[420px] rounded-full bg-indigo-600/10 blur-[150px]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-30"
        style={{
          backgroundImage: "radial-gradient(rgba(148,163,184,0.18) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <header className="mx-auto mb-10 max-w-3xl space-y-4 text-center">
          <div className="project-page-header mt-8 lg:mt-0 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/60 px-3.5 py-1.5 text-xs font-semibold text-cyan-300 backdrop-blur-md">
            <FaFolderOpen className="text-xs text-cyan-400" aria-hidden="true" />
            Complete Portfolio
          </div>
          <h1 className="project-page-header text-3xl font-black tracking-tight sm:text-5xl md:text-6xl">
            All Creative{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h1>
          <p className="project-page-header text-sm font-normal text-slate-300 sm:text-base">
            Explore web applications, frontend architectures, client projects, and full-stack
            software. Open any project to see what it does and how it was built.
          </p>

          <dl className="project-page-header mx-auto inline-flex divide-x divide-cyan-500/20 overflow-hidden rounded-2xl border border-cyan-500/20 bg-[#091d34]/70 backdrop-blur-xl">
            {[
              ["Projects", stats.projects],
              ["Technologies", stats.techs],
              ["Live demos", stats.live],
            ].map(([label, value]) => (
              <div key={label} className="px-5 py-3 text-center sm:px-8">
                <dd className="text-xl font-extrabold tabular-nums text-white sm:text-2xl">
                  {value}
                </dd>
                <dt className="text-xs text-slate-400">{label}</dt>
              </div>
            ))}
          </dl>
        </header>

        {/* STICKY SEARCH & FILTERS BAR + SCROLL PROGRESS */}
        <div className="sticky top-4 z-30 mb-6 overflow-hidden rounded-3xl border border-cyan-500/30 bg-[#091d34]/85 shadow-2xl shadow-cyan-950/50 backdrop-blur-xl">
          <div className="flex flex-col items-center justify-between gap-4 p-4 md:flex-row">
            {/* SEARCH INPUT */}
            <div className="relative w-full md:w-80">
              <FaSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-cyan-400"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Search projects"
                placeholder="Search by name or tech (React, MongoDB)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border border-cyan-500/30 bg-[#07192d]/90 py-2.5 pl-11 pr-10 text-sm text-white placeholder-slate-400 transition-colors focus:border-cyan-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className={`absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white ${focusRing}`}
                >
                  <FaTimes size={11} aria-hidden="true" />
                </button>
              )}
            </div>

            {/* CATEGORIES */}
            <div className="flex w-full flex-wrap items-center justify-start gap-2 md:w-auto md:justify-end">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={isActive}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${focusRing} ${
                      isActive
                        ? "bg-cyan-500 text-white shadow-lg shadow-cyan-950/60"
                        : "border border-cyan-500/20 bg-cyan-950/40 text-slate-300 hover:bg-cyan-900/50 hover:text-white"
                    }`}
                  >
                    {cat}
                    <span
                      className={`rounded-md px-1.5 text-[11px] tabular-nums ${
                        isActive ? "bg-white/20" : "bg-white/5 text-slate-400"
                      }`}
                    >
                      {categoryCounts[cat]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrubbed deck progress line */}
          <div className="h-[2px] w-full bg-cyan-950/80">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400"
            />
          </div>
        </div>

        {/* RESULT COUNT */}
        <p className="mb-6 px-1 text-sm text-slate-400" aria-live="polite">
          Showing <span className="font-semibold text-slate-200">{filteredProjects.length}</span> of{" "}
          {rawProjects.length} projects
          {(searchQuery || selectedCategory !== "All") && (
            <button
              type="button"
              onClick={resetFilters}
              className={`ml-3 cursor-pointer rounded text-cyan-300 underline-offset-4 hover:underline ${focusRing}`}
            >
              Reset filters
            </button>
          )}
        </p>

        {/* PROJECTS DECK */}
        {filteredProjects.length > 0 ? (
          <div ref={deckRef} className="w-full">
            <Card projectData={filteredProjects} category="All" />
          </div>
        ) : (
          <div className="rounded-3xl border border-cyan-500/20 bg-[#091d34]/60 p-8 py-16 text-center backdrop-blur-xl">
            <FaFolderOpen className="mx-auto mb-3 text-4xl text-cyan-400/60" aria-hidden="true" />
            <h3 className="mb-1 text-lg font-bold text-white">No Projects Match Your Search</h3>
            <p className="mb-5 text-xs text-slate-300 sm:text-sm">
              Try searching with different keywords or reset your filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className={`cursor-pointer rounded-xl bg-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-cyan-950/50 transition-all hover:bg-cyan-600 sm:text-sm ${focusRing}`}
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* CALL TO ACTION */}
        <div className="project-cta-card relative mt-20 overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/60 via-[#091d34] to-indigo-950/60 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl"
          />
          <div className="relative space-y-3">
            <h3 className="text-xl font-extrabold text-white sm:text-2xl">
              Have a project in mind or need a custom build?
            </h3>
            <p className="mx-auto max-w-xl text-xs font-normal text-slate-300 sm:text-sm">
              Let&apos;s team up to build an exceptional digital product that delivers real value.
            </p>
            <div className="pt-3">
              <Link
                href="/contact"
                className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-950/50 transition-all hover:scale-105 active:scale-95 ${focusRing}`}
              >
                <FiSend aria-hidden="true" /> Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;