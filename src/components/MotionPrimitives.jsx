"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Reveal({ children, delay = 0, className = "", y = 16 }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, align = "center" }) {
  const isCenter = align === "center";

  return (
    <Reveal
      className={`mb-12 md:mb-14 ${
        isCenter ? "mx-auto text-center max-w-2xl" : "max-w-2xl"
      }`}
    >
      <span
        className="font-mono-label text-xs uppercase tracking-[0.2em] block mb-3"
        style={{ color: "var(--accent)" }}
      >
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.12]">
        {title}
      </h2>
      <div
        className={`accent-underline mt-4 ${isCenter ? "mx-auto" : ""}`}
        aria-hidden="true"
      />
      {subtitle ? (
        <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
