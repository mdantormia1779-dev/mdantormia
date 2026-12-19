"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FaArrowRight, FaFolderOpen } from "react-icons/fa";
import {
  BigProjectCard,
  fallbackProjects,
  focusRing,
  getProject,
  matchesCategory,
  sortProjectsByRecent,
} from "../Card.jsx/Card";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* =====================================================
   SETTINGS
   ===================================================== */

const CATEGORIES = ["All", "Full Stack", "Frontend", "Next.js"];
const LIMIT = 3;

const SCRUB = 1;
const SNAP = false;
const DESKTOP_STEP_VH = 0.9;
const MOBILE_STEP_VH = 0.75;
const RESPECT_REDUCED_MOTION = true;

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const pad = (n) => String(n).padStart(2, "0");

/* =====================================================
   SECTION
   ===================================================== */

const Project = () => {
  const [projectData, setProjectData] = useState(() => sortProjectsByRecent(fallbackProjects));
  const [activeCategory, setActiveCategory] = useState("All");
  const [active, setActive] = useState(0);
  const [env, setEnv] = useState({ reduced: false, mobile: false });

  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const listRef = useRef(null);
  const barRef = useRef(null);
  const triggerRef = useRef(null);

  // Fast background fetch with timeout and sorting
  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    const fetchProjects = async () => {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
      try {
        const response = await fetch(`${apiUrl}/projects`, { signal: controller.signal });
        const result = await response.json();
        if (result?.success && Array.isArray(result.data) && result.data.length > 0) {
          setProjectData(sortProjectsByRecent(result.data));
        } else if (Array.isArray(result) && result.length > 0) {
          setProjectData(sortProjectsByRecent(result));
        }
      } catch {
        // Silently keep fallback projects
      } finally {
        clearTimeout(timeoutId);
      }
    };

    fetchProjects();
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  // Device settings: reduced motion + phone size
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mb = window.matchMedia("(max-width: 767px)");
    const read = () => setEnv({ reduced: rm.matches, mobile: mb.matches });
    read();
    rm.addEventListener("change", read);
    mb.addEventListener("change", read);
    return () => {
      rm.removeEventListener("change", read);
      mb.removeEventListener("change", read);
    };
  }, []);

  const visible = useMemo(
    () => projectData.filter((p) => matchesCategory(p, activeCategory)).slice(0, LIMIT),
    [projectData, activeCategory]
  );

  const total = visible.length;
  const animated = total > 1 && !(RESPECT_REDUCED_MOTION && env.reduced);
  const stepVh = env.mobile ? MOBILE_STEP_VH : DESKTOP_STEP_VH;
  const depthK = env.mobile ? 0.6 : 1;

  // Header fade-in (once)
  useEffect(() => {
    const root = containerRef.current;
    if (!root || !animated) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-header-reveal",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power2.out", clearProps: "transform" }
      );
    }, root);

    return () => ctx.revert();
  }, [animated]);

  // Sticky stacked-deck animation (CSS sticky + scrubbed GSAP timeline)
  useEffect(() => {
    const root = containerRef.current;
    const track = trackRef.current;
    const list = listRef.current;
    if (!root || !track || !list || !animated) return;

    let lastActive = -1;

    const ctx = gsap.context(() => {
      const cards = Array.from(list.querySelectorAll("[data-card]"));
      if (cards.length < 2) return;

      const shades = cards.map((c) => c.querySelector("[data-shade]"));
      const k = depthK;

      const pose = (idx, d) => ({
        scale: 1 - 0.06 * d * k,
        y: -28 * d * k,
        rotationX: 5 * d * k,
        rotation: (idx % 2 === 0 ? -1 : 1) * 0.9 * d * k,
        opacity: clamp(3 - d, 0, 1),
      });
      const shadeAt = (d) => Math.min(0.75, 0.38 * d);

      gsap.set(cards, {
        transformPerspective: 1400,
        transformOrigin: "50% 100%",
        force3D: true,
      });

      cards.forEach((card, i) => {
        if (i === 0) {
          gsap.set(card, { ...pose(0, 0), yPercent: 0 });
        } else {
          gsap.set(card, { yPercent: 105, scale: 1.03, opacity: 1 });
        }
        if (shades[i]) {
          gsap.set(shades[i], { opacity: 0 });
        }
      });

      const applyActive = (i) => {
        cards.forEach((c, idx) => {
          if (idx === i) c.removeAttribute("inert");
          else c.setAttribute("inert", "");
        });
        setActive(i);
      };

      const sync = (self) => {
        if (!self) return;
        const progress = clamp(self.progress, 0, 1);
        if (barRef.current) gsap.set(barRef.current, { scaleX: progress });
        const next = Math.round(progress * (cards.length - 1));
        if (next !== lastActive) {
          lastActive = next;
          applyActive(next);
        }
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: SCRUB,
          invalidateOnRefresh: true,
          snap: SNAP
            ? {
                snapTo: 1 / (cards.length - 1),
                duration: { min: 0.2, max: 0.5 },
                ease: "power1.inOut",
              }
            : undefined,
          onUpdate: sync,
          onRefresh: sync,
        },
      });

      triggerRef.current = tl.scrollTrigger || null;

      // Step t: incoming card t rises; earlier cards step 1 level deeper without overlapping tweens
      const transitions = cards.length - 1;
      for (let t = 1; t <= transitions; t++) {
        const at = t - 1;

        tl.fromTo(
          cards[t],
          { yPercent: 105, scale: 1.03 },
          { yPercent: 0, scale: 1, duration: 1, ease: "power2.out", immediateRender: false },
          at
        );

        for (let j = 0; j < t; j++) {
          const fromDepth = t - 1 - j;
          const toDepth = t - j;

          tl.to(
            cards[j],
            {
              ...pose(j, toDepth),
              duration: 1,
              ease: "power1.inOut",
              immediateRender: false,
            },
            at
          );

          if (shades[j]) {
            tl.to(
              shades[j],
              {
                opacity: shadeAt(toDepth),
                duration: 1,
                ease: "power1.inOut",
                immediateRender: false,
              },
              at
            );
          }

          // Keep initial depth consistent on reverse scroll
          if (fromDepth === 0 && at === 0) {
            gsap.set(cards[j], pose(j, 0));
          }
        }
      }

      if (tl.scrollTrigger) {
        sync(tl.scrollTrigger);
      }
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    const rafId = requestAnimationFrame(refresh);
    window.addEventListener("load", refresh);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", refresh);
      ctx.revert();
      list.querySelectorAll("[data-card]").forEach((c) => c.removeAttribute("inert"));
      triggerRef.current = null;
      setActive(0);
    };
  }, [animated, total, activeCategory, stepVh, depthK, projectData]);

  const goTo = useCallback(
    (i) => {
      const st = triggerRef.current;
      if (!st || total < 2) return;
      const y = st.start + (i / (total - 1)) * (st.end - st.start);
      window.scrollTo({ top: y, behavior: "smooth" });
    },
    [total]
  );

  return (
    <section ref={containerRef} className="relative overflow-x-clip bg-[#0B1526] text-[#F1F5F9]">
      {/* TRACK: tall wrapper that gives the sticky stage its scroll room */}
      <div
        ref={trackRef}
        className="relative"
        style={
          animated
            ? { height: `calc(100svh + ${Math.round((total - 1) * stepVh * 100)}svh)` }
            : undefined
        }
      >
        {/* STAGE: sticks to the top while the track scrolls past */}
        <div
          className={`relative py-6 ${
            animated ? "sticky top-0 h-[100svh] overflow-hidden" : ""
          }`}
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

          <div
            className={`container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 ${
              animated ? "flex h-full flex-col pb-2" : "pb-16"
            }`}
          >
            {/* HEADER & FILTER */}
            <div className="project-header-reveal mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end lg:mb-8 lg:gap-6">
              <div className="text-center md:text-left">
                <h2 className="flex items-center justify-center gap-3 text-2xl font-bold text-white sm:text-3xl md:justify-start md:text-4xl">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8] ring-1 ring-[#38BDF8]/20">
                    <FaFolderOpen size={18} aria-hidden="true" />
                  </span>
                  Recent Projects
                </h2>
                <p className="mt-2 hidden max-w-xl text-sm font-normal text-[#94A3B8] sm:block sm:text-base">
                  Web applications I built, from idea to deployment.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 md:justify-end">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setActive(0);
                    }}
                    aria-pressed={activeCategory === cat}
                    className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${focusRing} ${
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
                  className={`group inline-flex items-center gap-1.5 rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1.5 text-xs font-semibold text-[#7DD3FC] transition-colors hover:text-white sm:ml-1 sm:px-3.5 sm:text-sm ${focusRing}`}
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

            {/* PROGRESS */}
            {animated && (
              <div className="mb-4 flex items-center gap-4">
                <div aria-hidden="true" className="h-px flex-1 bg-slate-400/20">
                  <div
                    ref={barRef}
                    className="h-full origin-left bg-gradient-to-r from-[#38BDF8] to-[#2563EB]"
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>
                <span
                  className="text-xs font-semibold tabular-nums text-[#CBD5E1] sm:text-sm"
                  aria-live="polite"
                >
                  {pad(active + 1)}
                  <span className="text-[#94A3B8]"> / {pad(total)}</span>
                </span>
                <nav aria-label="Project navigation" className="flex gap-1.5">
                  {visible.map((p, i) => (
                    <button
                      key={p._id || p.id || getProject(p).title}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to ${getProject(p).title}`}
                      aria-current={i === active ? "true" : undefined}
                      className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${focusRing} ${
                        i === active
                          ? "w-6 bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                          : "w-2 bg-slate-400/30 hover:bg-slate-400/60"
                      }`}
                    />
                  ))}
                </nav>
              </div>
            )}

            {/* BIG PROJECT CARDS */}
            <div
              ref={listRef}
              key={`${activeCategory}-${animated}`}
              className={`relative ${
                animated ? "min-h-0 flex-1 [clip-path:inset(-60px_-60px_0_-60px)]" : ""
              }`}
            >
              {total > 0 ? (
                visible.map((project, i) => (
                  <BigProjectCard
                    key={project._id || project.id || getProject(project).title}
                    project={project}
                    index={i}
                    total={total}
                    deck={animated}
                  />
                ))
              ) : (
                <p className="rounded-2xl border border-slate-400/15 bg-[#11223A]/80 px-6 py-10 text-center text-sm text-[#94A3B8]">
                  No projects in this category yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;