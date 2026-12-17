"use client";

import { Building2, Calendar, MapPin } from "lucide-react";
import { experience } from "@/config/site";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="05 // Professional Experience"
          title="Industry Experience & Engineering Focus."
          subtitle="Developing production blockchain systems, smart contracts, and Web3 integrations."
        />

        <div className="relative pl-6 sm:pl-10 border-l border-[var(--border-strong)] space-y-10 max-w-4xl">
          {experience.map((item) => (
            <Reveal key={item.id}>
              <div className="relative surface-card rounded-2xl p-6 sm:p-8">
                <span
                  className="absolute -left-[31px] sm:-left-[47px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 bg-[var(--bg-primary)]"
                  style={{ borderColor: "var(--accent)" }}
                  aria-hidden="true"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                  <div>
                    <span
                      className="inline-flex items-center rounded-full border px-3 py-1 font-mono-label text-[11px] mb-3"
                      style={{
                        borderColor: "var(--accent-border)",
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
                    >
                      {item.status}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                      {item.role}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)] font-medium">
                        <Building2
                          className="h-4 w-4"
                          style={{ color: "var(--accent)" }}
                          aria-hidden="true"
                        />
                        {item.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 font-mono-label text-xs text-[var(--text-primary)]">
                    <Calendar
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--accent)" }}
                      aria-hidden="true"
                    />
                    <span>{item.period}</span>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-4">
                    Verified Responsibilities
                  </h4>
                  <ul className="space-y-3">
                    {item.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)]"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: "var(--accent)" }}
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
