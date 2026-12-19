"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaDownload, FaBars, FaTimes } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import gsap from "gsap";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/project" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const pathname = usePathname();
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen || !mobileMenuRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
        }
      );
    }, mobileMenuRef);

    return () => ctx.revert();
  }, [mobileOpen]);

  const handleDownload = () => {
    if (isDownloading) return;

    setIsDownloading(true);

    try {
      const link = document.createElement("a");
      link.href = "/api/cv/download";
      link.setAttribute("download", "Md_Antor_Mia_CV.pdf");

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setTimeout(() => setIsDownloading(false), 1200);
    }
  };

  const isActiveLink = (href) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pt-4 pointer-events-none">
      <div
        className={`
          pointer-events-auto mx-auto max-w-6xl
          rounded-2xl transition-all duration-500 ease-out
          ${
            scrolled
              ? "bg-slate-950/60 backdrop-blur-2xl border border-white/[0.10] shadow-[0_8px_32px_rgba(0,0,0,0.18)]"
              : "bg-transparent border border-transparent backdrop-blur-[2px]"
          }
          px-4 sm:px-6 py-3
        `}
      >
        <div className="flex items-center justify-between gap-4">
          {/* BRAND LOGO */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 shrink-0 whitespace-nowrap"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-cyan-400/30 bg-white/[0.04] flex items-center justify-center transition-all duration-300 group-hover:border-cyan-400/60 group-hover:bg-cyan-400/10">
              <span className="text-cyan-300 font-bold text-xl">A</span>
            </div>

            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-base sm:text-lg tracking-tight">
                Antor <span className="text-cyan-400">Mia</span>
              </span>
              <span className="mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
                Full Stack Developer
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const active = isActiveLink(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`
                    relative px-4 py-2 rounded-lg
                    text-sm font-medium transition-all duration-300
                    ${
                      active
                        ? "text-cyan-300 bg-white/[0.06]"
                        : "text-slate-300 hover:text-white hover:bg-white/[0.05]"
                    }
                  `}
                >
                  {link.name}

                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] rounded-full bg-cyan-400" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors duration-300"
            >
              <FiSend className="text-cyan-400" />
              Hire Me
            </Link>

            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              className="
                flex items-center gap-2 px-4 py-2
                rounded-lg text-sm font-semibold
                bg-cyan-400 text-slate-950
                hover:bg-cyan-300
                transition-all duration-300
                hover:-translate-y-0.5
                disabled:opacity-60
              "
            >
              <FaDownload className="text-xs" />
              {isDownloading ? "Downloading..." : "Download CV"}
            </button>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-lg border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08] transition"
            aria-label="Toggle Navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FaTimes size={17} /> : <FaBars size={17} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {mobileOpen && (
          <div
            ref={mobileMenuRef}
            className="
              md:hidden mt-4 p-3
              rounded-xl bg-slate-950/90
              backdrop-blur-2xl
              border border-white/10
              shadow-xl
            "
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActiveLink(link.href);

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`
                      px-4 py-3 rounded-lg text-sm font-medium
                      transition-all duration-300
                      ${
                        active
                          ? "text-cyan-300 bg-cyan-400/10"
                          : "text-slate-300 hover:text-white hover:bg-white/[0.05]"
                      }
                    `}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  handleDownload();
                  setMobileOpen(false);
                }}
                className="
                  w-full py-3 rounded-lg
                  bg-cyan-400 text-slate-950
                  text-sm font-semibold
                  flex items-center justify-center gap-2
                  hover:bg-cyan-300 transition
                "
              >
                <FaDownload className="text-xs" />
                Download CV
              </button>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="
                  w-full py-3 rounded-lg
                  border border-white/10
                  text-cyan-300 text-sm font-medium
                  flex items-center justify-center gap-2
                  hover:bg-white/[0.05] transition
                "
              >
                <FiSend />
                Hire Me
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;