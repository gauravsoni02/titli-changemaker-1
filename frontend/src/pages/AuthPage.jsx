import React, { useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import LoginPage from "./LoginPage";
import SignupPage from "./SignupPage";

const MODES = [
  { id: "login", label: "Sign in", path: "/login" },
  { id: "signup", label: "Sign up", path: "/signup" },
];

export default function AuthPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const signup = pathname === "/signup";
  const reduceMotion = useReducedMotion();
  const touchStart = useRef(null);
  const tabs = useRef([]);
  const duration = reduceMotion ? 0 : 0.3;

  const onTabKeyDown = (event, index) => {
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") next = 1 - index;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = 1;
    if (next === undefined) return;
    event.preventDefault();
    navigate(MODES[next].path);
    tabs.current[next]?.focus();
  };

  return (
    <main className="min-h-screen bg-[#FEF1F8] flex flex-col items-center justify-center px-4 py-12">
      <Link to="/" aria-label="Titli Foundation home" className="mb-7">
        <img src="/titli-logo.png" alt="Titli Foundation" className="w-[196px] h-auto" />
      </Link>
      <section className="w-full max-w-[480px] rounded-[32px] border border-[#FFC5DE]/40 bg-[#FFFBF7] p-6 sm:p-10 shadow-lift">
        <div role="tablist" aria-label="Account access" className="relative mb-7 grid grid-cols-2 border-b border-[#FFC5DE]">
          {MODES.map((mode, index) => (
            <Link key={mode.id} ref={(node) => { tabs.current[index] = node; }}
              to={mode.path} role="tab" id={`tab-${mode.id}`} aria-controls={`panel-${mode.id}`}
              aria-selected={signup === (index === 1)} tabIndex={signup === (index === 1) ? 0 : -1}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className={`relative z-10 py-3 text-center text-[14px] font-bold transition-colors ${signup === (index === 1) ? "text-[#C63F78]" : "text-black/45 hover:text-[#C63F78]"}`}>
              {mode.label}
            </Link>
          ))}
          <motion.span aria-hidden="true" className="absolute bottom-[-1px] left-0 h-[3px] w-1/2 rounded-full bg-[#EC5A99]"
            initial={false} animate={{ x: signup ? "100%" : "0%" }} transition={{ duration }} />
        </div>
        <div className="relative overflow-hidden"
          onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={(event) => {
            if (!touchStart.current) return;
            const dx = event.changedTouches[0].clientX - touchStart.current.x;
            const dy = event.changedTouches[0].clientY - touchStart.current.y;
            touchStart.current = null;
            if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) navigate(dx < 0 ? "/signup" : "/login");
          }}>
          {MODES.map((mode, index) => {
            const active = signup === (index === 1);
            return (
              <motion.div key={mode.id} role="tabpanel" id={`panel-${mode.id}`} aria-labelledby={`tab-${mode.id}`}
                aria-hidden={!active} inert={!active} initial={false}
                className={active ? "relative" : "absolute inset-x-0 top-0"}
                animate={{ x: active ? "0%" : index === 0 ? "-105%" : "105%", opacity: active ? 1 : 0 }}
                transition={{ duration, ease: [0.22, 1, 0.36, 1] }}>
                {index === 0 ? <LoginPage /> : <SignupPage />}
              </motion.div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
