"use client";

import { useState } from "react";
import { Blocks, Code2, Cpu, FileCode2, Server, Wrench } from "lucide-react";
import { skillCategories } from "@/config/site";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const categoryIcons = {
  blockchain: Blocks,
  "smart-contracts": FileCode2,
  frontend: Code2,
  web3: Cpu,
  backend: Server,
  tools: Wrench,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0].id);
  const currentCategory =
    skillCategories.find((c) => c.id === activeTab) || skillCategories[0];

  return (
    <section
      id="skills"
      className="section-shell bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="02 // Expertise & Skills"
          title="Technical Skills & Web3 Architecture."
          subtitle="Select a domain to inspect the technologies, standards, and engineering tools I work with."
        />

        {/* Segmented Category Tabs (Centered like reference) */}
        <Reveal>
          <div
            role="tablist"
            aria-label="Technical skill categories"
            className="flex flex-wrap justify-center gap-2 mb-8"
          >
            {skillCategories.map((cat) => {
              const Icon = categoryIcons[cat.id] || Blocks;
              const isSelected = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${cat.id}`}
                  onClick={() => setActiveTab(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    isSelected
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <Icon
                    className="h-4 w-4"
                    style={{ color: isSelected ? "var(--accent)" : undefined }}
                    aria-hidden="true"
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Category Panel */}
        <div
          id={`panel-${currentCategory.id}`}
          role="tabpanel"
          className="surface-card rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 mb-6">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                {currentCategory.label}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {currentCategory.subtitle}
              </p>
            </div>
            <span
              className="font-mono-label text-xs rounded-md border px-3 py-1"
              style={{
                borderColor: "var(--accent-border)",
                backgroundColor: "var(--accent-soft)",
                color: "var(--accent)",
              }}
            >
              {currentCategory.items.length} Technologies
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentCategory.items.map((item) => {
              const Icon = categoryIcons[currentCategory.id] || Blocks;
              return (
                <div
                  key={item.name}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5 transition-colors hover:border-[var(--accent-border)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="rounded-lg p-2"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--accent)",
                        }}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                        {item.name}
                      </h4>
                    </div>
                    <span className="font-mono-label text-[10px] uppercase tracking-wider rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[var(--text-secondary)]">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
