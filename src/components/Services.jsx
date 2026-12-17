"use client";

import {
  ArrowRight,
  Blocks,
  Coins,
  ExternalLink,
  FileCode2,
  Hexagon,
  Layers,
  ShieldCheck,
  Terminal,
  Wallet,
} from "lucide-react";
import { services, siteConfig } from "@/config/site";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const iconMap = {
  FileCode2,
  ShieldCheck,
  Coins,
  Layers,
  Hexagon,
  Wallet,
  Blocks,
  Terminal,
};

export default function Services() {
  return (
    <section id="services" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="03 // Services"
          title="Web3 & Blockchain Engineering Services."
          subtitle="Focused technical capabilities for Web3 startups, software houses, and freelance clients."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] || FileCode2;
            return (
              <Reveal key={service.id} delay={idx * 0.04}>
                <div className="group border-t-2 border-[var(--border-subtle)] hover:border-[var(--accent)] pt-5 transition-colors h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2"
                        style={{ color: "var(--accent)" }}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono-label text-xs text-[var(--text-muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] leading-snug">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono-label transition-colors hover:opacity-80"
                    style={{ color: "var(--accent)" }}
                  >
                    <span>Inquire</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Freelance CTA Banner */}
        <Reveal delay={0.1}>
          <div className="mt-14 surface-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <span
                className="font-mono-label text-[11px] uppercase tracking-[0.18em]"
                style={{ color: "var(--accent)" }}
              >
                Freelance &amp; Consulting
              </span>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                Need a Solidity Smart Contract or Full-Stack Web3 DApp?
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                Available for custom smart contract engineering, ERC-20/ERC-721 development, and Web3 integrations.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={siteConfig.links.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
              >
                <span>Hire Me on Fiverr</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)]"
              >
                <span>Discuss Project</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
