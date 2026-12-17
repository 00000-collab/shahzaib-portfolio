"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({
    type: "idle",
    message: "",
  });

  const validateClient = () => {
    const errors = {};
    if (formData.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (formData.subject.trim().length < 3) {
      errors.subject = "Please enter a project subject.";
    }
    if (formData.message.trim().length < 15) {
      errors.message =
        "Please include at least 15 characters describing your project.";
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.type === "submitting") return;
    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: "error",
        message: "Please correct the highlighted fields before submitting.",
      });
      return;
    }

    setStatus({ type: "submitting", message: "" });
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus({
          type: "error",
          message:
            data?.error || "Unable to send your message. Please try again.",
        });
        return;
      }

      setStatus({
        type: "success",
        message: data.message || "Your message has been delivered.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        message: "Network error while submitting the form. Please try again.",
      });
    }
  };

  const whatsappDigits = siteConfig.links.phone.replace(/\D/g, "");

  const socialProfiles = [
    {
      name: "LinkedIn",
      href: siteConfig.links.linkedin,
      icon: LinkedInIcon,
      label: "Connect on LinkedIn",
    },
    {
      name: "GitHub",
      href: siteConfig.links.github,
      icon: GitHubIcon,
      label: "00000-collab",
    },
    {
      name: "Fiverr",
      href: siteConfig.links.fiverr,
      icon: ExternalLink,
      label: "Hire Me on Fiverr",
    },
  ];

  return (
    <section id="contact" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="07 // Contact"
          title="Have a Web3 Project in Mind?"
          subtitle="Let's discuss how we can turn your blockchain idea into a secure, functional, and professional product."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="surface-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className="rounded-lg border p-2.5"
                  style={{
                    borderColor: "var(--accent-border)",
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Email
                  </span>
                  <a
                    href={`mailto:${siteConfig.links.email}`}
                    className="block text-sm font-medium text-[var(--text-primary)] hover:underline truncate"
                  >
                    {siteConfig.links.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-4 flex items-center gap-3">
                <div
                  className="rounded-lg border p-2.5"
                  style={{
                    borderColor: "var(--accent-border)",
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    WhatsApp / Phone
                  </span>
                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-medium text-[var(--text-primary)] hover:underline"
                  >
                    {siteConfig.links.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6 space-y-3">
              <h3 className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-4">
                Profiles &amp; Freelance
              </h3>

              {socialProfiles.map((profile) => {
                const Icon = profile.icon;
                return (
                  <a
                    key={profile.name}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 transition-colors hover:border-[var(--accent-border)]"
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className="h-4 w-4 text-[var(--accent)] transition-transform group-hover:scale-105"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {profile.name}
                      </span>
                    </div>
                    <span className="font-mono-label text-xs text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                      {profile.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </Reveal>

          {/* Right Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-label text-xs uppercase tracking-wider text-[var(--text-primary)] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                  />
                  {fieldErrors.name ? (
                    <p className="mt-1.5 text-xs text-rose-500">{fieldErrors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-label text-xs uppercase tracking-wider text-[var(--text-primary)] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                  />
                  {fieldErrors.email ? (
                    <p className="mt-1.5 text-xs text-rose-500">{fieldErrors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-label text-xs uppercase tracking-wider text-[var(--text-primary)] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Smart Contract / DApp Development Inquiry"
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                />
                {fieldErrors.subject ? (
                  <p className="mt-1.5 text-xs text-rose-500">{fieldErrors.subject}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-label text-xs uppercase tracking-wider text-[var(--text-primary)] mb-2"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your smart contract, DApp, timeline, and technical requirements..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] resize-y"
                />
                {fieldErrors.message ? (
                  <p className="mt-1.5 text-xs text-rose-500">{fieldErrors.message}</p>
                ) : null}
              </div>

              {status.type === "error" ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-500"
                >
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              ) : null}

              {status.type === "success" ? (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-500"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={status.type === "submitting"}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
              >
                {status.type === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
