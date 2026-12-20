import React, { useState } from "react";
import Marquee from "react-fast-marquee";
import { useReducedMotion } from "framer-motion";
import { SCHOOLS } from "@/constants/testIds";

// Real Titli Foundation partner logos (from titlifoundation.in/images/brands/)
const BASE = "https://www.titlifoundation.in/images/brands/";
const PARTNERS = [
  { name: "Delhi Police", file: "Delhi%20police.png" },
  { name: "Pee Safe", file: "pee-safe.png" },
  { name: "Sirona", file: "Sirona.png" },
  { name: "SOS Children's Village", file: "SOS%20Children_s%20Village.png" },
  { name: "IIT Kanpur", file: "IIT%20Kanpur%20Logo_.png" },
  { name: "mid-day", file: "mid-day%20logo.png" },
  { name: "Rajdhani College", file: "Rajdhani%20college.png" },
  { name: "Dream a Dozen", file: "Dream%20a%20dozen_.png" },
  { name: "Sudha Rani Foundation", file: "Sudha%20Rani%20foundation_.jpg" },
  { name: "GAIMS", file: "gaims-logo.jpeg" },
  { name: "SK Children Foundation", file: "SK%20Children%20foundation_.jpg" },
  { name: "Brand Honchos", file: "brandhonchos.png" },
  { name: "ICSR", file: "icsr.png" },
  { name: "ISIA", file: "isia.png" },
  { name: "Trustsignal", file: "trustsignal.png" },
];

function PartnerLogo({ name, file, sliding = false }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className={`flex h-24 items-center justify-center rounded-[24px] border border-black/[0.04] bg-white px-4 sm:px-6 ${sliding ? "mx-4 w-[220px]" : ""}`}>
      {imageFailed ? (
        <span className="text-center text-[13px] font-bold tracking-tight text-[#C63F78]">{name}</span>
      ) : (
        <img
          src={BASE + file}
          alt={name}
          loading="lazy"
          className="max-h-14 max-w-full object-contain"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  );
}

export function Partners() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="partners" data-testid={SCHOOLS.section} className="relative py-24 md:py-32 bg-[#FFFBF7] overflow-hidden">
      <div className="titli-container mb-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <h2 className="mt-0 font-sans font-extrabold text-[42px] md:text-[60px] leading-[1.02] tracking-tight balance max-w-[720px] text-[#111]">
              Alongside the names <br/>your school already knows.
            </h2>
          </div>
          <p className="hidden md:block max-w-[280px] text-[13px] text-black/50 leading-[1.6] font-body">
            Real partnerships — from Delhi Police to IIT Kanpur, Sirona to
            SOS Children&apos;s Village — driving the cause since 2020.
          </p>
        </div>
      </div>

      {reduceMotion ? (
        <div className="titli-container">
          <ul role="list" className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {PARTNERS.map((partner) => (
              <li key={partner.name}><PartnerLogo {...partner} /></li>
            ))}
          </ul>
        </div>
      ) : (
        <>
          <ul role="list" className="sr-only">
            {PARTNERS.map(({ name }) => <li key={name}>{name}</li>)}
          </ul>
          <div aria-hidden="true" className="space-y-6">
            <Marquee autoFill speed={30}>
              {PARTNERS.slice(0, 8).map((partner) => <PartnerLogo key={partner.name} {...partner} sliding />)}
            </Marquee>
            <Marquee autoFill speed={30} direction="right">
              {PARTNERS.slice(8).map((partner) => <PartnerLogo key={partner.name} {...partner} sliding />)}
            </Marquee>
          </div>
        </>
      )}
    </section>
  );
}
