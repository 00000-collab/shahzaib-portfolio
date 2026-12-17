"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

const STORAGE_KEY = "shahzaib-portfolio-theme";
const THEME_EVENT = "shahzaib-theme-change";

const DEFAULT_PREFS = {
  appearance: "dark",
  accent: "cyan",
  density: "comfortable",
};

const DEFAULT_SNAPSHOT = JSON.stringify(DEFAULT_PREFS);

const ThemeContext = createContext({
  ...DEFAULT_PREFS,
  resolvedTheme: "dark",
  setAppearance: () => {},
  setAccent: () => {},
  setDensity: () => {},
  resetDefaults: () => {},
});

function sanitizePrefs(raw) {
  try {
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      appearance: ["dark", "light", "system"].includes(parsed.appearance)
        ? parsed.appearance
        : DEFAULT_PREFS.appearance,
      accent: ["cyan", "emerald", "blue", "violet", "orange"].includes(parsed.accent)
        ? parsed.accent
        : DEFAULT_PREFS.accent,
      density: ["comfortable", "compact"].includes(parsed.density)
        ? parsed.density
        : DEFAULT_PREFS.density,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function resolveAppearance(appearance) {
  if (appearance === "system" && typeof window !== "undefined") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return appearance === "light" ? "light" : "dark";
}

function applyToDom(prefs) {
  if (typeof document === "undefined") return;
  const resolved = resolveAppearance(prefs.appearance);
  const root = document.documentElement;
  root.setAttribute("data-theme", resolved);
  root.setAttribute("data-accent", prefs.accent);
  root.setAttribute("data-density", prefs.density);
  root.classList.toggle("dark", resolved === "dark");
}

function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_SNAPSHOT;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function getServerSnapshot() {
  return DEFAULT_SNAPSHOT;
}

export function ThemeProvider({ children }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const prefs = sanitizePrefs(snapshot);
  const resolvedTheme = resolveAppearance(prefs.appearance);

  useEffect(() => {
    applyToDom(prefs);
  }, [prefs]);

  useEffect(() => {
    if (prefs.appearance !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyToDom(prefs);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [prefs]);

  const updatePrefs = (patch) => {
    const next = { ...prefs, ...patch };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(THEME_EVENT));
    } catch {
      // Ignore storage errors
    }
    applyToDom(next);
  };

  const resetDefaults = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event(THEME_EVENT));
    } catch {
      // Ignore
    }
    applyToDom(DEFAULT_PREFS);
  };

  return (
    <ThemeContext.Provider
      value={{
        ...prefs,
        resolvedTheme,
        setAppearance: (appearance) => updatePrefs({ appearance }),
        setAccent: (accent) => updatePrefs({ accent }),
        setDensity: (density) => updatePrefs({ density }),
        resetDefaults,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemePrefs() {
  return useContext(ThemeContext);
}
