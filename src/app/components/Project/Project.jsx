"use client";

import { useMemo, useState } from "react";
import { matchesCategory } from "../Card.jsx/Card";
import ProjectBackground from "./ProjectBackground";
import ProjectDeck from "./ProjectDeck";
import ProjectHeader from "./ProjectHeader";
import { LIMIT } from "./projectConfig";
import useProjectData from "./useProjectData";

const Project = () => {
  const projectData = useProjectData();
  const [activeCategory, setActiveCategory] = useState("All");

  const visible = useMemo(
    () =>
      projectData
        .filter((project) => matchesCategory(project, activeCategory))
        .slice(0, LIMIT),
    [projectData, activeCategory]
  );

  const total = visible.length;

  const changeCategory = (category) => {
    setActiveCategory(category);
  };

  return (
    <section className="relative overflow-x-clip bg-[#0B1526] text-[#F1F5F9]">
      <div className="relative">
        <div className="relative py-6">
          <ProjectBackground />

          <div className="container relative z-10 mx-auto px-4 pb-16 sm:px-6 lg:px-8">
            <ProjectHeader
              activeCategory={activeCategory}
              onCategoryChange={changeCategory}
            />

            <ProjectDeck
              activeCategory={activeCategory}
              animated={false}
              total={total}
              visible={visible}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
