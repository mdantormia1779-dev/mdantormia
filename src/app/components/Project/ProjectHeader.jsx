import { FaArrowRight, FaFolderOpen } from "react-icons/fa";
import Link from "next/link";
import { focusRing } from "../Card.jsx/Card";
import { CATEGORIES } from "./projectConfig";

const ProjectHeader = ({ activeCategory, onCategoryChange }) => (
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
      {CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onCategoryChange(category)}
          aria-pressed={activeCategory === category}
          className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${focusRing} ${
            activeCategory === category
              ? "bg-[#38BDF8] text-[#0B1526] shadow-lg shadow-[#38BDF8]/20"
              : "border border-slate-400/20 bg-[#11223A]/85 text-[#CBD5E1] hover:border-[#38BDF8]/40 hover:text-white"
          }`}
        >
          {category}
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
);

export default ProjectHeader;
