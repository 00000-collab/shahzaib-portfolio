import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--bg-primary)] text-[var(--text-primary)] px-5 text-center">
      <span
        className="font-mono-label text-xs uppercase tracking-[0.22em] mb-3"
        style={{ color: "var(--accent)" }}
      >
        404 // Route Not Found
      </span>
      <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm sm:text-base text-[var(--text-secondary)]">
        The requested portfolio page or project case study does not exist.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
        style={{
          backgroundColor: "var(--accent)",
          color: "var(--accent-contrast)",
        }}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return to Portfolio</span>
      </Link>
    </div>
  );
}
