"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import ThemeCustomizer from "./ThemeCustomizer";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((item) => item.href.replace("/#", ""));
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(id);
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md border-b border-[var(--border-subtle)]"
          : "border-b border-transparent"
      }`}
      style={{
        backgroundColor: scrolled ? "var(--header-bg)" : "transparent",
      }}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-7xl px-4 sm:px-8 h-18 flex items-center justify-between gap-3"
      >
        {/* Left: Brand */}
        <Link
          href="/#home"
          className="group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md px-1 shrink-0"
        >
          <span
            className="h-2 w-2 rounded-full transition-transform group-hover:scale-125"
            style={{ backgroundColor: "var(--accent)" }}
            aria-hidden="true"
          />
          <span className="font-display text-sm sm:text-base font-bold tracking-[0.06em] text-[var(--text-primary)]">
            {siteConfig.brand}
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <div className="hidden xl:flex items-center gap-0.5">
          {navLinks.map((item) => {
            const id = item.href.replace("/#", "");
            const isActive = activeSection === id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-2.5 py-2 text-sm font-medium transition-colors rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "nav-indicator"}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute left-2.5 right-2.5 -bottom-0.5 h-[2px] rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                ) : null}
              </Link>
            );
          })}
        </div>

        {/* Right: Theme Customizer + Hire Me + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeCustomizer />

          <Link
            href="/#contact"
            className="hidden sm:inline-flex group items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
            }}
          >
            <span>Hire Me</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="xl:hidden inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2 text-[var(--text-primary)] hover:border-[var(--accent-border)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 pb-6 pt-3"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map((item) => {
                const id = item.href.replace("/#", "");
                const isActive = activeSection === id;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-l-2 border-[var(--accent)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              <span>Hire Me</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
