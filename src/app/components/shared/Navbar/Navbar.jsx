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

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const pathname = usePathname();
  const headerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const downloadTimeoutRef = useRef(null);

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
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    const handlePointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen || !mobileMenuRef.current) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "transform" }
      );
    }, mobileMenuRef);

    return () => ctx.revert();
  }, [mobileOpen]);

  useEffect(() => {
    return () => {
      if (downloadTimeoutRef.current) {
        clearTimeout(downloadTimeoutRef.current);
      }
    };
  }, []);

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
      if (downloadTimeoutRef.current) clearTimeout(downloadTimeoutRef.current);
      downloadTimeoutRef.current = setTimeout(() => setIsDownloading(false), 1200);
    }
  };

  const isActiveLink = (href) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8"
    >
      <div
        className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl px-3.5 py-2.5 transition-all duration-500 ease-out sm:px-6 sm:py-3 ${
          scrolled || mobileOpen
            ? "border border-white/[0.12] bg-slate-950/80 shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-2xl"
            : "border border-transparent bg-slate-950/35 backdrop-blur-md md:bg-transparent md:backdrop-blur-[2px]"
        }`}
      >
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          {/* BRAND LOGO */}
          <Link
            href="/"
            className={`group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl ${FOCUS_RING}`}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-white/[0.04] transition-all duration-300 group-hover:border-cyan-400/60 group-hover:bg-cyan-400/10 sm:h-10 sm:w-10">
              <span className="text-lg font-bold text-cyan-300 sm:text-xl">A</span>
            </div>

            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-tight text-white sm:text-lg">
                Antor <span className="text-cyan-400">Mia</span>
              </span>
              <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80 sm:text-[10px] sm:tracking-[0.2em]">
                Full Stack Developer
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const active = isActiveLink(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-300 lg:px-4 ${FOCUS_RING} ${
                    active
                      ? "bg-white/[0.06] text-cyan-300"
                      : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {link.name}

                  {active && (
                    <span className="absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-cyan-400" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP ACTIONS (lg+ so md nav never crowds) */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <Link
              href="/contact"
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-cyan-300 ${FOCUS_RING}`}
            >
              <FiSend className="text-cyan-400" />
              Hire Me
            </Link>

            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              className={`flex cursor-pointer items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-300 disabled:opacity-60 ${FOCUS_RING}`}
            >
              <FaDownload className="text-xs" />
              {isDownloading ? "Downloading..." : "Download CV"}
            </button>
          </div>

          {/* MOBILE / TABLET TOGGLE */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white transition hover:bg-white/[0.08] lg:hidden ${FOCUS_RING}`}
            aria-label="Toggle Navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FaTimes size={17} /> : <FaBars size={17} />}
          </button>
        </div>

        {/* MOBILE / TABLET MENU */}
        {mobileOpen && (
          <div
            ref={mobileMenuRef}
            className="mt-3 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-xl border border-white/10 bg-slate-950/95 p-3 shadow-xl backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActiveLink(link.href);

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300 ${FOCUS_RING} ${
                      active
                        ? "bg-cyan-400/10 text-cyan-300"
                        : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  handleDownload();
                  setMobileOpen(false);
                }}
                disabled={isDownloading}
                className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-cyan-400 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60 ${FOCUS_RING}`}
              >
                <FaDownload className="text-xs" />
                {isDownloading ? "Downloading..." : "Download CV"}
              </button>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className={`flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 py-3 text-sm font-medium text-cyan-300 transition hover:bg-white/[0.05] ${FOCUS_RING}`}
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