import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { STEPS } from "@/constants/testIds";
import { EyebrowLabel } from "./TitliButton";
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

export function HowItWorks() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="how" ref={ref} data-testid={STEPS.section} className="relative py-32 md:py-40 bg-[#FFFBF7]">
      <div className="titli-container">
        <div className="max-w-[760px]">
          <h2 className="mt-0 font-sans font-extrabold text-[42px] md:text-[64px] leading-[1.02] tracking-tight balance text-[#111]">
            From learning to
            <br />
            <ScribbleWord rotate={-4} size={1}>leading change</ScribbleWord>
          </h2>
          <p className="mt-6 text-[16px] md:text-[18px] text-[#4A4A4A] leading-[1.65] max-w-[560px] font-body">
            It begins with a school. It grows with its students. Together, they
            learn, lead and create change through Titli Changemakers.
          </p>
        </div>

        <div className="relative mt-24 max-w-[920px] mx-auto">
          <svg
            className="absolute left-[38px] md:left-[52px] top-0 h-full w-[3px] overflow-visible pointer-events-none"
            viewBox="0 0 3 800"
            preserveAspectRatio="none"
          >
            <motion.line
              x1="1.5" y1="0" x2="1.5" y2="800"
              stroke="#EC5A99" strokeWidth="3" strokeLinecap="round"
              strokeDasharray="2 10"
              style={{ pathLength }}
            />
          </svg>

          <div className="flex flex-col gap-16 md:gap-24">
            {STEPS_DATA.map((s, i) => (
              <motion.div
                key={i}
                data-testid={STEPS.step(i)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-24 md:pl-40"
              >
                <div className="absolute left-0 top-1 flex items-start justify-center">
                  <div className="relative">
                    <div className="w-[76px] h-[76px] md:w-[104px] md:h-[104px] rounded-full bg-white border border-[#FFC5DE] shadow-soft flex items-center justify-center">
                      <span className="font-sans font-extrabold text-[32px] md:text-[44px] text-[#EC5A99]">{s.n}</span>
                    </div>
                    <div className="absolute -inset-2 rounded-full border border-[#FFC5DE] opacity-70" />
                  </div>
                </div>
                <h3 className="font-sans font-extrabold text-[28px] md:text-[40px] leading-[1.1] tracking-tight balance text-[#111]">
                  {s.title}
                </h3>
                <p className="mt-4 text-[16px] leading-[1.7] text-[#4A4A4A] max-w-[560px] font-body">
                  {s.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
