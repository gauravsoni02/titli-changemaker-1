import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { STEPS } from "@/constants/testIds";
import { ScribbleWord } from "./ScriptAccent";

const STEPS_DATA = [
  {
    n: "01",
    title: "Bring your school on board.",
    body: "Your school joins Titli Changemakers, allowing students to be part of a meaningful social-impact programme.",
  },
  {
    n: "02",
    title: "Learn, engage and get inspired.",
    body: "Through orientation and interactive sessions, students explore menstrual health, gender equity, leadership and responsible fundraising.",
  },
  {
    n: "03",
    title: "Turn learning into action.",
    body: "Students launch fundraising campaigns, bringing their communities together with guidance and mentorship from Titli.",
  },
  {
    n: "04",
    title: "Celebrate the impact.",
    body: "The journey concludes with a closing ceremony, celebrating students' efforts and the difference their contributions make.",
  },
];
const READING_POSITION = 0.7;

function TimelineConnector() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${READING_POSITION}`, `end ${READING_POSITION}`],
  });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0 0 100% 0)", "inset(0 0 0% 0)"]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-[calc(var(--badge-size)/2)] left-[calc(var(--badge-size)/2)] top-[calc(var(--badge-size)/2)] w-1.5 -translate-x-1/2"
    >
      <motion.div className="h-full bg-[#EC5A99] motion-reduce:![clip-path:none]" style={{ clipPath }} />
    </div>
  );
}

function TimelineStep({ step, index }) {
  const badgeRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: badgeRef,
    offset: ["center 0.95", `center ${READING_POSITION}`],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.55, 1], [0.25, 0.8, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <li
      data-testid={STEPS.step(index)}
      className="relative grid grid-cols-[var(--badge-size)_minmax(0,1fr)] items-start gap-5 pb-16 last:pb-0 md:gap-14 md:pb-24"
    >
      {index < STEPS_DATA.length - 1 && <TimelineConnector />}
      <div ref={badgeRef} aria-hidden="true" className="relative z-10 h-[var(--badge-size)]">
        <div className="flex h-full items-center justify-center rounded-full border border-[#FFC5DE] bg-white font-sans text-[32px] font-extrabold text-[#EC5A99] shadow-soft md:text-[44px]">
          {step.n}
        </div>
        <div className="absolute -inset-2 rounded-full border border-[#FFC5DE] opacity-70" />
      </div>
      <motion.div className="motion-reduce:!transform-none motion-reduce:!opacity-100" style={{ opacity, y }}>
        <h3 className="balance font-sans text-[28px] font-extrabold leading-[1.1] tracking-tight text-[#111] md:text-[40px]">
          {step.title}
        </h3>
        <p className="mt-4 max-w-[560px] font-body text-[16px] leading-[1.7] text-[#4A4A4A]">
          {step.body}
        </p>
      </motion.div>
    </li>
  );
}

export function HowItWorks() {
  return (
    <section id="how" data-testid={STEPS.section} className="relative bg-[#FFFBF7] py-32 md:py-40">
      <div className="titli-container">
        <div className="max-w-[760px]">
          <h2 className="mt-0 font-sans font-extrabold text-[42px] md:text-[64px] leading-[1.02] tracking-tight balance text-[#111]">
            From learning to leading <ScribbleWord rotate={-4} size={1}>change</ScribbleWord>
          </h2>
          <p className="mt-6 text-[16px] md:text-[18px] text-[#4A4A4A] leading-[1.65] max-w-[560px] font-body">
            It begins with a school. It grows with its students. Together, they learn, lead and create change through Titli Changemakers.
          </p>
        </div>

        <ol role="list" className="mx-auto mt-24 max-w-[920px] [--badge-size:76px] md:[--badge-size:104px]">
          {STEPS_DATA.map((step, index) => (
            <TimelineStep key={step.n} step={step} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}
