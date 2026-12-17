"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { verifiedMetrics } from "@/config/site";

function AnimatedNumber({ value, suffix = "" }) {
  const [display, setDisplay] = useState(value);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;
    let start = 0;
    const duration = 650;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (value - start) * eased);
      setDisplay(current);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [inView, value, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  return (
    <section
      aria-label="Verified Engineering Highlights"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {verifiedMetrics.map((metric) => (
            <div
              key={metric.id}
              className="border-l-2 pl-4 sm:pl-5 py-1"
              style={{ borderColor: "var(--accent)" }}
            >
              <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                {typeof metric.numericValue === "number" ? (
                  <AnimatedNumber
                    value={metric.numericValue}
                    suffix={metric.suffix}
                  />
                ) : (
                  metric.displayValue
                )}
              </p>
              <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {metric.label}
              </p>
              <p className="mt-0.5 font-mono-label text-[11px] text-[var(--text-secondary)]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
