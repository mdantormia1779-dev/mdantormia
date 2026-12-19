"use client";

import { useMemo, useRef, useState } from "react";
import { matchesCategory } from "../Card.jsx/Card";
import ProjectBackground from "./ProjectBackground";
import ProjectDeck from "./ProjectDeck";
import ProjectHeader from "./ProjectHeader";
import ProjectProgress from "./ProjectProgress";
import {
  LIMIT,
  MOBILE_STEP_VH,
  DESKTOP_STEP_VH,
  RESPECT_REDUCED_MOTION,
} from "./projectConfig";
import useProjectData from "./useProjectData";
import useProjectDeckAnimation from "./useProjectDeckAnimation";
import useProjectEnvironment from "./useProjectEnvironment";

const Project = () => {
  const projectData = useProjectData();
  const env = useProjectEnvironment();
  const [activeCategory, setActiveCategory] = useState("All");
  const [active, setActive] = useState(0);

  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const listRef = useRef(null);
  const barRef = useRef(null);
  const triggerRef = useRef(null);

  const visible = useMemo(
    () =>
      projectData
        .filter((project) => matchesCategory(project, activeCategory))
        .slice(0, LIMIT),
    [projectData, activeCategory]
  );

  const total = visible.length;
  const animated =
    total > 1 &&
    !(RESPECT_REDUCED_MOTION && env.reduced);
  const stepVh = env.mobile ? MOBILE_STEP_VH : DESKTOP_STEP_VH;
  const depthK = env.mobile ? 0.6 : 1;

  const goTo = useProjectDeckAnimation({
    containerRef,
    trackRef,
    listRef,
    barRef,
    triggerRef,
    animated,
    total,
    activeCategory,
    stepVh,
    depthK,
    projectData,
    setActive,
  });

  const changeCategory = (category) => {
    setActiveCategory(category);
    setActive(0);
  };

  return (
    <section
      ref={containerRef}
      className="relative overflow-x-clip bg-[#0B1526] text-[#F1F5F9]"
    >
      <div
        ref={trackRef}
        className="relative"
        style={
          animated
            ? {
                height: `calc(100svh + ${Math.round(
                  (total - 1) * stepVh * 100
                )}svh)`,
              }
            : undefined
        }
      >
        <div
          className={`relative py-6 ${
            animated ? "sticky top-0 h-[100svh] overflow-hidden" : ""
          }`}
        >
          <ProjectBackground />

          <div
            className={`container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 ${
              animated ? "flex h-full flex-col pb-2" : "pb-16"
            }`}
          >
            <ProjectHeader
              activeCategory={activeCategory}
              onCategoryChange={changeCategory}
            />

            {animated && (
              <ProjectProgress
                barRef={barRef}
                active={active}
                total={total}
                visible={visible}
                onNavigate={goTo}
              />
            )}

            <ProjectDeck
              listRef={listRef}
              activeCategory={activeCategory}
              animated={animated}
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
