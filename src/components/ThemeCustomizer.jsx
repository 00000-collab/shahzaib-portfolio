"use client";

import { useEffect, useRef, useState } from "react";
import { Monitor, Moon, RotateCcw, SlidersHorizontal, Sun, X } from "lucide-react";
import { useThemePrefs } from "./ThemeProvider";

const APPEARANCE_OPTIONS = [
  { id: "dark", label: "Dark", icon: Moon },
  { id: "light", label: "Light", icon: Sun },
  { id: "system", label: "System", icon: Monitor },
];

const ACCENT_OPTIONS = [
  { id: "cyan", label: "Cyan", swatch: "#00D4FF" },
  { id: "emerald", label: "Emerald", swatch: "#10B981" },
  { id: "blue", label: "Blue", swatch: "#3B82F6" },
  { id: "violet", label: "Violet", swatch: "#8B5CF6" },
  { id: "orange", label: "Orange", swatch: "#F97316" },
];

const DENSITY_OPTIONS = [
  { id: "comfortable", label: "Comfortable" },
  { id: "compact", label: "Compact" },
];

export default function ThemeCustomizer() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const {
    appearance,
    accent,
    density,
    setAppearance,
    setAccent,
    setDensity,
    resetDefaults,
  } = useThemePrefs();

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Customize theme and layout"
        title="Theme & Display Settings"
        className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label="Theme customization"
          className="absolute right-0 mt-2.5 w-72 sm:w-80 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card-solid)] p-4 shadow-2xl z-50"
        >
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 mb-4">
            <span className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-primary)] font-semibold">
              Appearance &amp; Theme
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close theme panel"
              className="rounded-md p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mb-4">
            <p className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--text-secondary)] mb-2">
              Appearance
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {APPEARANCE_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = appearance === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAppearance(opt.id)}
                    aria-pressed={active}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-4">
            <p className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--text-secondary)] mb-2">
              Accent Color
            </p>
            <div className="grid grid-cols-5 gap-1.5">
              {ACCENT_OPTIONS.map((opt) => {
                const active = accent === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAccent(opt.id)}
                    aria-pressed={active}
                    title={opt.label}
                    aria-label={`Accent ${opt.label}`}
                    className={`flex flex-col items-center gap-1 rounded-lg border p-1.5 transition-colors ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ backgroundColor: opt.swatch }}
                    />
                    <span className="text-[10px] text-[var(--text-secondary)]">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-4">
            <p className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--text-secondary)] mb-2">
              Display Spacing
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {DENSITY_OPTIONS.map((opt) => {
                const active = density === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDensity(opt.id)}
                    aria-pressed={active}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={resetDefaults}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset to Default</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
