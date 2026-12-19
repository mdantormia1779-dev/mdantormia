import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaExternalLinkAlt, FaGithub, FaLayerGroup } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import {
  focusRing,
  formatDate,
  getProject,
  getTechIcon,
  hostOf,
} from "./cardUtils";

const ProjectDetailsModal = ({ projects, index, onClose, onNavigate }) => {
  const project = projects[index];
  const { title, description, image, tech, live, github, category } =
    getProject(project);
  const updated = formatDate(project.updatedAt || project.createdAt);
  const total = projects.length;

  const panelRef = useRef(null);
  const scrollRef = useRef(null);
  const closeRef = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [index]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && index < total - 1) {
        onNavigate(index + 1);
      } else if (event.key === "ArrowLeft" && index > 0) {
        onNavigate(index - 1);
      } else if (event.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const current = document.activeElement;
        if (!panelRef.current.contains(current)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && current === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && current === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total, onClose, onNavigate]);

  const navButton =
    "flex h-9 w-9 items-center justify-center rounded-xl border border-slate-400/20 bg-[#11223A]/85 text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-400/20 disabled:hover:text-[#CBD5E1] cursor-pointer";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-details-title"
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-[#030712]/80 backdrop-blur-md transition-opacity duration-300 motion-reduce:transition-none ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={panelRef}
        className={`relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-slate-400/20 bg-gradient-to-br from-[#12263F] to-[#0A1424] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] transition-all duration-300 motion-reduce:transition-none sm:rounded-3xl ${
          shown
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-6 scale-[0.97] opacity-0"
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

        <div className="relative z-10 flex shrink-0 items-center justify-between gap-2 border-b border-slate-400/15 px-3 py-3 sm:gap-3 sm:px-6">
          <span className="shrink-0 text-sm font-semibold tabular-nums text-[#CBD5E1]">
            {String(index + 1).padStart(2, "0")}
            <span className="text-[#94A3B8]">
              {" "}
              / {String(total).padStart(2, "0")}
            </span>
          </span>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => onNavigate(index - 1)}
              disabled={index === 0}
              aria-label="Previous project"
              className={`${navButton} ${focusRing}`}
            >
              <FiChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate(index + 1)}
              disabled={index === total - 1}
              aria-label="Next project"
              className={`${navButton} ${focusRing}`}
            >
              <FiChevronRight size={18} aria-hidden="true" />
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className={`${navButton} ${focusRing}`}
            >
              <FiX size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="relative z-10 grid flex-1 overflow-y-auto lg:grid-cols-[1.2fr_1fr]"
        >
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

          <div className="flex flex-col gap-5 p-5 pt-2 sm:gap-6 sm:p-8 sm:pt-2 lg:pl-4 lg:pt-8">
            <div className="space-y-3">
              {category && (
                <span className="inline-flex max-w-full truncate rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-xs font-medium text-[#7DD3FC]">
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

            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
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
                <dd className="mt-1 text-sm font-semibold text-white">
                  {tech.length}
                </dd>
              </div>
            </dl>

            {tech.length > 0 && (
              <div>
                <h3 className="mb-3 text-sm font-semibold text-[#CBD5E1]">
                  Built with
                </h3>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                  {tech.map((t) => {
                    const Icon = getTechIcon(t);
                    return (
                      <li
                        key={t}
                        className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-400/15 bg-[#0B1526]/60 px-3 py-2 text-sm font-medium text-[#E2E8F0]"
                      >
                        <Icon
                          className="shrink-0 text-[15px] text-[#38BDF8]"
                          aria-hidden="true"
                        />
                        <span className="truncate">{t}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {(live || github) && (
              <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-[#0B1526] shadow-lg shadow-[#38BDF8]/20 transition-colors hover:bg-[#7DD3FC] ${focusRing}`}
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
                    className={`inline-flex items-center justify-center gap-2 rounded-xl border border-slate-400/20 bg-[#11223A]/85 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#182F4D] ${focusRing}`}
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

export default ProjectDetailsModal;
