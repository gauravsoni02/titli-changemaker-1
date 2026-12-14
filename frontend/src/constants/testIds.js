export * from "./testIds/auth";

export const HOME = {
  emergentLink: "emergent-link",
  donateBtn: "donate-btn",
  navBrand: "nav-brand",
};

export const NAV = {
  container: "global-nav",
  link: (id) => `nav-link-${id}`,
  donate: "nav-donate-btn",
};

export const HERO = {
  section: "hero-section",
  headline: "hero-headline",
  ctaPrimary: "hero-cta-donate",
  ctaSecondary: "hero-cta-secondary",
  impactCard: "hero-impact-card",
};

export const METRICS = {
  section: "trust-metrics",
  card: (i) => `metric-card-${i}`,
};

export const STEPS = {
  section: "how-it-works-stepper",
  step: (i) => `step-${i}`,
};

export const BENTO = {
  section: "bento-grid",
  card: (i) => `bento-card-${i}`,
};

export const PRIVACY = {
  section: "privacy-section",
};

export const STORIES = {
  section: "stories-slider",
  prev: "stories-prev",
  next: "stories-next",
  slide: (i) => `story-slide-${i}`,
};

export const SCHOOLS = {
  section: "schools-marquee",
};

export const CTA = {
  section: "final-cta",
  primary: "final-cta-donate",
  secondary: "final-cta-link-out",
};

export const FOOTER = {
  container: "footer",
  newsletterInput: "newsletter-input",
  newsletterSubmit: "newsletter-submit",
};

export const DONATE = {
  modal: "donate-modal",
  option: (id) => `donate-option-${id}`,
  customInput: "donate-custom-input",
  submit: "donate-modal-submit",
  close: "donate-modal-close",
};
