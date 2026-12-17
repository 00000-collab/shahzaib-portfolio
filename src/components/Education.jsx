"use client";

import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "@/config/site";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export default function Education() {
  return (
    <section
      id="education"
      className="section-shell bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="06 // Education & Certifications"
          title="Academic Foundation & Web3 Credentials."
          subtitle="Computer Science degree paired with blockchain engineering certification verified from my CV."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-6">
            <div className="surface-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 mb-6">
                  <div
                    className="inline-flex items-center gap-2.5"
                    style={{ color: "var(--accent)" }}
                  >
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    <span className="font-mono-label text-xs uppercase tracking-wider">
                      Bachelor&apos;s Degree
                    </span>
                  </div>
                  <span className="font-mono-label text-xs rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-[var(--text-primary)]">
                    {education.period}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                  {education.degree}
                </h3>
                <p className="mt-2 text-base text-[var(--text-secondary)]">
                  {education.institution}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <span className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  Cumulative GPA
                </span>
                <span
                  className="font-mono-label text-lg font-semibold"
                  style={{ color: "var(--accent)" }}
                >
                  {education.cgpa}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6 space-y-6">
            {certifications.map((cert, idx) => (
              <Reveal key={cert.id} delay={0.08 + idx * 0.05}>
                <div className="surface-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5 mb-5">
                      <div
                        className="flex items-center gap-2.5"
                        style={{ color: "var(--accent)" }}
                      >
                        <Award className="h-5 w-5" aria-hidden="true" />
                        <span className="font-mono-label text-xs uppercase tracking-wider">
                          Certification
                        </span>
                      </div>
                      <span className="font-mono-label text-xs rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-[var(--text-primary)]">
                        {cert.dates}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 font-mono-label text-xs text-[var(--text-primary)]">
                      {cert.institution} • {cert.location}
                    </p>
                    <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {cert.focus}
                    </p>
                  </div>

                  <p className="mt-6 pt-4 border-t border-[var(--border-subtle)] font-mono-label text-[11px] text-[var(--text-muted)]">
                    {cert.level} • {cert.verificationNote}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
