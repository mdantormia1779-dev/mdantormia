"use client";

import { useCallback, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  clamp,
  SCRUB,
  SNAP,
} from "./projectConfig";

gsap.registerPlugin(ScrollTrigger);

const useProjectDeckAnimation = ({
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
}) => {
  useEffect(() => {
    const root = containerRef.current;
    if (!root || !animated) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ".project-header-reveal",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, root);

    return () => context.revert();
  }, [animated, containerRef]);

  useEffect(() => {
    const root = containerRef.current;
    const track = trackRef.current;
    const list = listRef.current;
    if (!root || !track || !list || !animated) return;

    let lastActive = -1;

    const context = gsap.context(() => {
      const cards = Array.from(list.querySelectorAll("[data-card]"));
      if (cards.length < 2) return;

      const shades = cards.map((card) =>
        card.querySelector("[data-shade]")
      );
      const k = depthK;

      const pose = (index, depth) => ({
        scale: 1 - 0.06 * depth * k,
        y: -28 * depth * k,
        rotationX: 5 * depth * k,
        rotation: (index % 2 === 0 ? -1 : 1) * 0.9 * depth * k,
        opacity: clamp(3 - depth, 0, 1),
      });
      const shadeAt = (depth) => Math.min(0.75, 0.38 * depth);

      gsap.set(cards, {
        transformPerspective: 1400,
        transformOrigin: "50% 100%",
        force3D: true,
      });

      cards.forEach((card, index) => {
        if (index === 0) {
          gsap.set(card, { ...pose(0, 0), yPercent: 0 });
        } else {
          gsap.set(card, {
            yPercent: 105,
            scale: 1.03,
            opacity: 1,
          });
        }
        if (shades[index]) gsap.set(shades[index], { opacity: 0 });
      });

      const applyActive = (index) => {
        cards.forEach((card, cardIndex) => {
          if (cardIndex === index) card.removeAttribute("inert");
          else card.setAttribute("inert", "");
        });
        setActive(index);
      };

      const sync = (scrollTrigger) => {
        if (!scrollTrigger) return;

        const progress = clamp(scrollTrigger.progress, 0, 1);
        if (barRef.current) {
          gsap.set(barRef.current, { scaleX: progress });
        }

        const next = Math.round(progress * (cards.length - 1));
        if (next !== lastActive) {
          lastActive = next;
          applyActive(next);
        }
      };

      const timeline = gsap.timeline({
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

      triggerRef.current = timeline.scrollTrigger || null;

      const transitions = cards.length - 1;
      for (let transition = 1; transition <= transitions; transition++) {
        const at = transition - 1;

        timeline.fromTo(
          cards[transition],
          { yPercent: 105, scale: 1.03 },
          {
            yPercent: 0,
            scale: 1,
            duration: 1,
            ease: "power2.out",
            immediateRender: false,
          },
          at
        );

        for (let cardIndex = 0; cardIndex < transition; cardIndex++) {
          const fromDepth = transition - 1 - cardIndex;
          const toDepth = transition - cardIndex;

          timeline.to(
            cards[cardIndex],
            {
              ...pose(cardIndex, toDepth),
              duration: 1,
              ease: "power1.inOut",
              immediateRender: false,
            },
            at
          );

          if (shades[cardIndex]) {
            timeline.to(
              shades[cardIndex],
              {
                opacity: shadeAt(toDepth),
                duration: 1,
                ease: "power1.inOut",
                immediateRender: false,
              },
              at
            );
          }

          if (fromDepth === 0 && at === 0) {
            gsap.set(cards[cardIndex], pose(cardIndex, 0));
          }
        }
      }

      if (timeline.scrollTrigger) sync(timeline.scrollTrigger);
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    const rafId = requestAnimationFrame(refresh);
    window.addEventListener("load", refresh);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", refresh);
      context.revert();
      list
        .querySelectorAll("[data-card]")
        .forEach((card) => card.removeAttribute("inert"));
      triggerRef.current = null;
      setActive(0);
    };
  }, [
    activeCategory,
    animated,
    barRef,
    containerRef,
    depthK,
    listRef,
    projectData,
    setActive,
    stepVh,
    total,
    trackRef,
    triggerRef,
  ]);

  return useCallback(
    (index) => {
      const scrollTrigger = triggerRef.current;
      if (!scrollTrigger || total < 2) return;

      const y =
        scrollTrigger.start +
        (index / (total - 1)) * (scrollTrigger.end - scrollTrigger.start);

      window.scrollTo({ top: y, behavior: "smooth" });
    },
    [total, triggerRef]
  );
};

export default useProjectDeckAnimation;
