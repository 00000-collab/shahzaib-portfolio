import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { GitHubIcon } from "@/components/BrandIcons";
import { projects } from "@/config/site";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);

  if (!project) {
    return {
      title: "Project Not Found | Shahzaib Sarwar",
    };
  }

  return {
    title: `${project.title} — Case Study | Shahzaib Sarwar`,
    description: project.overview,
    openGraph: {
      title: `${project.title} — Case Study | Shahzaib Sarwar`,
      description: project.overview,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <ScrollProgress />
      <Navbar />

      <main className="flex-1 pt-28 pb-20 sm:pt-36 sm:pb-28 bg-editorial-grid">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {/* Back Navigation */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-mono-label text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio Projects</span>
          </Link>

          {/* Case Study Header */}
          <header className="surface-card rounded-2xl p-6 sm:p-10 mb-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span
                className="font-mono-label text-xs uppercase tracking-[0.2em]"
                style={{ color: "var(--accent)" }}
              >
                {`PROJECT ${project.number} // ${project.category}`}
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "var(--accent-contrast)",
                    }}
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Demo (Vercel)</span>
                  </a>
                ) : null}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>View GitHub Repository</span>
                </a>
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.1]">
              {project.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {project.overview}
            </p>

            <div className="mt-6 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-label text-xs rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </header>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <section className="surface-card rounded-2xl p-6 sm:p-7">
              <h2
                className="font-mono-label text-xs uppercase tracking-wider mb-3"
                style={{ color: "var(--accent)" }}
              >
                Problem Statement
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.problem}
              </p>
            </section>

            <section className="surface-card rounded-2xl p-6 sm:p-7">
              <h2
                className="font-mono-label text-xs uppercase tracking-wider mb-3"
                style={{ color: "var(--accent)" }}
              >
                Solution &amp; My Contribution
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-3">
                {project.solution}
              </p>
              <p className="text-sm text-[var(--text-primary)] font-medium border-t border-[var(--border-subtle)] pt-3">
                Contribution: {project.contribution}
              </p>
            </section>
          </div>

          {/* Key Features & Architecture Workflow */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <section className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-4" style={{ color: "var(--accent)" }}>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  Key Features
                </h2>
              </div>
              <ul className="space-y-3">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: "var(--accent)" }}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-4" style={{ color: "var(--accent)" }}>
                <Workflow className="h-4 w-4" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  System Workflow
                </h2>
              </div>
              <ol className="space-y-3">
                {project.architectureWorkflow.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-[var(--text-secondary)] leading-relaxed"
                  >
                    <span
                      className="font-mono-label text-xs font-semibold shrink-0 mt-0.5"
                      style={{ color: "var(--accent)" }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Layered Tech Stack */}
          <section className="surface-card rounded-2xl p-6 sm:p-7 mb-8">
            <div className="flex items-center gap-2 mb-5" style={{ color: "var(--accent)" }}>
              <Layers className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Architecture Stack by Layer
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <h3 className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2.5">
                  Smart Contracts &amp; Chain
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.techByLayer.smartContract.map((t) => (
                    <span
                      key={t}
                      className="font-mono-label text-[11px] rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[var(--text-primary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <h3 className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2.5">
                  Frontend &amp; Web3 Client
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.techByLayer.frontend.map((t) => (
                    <span
                      key={t}
                      className="font-mono-label text-[11px] rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[var(--text-primary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <h3 className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2.5">
                  Backend / State Layer
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.techByLayer.backend.map((t) => (
                    <span
                      key={t}
                      className="font-mono-label text-[11px] rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[var(--text-primary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Smart Contract Details & Security Considerations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <section className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-4" style={{ color: "var(--accent)" }}>
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  Smart Contract Details
                </h2>
              </div>
              <ul className="space-y-2.5">
                {project.smartContractDetails.map((detail) => (
                  <li
                    key={detail}
                    className="text-sm text-[var(--text-secondary)] leading-relaxed"
                  >
                    • {detail}
                  </li>
                ))}
              </ul>
            </section>

            <section className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-4" style={{ color: "var(--accent)" }}>
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  Security Considerations
                </h2>
              </div>
              <ul className="space-y-2.5">
                {project.securityConsiderations.map((sec) => (
                  <li
                    key={sec}
                    className="text-sm text-[var(--text-secondary)] leading-relaxed"
                  >
                    • {sec}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Bottom Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--border-subtle)]">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Main Portfolio</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-contrast)",
                  }}
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open Live Demo</span>
                </a>
              ) : null}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Open GitHub Repository</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
