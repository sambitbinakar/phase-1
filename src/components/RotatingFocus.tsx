"use client";

import { useEffect, useState } from "react";

const FOCUS_ITEMS = [
  "AI-Driven Web Systems",
  "Full-Stack Node.js & Next.js",
  "Applied LLM & Agent Workflows",
  "Scalable Cloud Architectures",
] as const;

export function RotatingFocus() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % FOCUS_ITEMS.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 backdrop-blur-md">
      {/* Animated neural waveform bars */}
      <span
        className="flex items-end gap-[2.5px] h-3.5"
        aria-hidden="true"
      >
        <span className="w-[2px] rounded-full bg-[var(--accent)] animate-[equalizer_1.1s_ease-in-out_infinite]" />
        <span className="w-[2px] rounded-full bg-[var(--accent-secondary)] animate-[equalizer_1.1s_ease-in-out_0.2s_infinite]" />
        <span className="w-[2px] rounded-full bg-[var(--accent)] animate-[equalizer_1.1s_ease-in-out_0.4s_infinite]" />
      </span>

      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)]">
        Focus:
      </span>

      <span
        key={FOCUS_ITEMS[index]}
        className="font-mono text-xs font-medium text-[var(--fg)] animate-[word-fade_420ms_cubic-bezier(0.22,1,0.36,1)_both]"
      >
        {FOCUS_ITEMS[index]}
      </span>
    </div>
  );
}
