export const CATEGORIES = ["All", "Full Stack", "Frontend", "Next.js"];
export const LIMIT = 3;

export const SCRUB = 1;
export const SNAP = false;
export const DESKTOP_STEP_VH = 0.9;
export const MOBILE_STEP_VH = 0.75;
export const RESPECT_REDUCED_MOTION = true;

export const clamp = (value, min, max) =>
  Math.min(max, Math.max(min, value));

export const pad = (value) => String(value).padStart(2, "0");
