import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TitliButton } from "./TitliButton";
import { HERO } from "@/constants/testIds";

export function Hero({ onRegisterSchool, onStartFundraiser }) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="hero" data-testid={HERO.section} className="changemakers-hero" aria-labelledby="changemakers-title">
      <picture>
        <source media="(max-width: 639px)" srcSet="/titli-community-hero.jpg" />
        <img
          src="/titli-community-hero-wide.png"
          alt="A Titli Foundation volunteer and community member holding menstrual cups"
          className="changemakers-hero-photo"
          fetchPriority="high"
          decoding="async"
          width="1750"
          height="899"
        />
      </picture>
      <div className="changemakers-hero-shade" aria-hidden="true" />
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="changemakers-hero-content"
      >
        <h1 id="changemakers-title" data-testid={HERO.headline} className="changemakers-hero-title">
          <span>Titli</span>
          <span>Changemakers</span>
        </h1>
        <p className="changemakers-hero-tagline">Where Young Minds Come Together for a Bigger Cause.</p>
        <p className="changemakers-hero-description">
          Titli Foundation stands against period poverty across India.
          Now, your school can be part of this movement. Empower
          students to lead fundraisers and help make menstrual health
          support accessible to girls in underserved communities.
        </p>
        <div className="changemakers-hero-actions">
          <TitliButton size="lg" onClick={onRegisterSchool} data-testid={HERO.ctaPrimary} className="changemakers-hero-primary">
            Register your school
          </TitliButton>
          <TitliButton variant="outlineWhite" size="lg" onClick={onStartFundraiser} data-testid={HERO.ctaSecondary} className="changemakers-hero-secondary">
            Start fundraising
          </TitliButton>
        </div>
      </motion.div>
    </section>
  );
}
