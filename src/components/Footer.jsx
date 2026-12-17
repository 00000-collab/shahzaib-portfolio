"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp, ExternalLink, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { navLinks, siteConfig } from "@/config/site";

const emptySubscribe = () => () => {};

export default function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[var(--border-subtle)]">
          {/* Brand & Positioning */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-bold tracking-[0.06em] text-[var(--text-primary)]"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
                aria-hidden="true"
              />
              <span>{siteConfig.brand}</span>
            </a>
            <p
              className="text-xs font-mono-label uppercase tracking-wider"
              style={{ color: "var(--accent)" }}
            >
              {siteConfig.role}
            </p>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              {siteConfig.positioning}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h3 className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-primary)] mb-4">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[var(--text-secondary)]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Back to top */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end gap-4">
            <div className="flex items-center gap-2.5">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Shahzaib Sarwar GitHub"
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Shahzaib Sarwar LinkedIn"
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.links.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hire Me on Fiverr"
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.links.email}`}
                aria-label="Email Shahzaib Sarwar"
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-mono-label text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span>Back to Top</span>
              <ArrowUp
                className="h-3.5 w-3.5"
                style={{ color: "var(--accent)" }}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
          <p>
            © {currentYear} {siteConfig.brand}. All rights reserved.
          </p>
          <p className="font-mono-label">
            Built with Next.js • Tailwind CSS • Solidity Engineering
          </p>
        </div>
      </div>
    </footer>
  );
}
