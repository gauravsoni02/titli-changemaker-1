import React, { useState } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { NAV } from "@/constants/testIds";
import { AuthNav } from "./AuthNav";

const LINKS = [
  { id: "how", label: "How it Works", href: "#how" },
  { id: "schools", label: "For Schools", href: "#schools" },
  { id: "students", label: "For Students", href: "#students" },
  { id: "impact", label: "Impact", href: "#impact" },
];
const NAV_MORPH_DISTANCE = 280;

export function Nav({ onRegisterSchool }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollProgress = useTransform(scrollY, (y) => {
    if (reduceMotion) return y > 32 ? 1 : 0;
    return Math.max(0, Math.min(1, y / NAV_MORPH_DISTANCE));
  });
  const smoothedProgress = useSpring(scrollProgress, {
    stiffness: 320,
    damping: 36,
    skipInitialAnimation: true,
  });
  const progress = reduceMotion ? scrollProgress : smoothedProgress;
  const lightBackground = useTransform(progress, (value) => value >= 0.5);
  useMotionValueEvent(lightBackground, "change", setScrolled);

  return (
    <motion.header
      data-testid={NAV.container}
      data-scrolled={scrolled}
      data-menu-open={mobileOpen}
      className="landing-nav fixed z-50 left-1/2 flex items-center justify-between overflow-visible"
      style={{ "--nav-progress": progress }}
    >
      <a
        href="#top"
        data-testid="nav-brand"
        className="flex items-center gap-3 focus:outline-none shrink-0 transition-opacity hover:opacity-85"
      >
        <img
          src="/titli-logo.png"
          alt="Titli Foundation"
          className="landing-nav-logo"
          draggable={false}
        />
      </a>

      {/* Desktop Menu Links */}
      <div className="landing-nav-links hidden xl:flex items-center gap-1 lg:gap-2">
        {LINKS.map((l) => (
          <a
            key={l.id}
            href={l.href}
            data-testid={NAV.link(l.id)}
            className="px-3 lg:px-4 py-2 text-[14px] font-medium text-[#EC5A99] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap"
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            {l.label}
          </a>
        ))}
        <AuthNav />
        <button
          onClick={onRegisterSchool}
          data-testid={NAV.donate}
          className="landing-nav-register ml-2 lg:ml-3 px-5 lg:px-6 py-2.5 text-[14px] font-semibold text-white bg-[#C63F78] border border-transparent rounded-full shadow-sm hover:bg-[#A93265] active:opacity-80 transition-all duration-200 whitespace-nowrap"
        >
          Register School
        </button>
      </div>

      {/* Mobile account control and navigation menu */}
      <div className="flex xl:hidden items-center gap-2">
        <AuthNav mobile />

        {/* 3-Dot Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="landing-mobile-menu"
          className="p-2 rounded-full text-[#EC5A99] hover:bg-[#FFEDF4] active:bg-[#FFD6E6] focus:outline-none transition-colors"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <circle cx="12" cy="5" r="2.2" />
            <circle cx="12" cy="12" r="2.2" />
            <circle cx="12" cy="19" r="2.2" />
          </svg>
        </button>
      </div>

      {/* Mobile Animated Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="landing-mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-3 top-[calc(100%+8px)] w-[240px] bg-white border border-[#FFC5DE] shadow-xl rounded-2xl p-3 flex flex-col gap-1.5 z-50 text-left xl:hidden"
          >
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                data-testid={NAV.link(l.id)}
                className="px-3 py-2 text-[14px] font-semibold text-[#2D2D2D] hover:text-[#EC5A99] hover:bg-[#FFF2F7] rounded-xl transition-colors"
              >
                {l.label}
              </a>
            ))}
            <div className="h-px bg-black/5 my-1" />
            <button
              onClick={() => {
                setMobileOpen(false);
                onRegisterSchool();
              }}
              className="w-full mt-1 px-4 py-2 text-[13px] font-semibold text-white bg-[#EC5A99] rounded-xl shadow-sm hover:bg-[#D84C8A]"
            >
              Register School
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
