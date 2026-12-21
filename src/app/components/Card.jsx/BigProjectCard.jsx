import { FaExternalLinkAlt, FaGithub, FaLayerGroup } from "react-icons/fa";
import { focusRing, getProject, getTechIcon } from "./cardUtils";

const BigProjectCard = ({ project, index, total, deck = true }) => {
  const { title, description, image, tech, live, github, category } =
    getProject(project);
  const number = String(index + 1).padStart(2, "0");
  const reversed = index % 2 === 1;

  return (
    <div
      data-card
      aria-label={`Project ${index + 1} of ${total}: ${title}`}
      className={`pointer-events-none mb-8 will-change-transform ${
        deck ? "absolute inset-0 mb-0 flex items-center" : ""
      }`}
      style={{ zIndex: index + 1 }}
    >
      <article
        className={`proj-card pointer-events-auto min-h-0 w-full rounded-3xl bg-gradient-to-br from-[#38BDF8]/50 via-slate-400/15 to-[#2563EB]/40 p-[1px] shadow-2xl shadow-black/40 ${
          deck ? "h-full max-h-[680px]" : ""
        }`}
      >
        <div
          className={`relative grid min-h-0 overflow-hidden rounded-[calc(1.5rem-1px)] bg-gradient-to-br from-[#12263F] to-[#0D1A2E] ${
            reversed ? "lg:grid-cols-[1fr_1.3fr]" : "lg:grid-cols-[1.3fr_1fr]"
          } ${deck ? "h-full max-lg:grid-rows-[auto_minmax(0,1fr)]" : ""}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#38BDF8]/10 blur-3xl"
          />

          <div
            className={`relative flex min-h-0 items-center p-4 sm:p-6 lg:p-10 ${
              reversed ? "lg:order-2" : ""
            }`}
          >
            <div className="w-full overflow-hidden rounded-2xl border border-slate-400/20 bg-[#0B1526] shadow-2xl shadow-black/50 transition-transform duration-500 hover:scale-[1.015]">
              <div className="flex items-center gap-1.5 border-b border-slate-400/15 bg-[#11223A] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <div
                className={`h-[clamp(7rem,22svh,10rem)] w-full bg-[#0B1526] sm:h-auto sm:aspect-[16/10] ${
                  deck ? "lg:max-h-[46svh]" : ""
                }`}
              >
                {image ? (
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#38BDF8]/10 to-[#2563EB]/10 text-[#38BDF8]/60">
                    <FaLayerGroup size={56} aria-hidden="true" />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-col justify-start gap-3 overflow-y-auto overscroll-contain p-5 pt-1 sm:gap-4 sm:p-7 sm:pt-1 lg:justify-center lg:gap-5 lg:overflow-visible lg:p-10 lg:pl-4 lg:pt-10">
            <div className="flex items-center gap-3 text-sm">
              <span className="font-extrabold text-[#38BDF8]">{number}</span>
              <span aria-hidden="true" className="h-px w-10 bg-slate-400/30" />
              <span className="text-[#94A3B8]">
                of {String(total).padStart(2, "0")}
              </span>
              {category && (
                <span className="ml-auto max-w-[55%] truncate rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-xs font-medium text-[#7DD3FC]">
                  {category}
                </span>
              )}
            </div>

            <h3 className="text-xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
              {title}
            </h3>

            {description && (
              <p className="line-clamp-3 text-sm leading-relaxed text-[#94A3B8] sm:line-clamp-4 sm:text-base lg:line-clamp-5">
                {description}
              </p>
            )}

            {tech.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                {tech.slice(0, 8).map((t, idx) => {
                  const Icon = getTechIcon(t);
                  return (
                    <li
                      key={t}
                      title={t}
                      className={`inline-flex items-center gap-1.5 rounded-lg border border-slate-400/15 bg-[#0B1526]/60 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/40 hover:text-white ${
                        idx >= 4 ? "max-sm:hidden" : ""
                      }`}
                    >
                      <Icon
                        className="shrink-0 text-[13px] text-[#38BDF8]"
                        aria-hidden="true"
                      />
                      <span className="max-w-[8rem] truncate">{t}</span>
                    </li>
                  );
                })}
              </ul>
            )}

            {(live || github) && (
              <div className="mt-1 flex flex-wrap gap-2 sm:gap-3">
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#0B1526] shadow-lg shadow-[#38BDF8]/20 transition-colors hover:bg-[#7DD3FC] sm:px-5 sm:py-2.5 ${focusRing}`}
                  >
                    Live demo
                    <FaExternalLinkAlt size={11} aria-hidden="true" />
                  </a>
                )}
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-[#11223A]/85 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#182F4D] sm:px-5 sm:py-2.5 ${focusRing}`}
                  >
                    <FaGithub className="text-[#38BDF8]" aria-hidden="true" />
                    GitHub
                  </a>
                )}
              </div>
            )}
          </div>

          <div
            data-shade
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#0B1526] opacity-0"
          />
        </div>
      </article>
    </div>
  );
};

export default BigProjectCard;
