"use client";

import { useEffect, useState } from "react";

const useProjectEnvironment = () => {
  const [env, setEnv] = useState({ reduced: false, mobile: false });

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const mobileScreen = window.matchMedia("(max-width: 767px)");

    const readEnvironment = () =>
      setEnv({
        reduced: reducedMotion.matches,
        mobile: mobileScreen.matches,
      });

    readEnvironment();
    reducedMotion.addEventListener("change", readEnvironment);
    mobileScreen.addEventListener("change", readEnvironment);

    return () => {
      reducedMotion.removeEventListener("change", readEnvironment);
      mobileScreen.removeEventListener("change", readEnvironment);
    };
  }, []);

  return env;
};

export default useProjectEnvironment;
