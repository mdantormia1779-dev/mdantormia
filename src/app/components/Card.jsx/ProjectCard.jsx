import Image from "next/image";
import { FaFolder, FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import {
  focusRing,
  formatDate,
  getProject,
  getTechIcon,
} from "./cardUtils";

const ProjectCard = ({ project, index, onOpen }) => {
  const { title, description, image, tech, live, github, category } =
    getProject(project);
  const updated = formatDate(project.updatedAt || project.createdAt);

  return (
    <article
      className="project-card group relative min-w-0 rounded-3xl bg-gradient-to-br from-[#38BDF8]/35 via-slate-400/10 to-[#2563EB]/30 p-[1px] transition-all duration-300 hover:-translate-y-1.5 hover:from-[#38BDF8]/70 hover:shadow-[0_24px_60px_-18px_rgba(56,189,248,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-gradient-to-b from-[#11223A] to-[#0B1526]">
        <button
          type="button"
          onClick={(event) => onOpen(index, event)}
          aria-label={`View details of ${title}`}
          className={`relative block h-48 w-full cursor-pointer overflow-hidden bg-[#0B1526] text-left sm:h-56 ${focusRing}`}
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

          {category && (
            <span className="absolute left-4 top-4 inline-flex max-w-[calc(100%-7.5rem)] items-center gap-1.5 truncate rounded-full border border-slate-400/20 bg-[#0B1526]/85 px-3 py-1 text-[11px] font-semibold text-[#38BDF8] backdrop-blur-md">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
              {category}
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

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          {updated && (
            <p className="mb-2 text-xs text-[#94A3B8]">Updated {updated}</p>
          )}

          <h3 className="mb-2 line-clamp-2 text-lg font-bold leading-snug text-[#F1F5F9] transition-colors group-hover:text-[#38BDF8] sm:text-xl">
            {title}
          </h3>

          <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-[#94A3B8]">
            {description}
          </p>

          <div className="mt-auto flex flex-wrap gap-2">
            {tech.slice(0, 4).map((t) => {
              const Icon = getTechIcon(t);
              return (
                <span
                  key={t}
                  title={t}
                  className="inline-flex max-w-full items-center gap-1.5 rounded-xl border border-slate-400/15 bg-[#0B1526]/75 px-2.5 py-1.5 text-xs font-medium text-[#E2E8F0] transition-colors group-hover:border-[#38BDF8]/35"
                >
                  <Icon
                    className="shrink-0 text-[13px] text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{t}</span>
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

        <div className="flex flex-col gap-3 border-t border-slate-400/15 bg-[#0B1526]/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F1F5F9] sm:justify-start sm:text-sm ${focusRing}`}
            >
              <FaGithub
                size={15}
                className="text-[#38BDF8]"
                aria-hidden="true"
              />
              <span>Code</span>
            </a>
          ) : (
            <span className="text-center text-xs text-slate-500 sm:text-left">
              Source private
            </span>
          )}

          <div
            className={`grid gap-2 sm:flex sm:items-center ${
              live ? "grid-cols-2" : "grid-cols-1"
            }`}
          >
            <button
              type="button"
              onClick={(event) => onOpen(index, event)}
              className={`cursor-pointer rounded-xl border border-slate-400/20 bg-[#11223A]/85 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#38BDF8]/40 hover:bg-[#182F4D] sm:text-sm ${focusRing}`}
            >
              Details
            </button>
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className={`group/live inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#38BDF8] px-3.5 py-2 text-xs font-semibold text-[#0B1526] transition-all hover:bg-[#7DD3FC] active:scale-95 sm:text-sm ${focusRing}`}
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
};

export default ProjectCard;
