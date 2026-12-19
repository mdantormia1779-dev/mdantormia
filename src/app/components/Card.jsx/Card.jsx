"use client";

import React, { useCallback, useRef, useState } from "react";
import BigProjectCard from "./BigProjectCard";
import ProjectCard from "./ProjectCard";
import ProjectDetailsModal from "./ProjectDetailsModal";
import {
  fallbackProjects,
  focusRing,
  getProject,
  matchesCategory,
  sortProjectsByRecent,
} from "./cardUtils";

export {
  BigProjectCard,
  fallbackProjects,
  focusRing,
  getProject,
  matchesCategory,
  sortProjectsByRecent,
};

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
          (project) =>
            project.category?.toLowerCase() === category.toLowerCase() ||
            project.tech?.some((tech) =>
              tech.toLowerCase().includes(category.toLowerCase())
            )
        );

  const displayData = limit ? filtered.slice(0, limit) : filtered;

  const openDetails = (index, event) => {
    lastFocus.current = event.currentTarget;
    setOpenIndex(index);
  };

  const closeDetails = useCallback(() => {
    setOpenIndex(null);
    requestAnimationFrame(() => lastFocus.current?.focus?.());
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-7 xl:grid-cols-3">
        {displayData.map((project, index) => (
          <ProjectCard
            key={project.id || project._id || index}
            project={project}
            index={index}
            onOpen={openDetails}
          />
        ))}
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
