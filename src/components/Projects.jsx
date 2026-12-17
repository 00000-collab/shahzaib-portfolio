"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projectCategories, projects } from "@/config/site";
import { GitHubIcon } from "./BrandIcons";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.filterCategory === activeFilter);

  return (
    <section
      id="projects"
      className="section-shell bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="04 // Featured Projects"
          title="Selected Web3 & Smart Contract Case Studies."
          subtitle="Four verified decentralized applications built with Solidity, Hardhat, Ethers.js, and React."
        />

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {projectCategories.map((cat) => {
            const active = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveFilter(cat.id)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 text-xs font-mono-label transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
              <article className="surface-card group rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4 mb-5">
                    <span
                      className="font-mono-label text-xs font-semibold"
                      style={{ color: "var(--accent)" }}
                    >
                      {`PROJECT ${project.number}`}
                    </span>
                    <span className="font-mono-label text-[11px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[var(--text-secondary)]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                    <Link
                      href={`/projects/${project.id}`}
                      className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {project.overview}
                  </p>

                  <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                    <p className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-1">
                      Contribution
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {project.contribution}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-label text-[11px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
                  <Link
                    href={`/projects/${project.id}`}
                    className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "var(--accent-contrast)",
                    }}
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)]"
                    >
                      <GitHubIcon className="h-4 w-4 text-[var(--text-secondary)]" />
                      <span>GitHub</span>
                    </a>
                  ) : null}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-medium"
                      style={{ color: "var(--accent)" }}
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
