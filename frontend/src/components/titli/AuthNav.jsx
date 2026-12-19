import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

const OPTIONS = [
  { id: "signup", label: "Sign up", path: "/signup" },
  { id: "signin", label: "Sign in", path: "/login" },
];

export function AuthNav({ mobile = false }) {
  const { pathname } = useLocation();
  const [preview, setPreview] = useState(null);
  const reduceMotion = useReducedMotion();
  const selected = preview ?? (pathname === "/signup" ? 0 : 1);

  return (
    <div className="auth-nav relative grid w-[140px] sm:w-[184px] shrink-0 grid-cols-2 rounded-full border border-[#EC5A99]/20 bg-[#FEF1F8] p-1 text-[11px] sm:text-[13px] font-semibold"
      onMouseLeave={() => setPreview(null)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPreview(null); }}>
      <motion.span aria-hidden="true" initial={false} data-side={selected === 0 ? "left" : "right"}
        animate={{ x: selected === 0 ? "0%" : "100%" }}
        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 30 }}
        className="auth-nav-highlight pointer-events-none absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-full bg-white shadow-sm">
        <span className="absolute inset-y-0 left-1 sm:left-1.5 flex items-center">
          <img src="/titli-butterfly.png" alt="" draggable={false}
            className="h-4 w-4 sm:h-5 sm:w-5 object-contain" />
        </span>
      </motion.span>
      {OPTIONS.map((option, index) => (
        <Link key={option.id} to={option.path}
          data-testid={`nav-${option.id}${mobile ? "-mobile" : ""}`}
          onMouseEnter={() => setPreview(index)} onFocus={() => setPreview(index)}
          className={`relative z-10 rounded-full py-2 text-center whitespace-nowrap transition-[color,padding] duration-300 ${selected === index ? "pl-3.5 sm:pl-5 text-[#A93265]" : "text-[#C63F78]"}`}>
          {option.label}
        </Link>
      ))}
    </div>
  );
}
