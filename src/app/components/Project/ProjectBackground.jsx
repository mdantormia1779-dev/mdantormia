const ProjectBackground = () => (
  <>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-20 top-1/2 h-[400px] w-[400px] rounded-full bg-[#38BDF8]/[0.07] blur-3xl"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[600px] opacity-[0.3]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(148,163,184,0.18) 1px, transparent 1px)",
        backgroundSize: "26px 26px",
        maskImage: "linear-gradient(to bottom, black, transparent)",
        WebkitMaskImage:
          "linear-gradient(to bottom, black, transparent)",
      }}
    />
  </>
);

export default ProjectBackground;
