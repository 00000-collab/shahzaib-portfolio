"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, ExternalLink, MapPin } from "lucide-react";
import { heroTechIndicators, siteConfig } from "@/config/site";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import MovableAvatar from "./MovableAvatar";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const heroMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex flex-col justify-center pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden bg-editorial-grid"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 18%, var(--accent-soft), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Designation Above, Rotatable Circular Portrait, Professional Intro Below */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col items-center text-center"
          >
            <p
              className="font-mono-label text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold mb-2"
              style={{ color: "var(--accent)" }}
            >
              Senior Blockchain Developer
            </p>
            <MovableAvatar />
            <p className="mt-4 max-w-xs text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              Full-Stack Web3 &amp; Solidity Engineer at TelGates LLC, Islamabad,
              architecting secure smart contracts, ERC-20/ERC-721 protocols, and
              decentralized applications.
            </p>
          </motion.div>

          {/* Right Side: Typography-Led Intro */}
          <motion.div
            {...heroMotion}
            className="lg:col-span-8 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-1.5 mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="font-mono-label text-[11px] font-medium tracking-[0.14em] text-[var(--text-secondary)]">
                {siteConfig.availability}
              </span>
            </div>

            {/* Complete Name Eyebrow */}
            <p
              className="font-mono-label text-xs sm:text-sm uppercase tracking-[0.24em] font-semibold mb-3"
              style={{ color: "var(--accent)" }}
            >
              {siteConfig.brand}
            </p>

            {/* Main Display Headline */}
            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.75rem] font-bold tracking-tight text-[var(--text-primary)] leading-[1.06] max-w-3xl">
              {siteConfig.headline}
            </h1>

            {/* Role Subtitle */}
            <p
              className="mt-4 font-display text-lg sm:text-2xl font-semibold tracking-tight"
              style={{ color: "var(--accent)" }}
            >
              {siteConfig.role}
            </p>

            {/* Supporting Introduction */}
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {siteConfig.positioning}
            </p>

            {/* Primary, Secondary & Download CV CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span>Hire Me</span>
              </a>

              <a
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-3.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Download
                  className="h-4 w-4"
                  style={{ color: "var(--accent)" }}
                  aria-hidden="true"
                />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social Links & Location */}
            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-mono-label text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)]"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>GitHub</span>
              </a>

              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-mono-label text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)]"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={siteConfig.links.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hire Me on Fiverr"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-mono-label text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)]"
              >
                <ExternalLink
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--accent)" }}
                  aria-hidden="true"
                />
                <span>Fiverr</span>
              </a>

              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 font-mono-label text-xs text-[var(--text-secondary)]">
                <MapPin
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--accent)" }}
                  aria-hidden="true"
                />
                {siteConfig.location}
              </span>
            </div>

            {/* Core Stack Strip */}
            <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] w-full flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {heroTechIndicators.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-label text-[11px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-10 flex justify-center">
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            <span>Scroll Down</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
