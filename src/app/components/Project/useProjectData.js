"use client";

import { useEffect, useState } from "react";
import {
  fallbackProjects,
  sortProjectsByRecent,
} from "../Card.jsx/Card";

const useProjectData = () => {
  const [projectData, setProjectData] = useState(() =>
    sortProjectsByRecent(fallbackProjects)
  );

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    const fetchProjects = async () => {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";

      try {
        const response = await fetch(`${apiUrl}/projects`, {
          signal: controller.signal,
        });
        const result = await response.json();

        if (
          result?.success &&
          Array.isArray(result.data) &&
          result.data.length > 0
        ) {
          setProjectData(sortProjectsByRecent(result.data));
        } else if (Array.isArray(result) && result.length > 0) {
          setProjectData(sortProjectsByRecent(result));
        }
      } catch {
        // Keep the fallback projects when the API is unavailable.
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

  return projectData;
};

export default useProjectData;
