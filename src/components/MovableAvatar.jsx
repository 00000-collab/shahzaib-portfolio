"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { siteConfig } from "@/config/site";

export default function MovableAvatar() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 18, mass: 0.6 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    rawX.set(relX * 18);
    rawY.set(relY * 18);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center p-4 cursor-pointer select-none"
      style={{ perspective: 1000 }}
    >
      {/* Rotating orbital ring */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute h-64 w-64 sm:h-72 sm:w-72 rounded-full border border-dashed"
        style={{ borderColor: "var(--accent-border)" }}
        aria-hidden="true"
      />

      {/* 3D Flipping & Movable Circular Frame + Picture */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x, y, transformStyle: "preserve-3d" }
        }
        whileHover={
          prefersReducedMotion
            ? undefined
            : { rotateY: 360, scale: 1.05 }
        }
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-56 w-56 sm:h-64 sm:w-64 rounded-full overflow-hidden border-2 shadow-2xl bg-[var(--bg-secondary)]"
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-inset z-10"
          style={{ "--tw-ring-color": "var(--accent)" }}
          aria-hidden="true"
        />
        <Image
          src={siteConfig.portraitUrl}
          alt="Shahzaib Sarwar — Senior Blockchain Developer"
          fill
          priority
          sizes="(max-width: 640px) 224px, 256px"
          className="object-cover object-top"
        />
      </motion.div>
    </div>
  );
}
