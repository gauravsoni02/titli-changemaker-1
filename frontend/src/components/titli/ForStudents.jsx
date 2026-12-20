import React from "react";
import { motion } from "framer-motion";
import { Award, ChartNoAxesCombined, FileText, Handshake, MessagesSquare, QrCode } from "lucide-react";
import { TitliButton } from "./TitliButton";
import { ScribbleWord } from "./ScriptAccent";

const IMG = "https://www.titlifoundation.in/images/caro%201.png";

const PERKS = [
  { icon: FileText, label: "Your own fundraising page", detail: "to share your campaign and spread the word." },
  { icon: QrCode, label: "Easy sharing tools", detail: "with campaign links and QR codes." },
  { icon: Handshake, label: "Guidance and mentorship", detail: "to help you throughout your fundraising journey." },
  { icon: MessagesSquare, label: "Skills that go beyond fundraising", detail: "— leadership, communication and storytelling." },
  { icon: Award, label: "Recognition for your efforts", detail: "with certificates and opportunities to grow with Titli." },
  { icon: ChartNoAxesCombined, label: "See the impact you create", detail: "through updates on the initiatives your efforts support." },
];

export function ForStudents({ onStart }) {
  return (
    <section id="students" className="relative py-32 md:py-40 bg-[#FFFBF7] overflow-hidden">
      <div className="titli-container">
        <div className="grid grid-cols-12 gap-8 md:gap-16 items-center">
          <div className="col-span-12 lg:col-span-6 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-lift"
            >
              <img loading="lazy" decoding="async" src={IMG} alt="Students collaborating" className="absolute inset-0 w-full h-full object-cover"/>
              <div className="absolute inset-0" style={{
                background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)"
              }}/>
            </motion.div>
          </div>

          <div className="col-span-12 lg:col-span-6 order-1 lg:order-2">
            <h2 className="mt-0 font-sans font-extrabold text-[42px] md:text-[60px] leading-[1.02] tracking-tight balance text-[#111]">
              Your fundraiser is<br/>
              <ScribbleWord rotate={-3}>your voice</ScribbleWord>.
            </h2>
            <p className="mt-6 text-[16px] md:text-[18px] text-[#4A4A4A] leading-[1.65] max-w-[520px] font-body">
              You don&apos;t have to be an expert to create change. All you need is a cause you believe in and the willingness to take the first step. With Titli Changemakers, turn your ideas into action, bring people together and stand up for menstrual health and dignity.
            </p>

            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PERKS.map(({ icon: Icon, label, detail }, i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="flex items-start gap-3"
                >
                  <span aria-hidden="true" className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#FEF1F8] text-[#C63F78]">
                    <Icon size={17} />
                  </span>
                  <span className="text-[14px] text-[#111] leading-[1.5] font-medium pt-1">
                    <strong>{label}</strong> {detail}
                  </span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-10">
              <TitliButton size="lg" onClick={onStart} glow>
                Start your fundraiser →
              </TitliButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
