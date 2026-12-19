import { BigProjectCard, getProject } from "../Card.jsx/Card";

const ProjectDeck = ({
  listRef,
  activeCategory,
  animated,
  total,
  visible,
}) => (
  <div
    ref={listRef}
    key={`${activeCategory}-${animated}`}
    className={`relative ${
      animated ? "min-h-0 flex-1 [clip-path:inset(-60px_-60px_0_-60px)]" : ""
    }`}
  >
    {total > 0 ? (
      visible.map((project, index) => (
        <BigProjectCard
          key={project._id || project.id || getProject(project).title}
          project={project}
          index={index}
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
);

export default ProjectDeck;
