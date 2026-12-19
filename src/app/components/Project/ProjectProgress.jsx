import { focusRing, getProject } from "../Card.jsx/Card";
import { pad } from "./projectConfig";

const ProjectProgress = ({ barRef, active, total, visible, onNavigate }) => (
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
      {visible.map((project, index) => (
        <button
          key={project._id || project.id || getProject(project).title}
          type="button"
          onClick={() => onNavigate(index)}
          aria-label={`Go to ${getProject(project).title}`}
          aria-current={index === active ? "true" : undefined}
          className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${focusRing} ${
            index === active
              ? "w-6 bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.6)]"
              : "w-2 bg-slate-400/30 hover:bg-slate-400/60"
          }`}
        />
      ))}
    </nav>
  </div>
);

export default ProjectProgress;
