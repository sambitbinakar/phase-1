export function NeuralOrbitGraphic() {
  return (
    <div
      aria-hidden="true"
      className="relative hidden h-56 w-56 shrink-0 items-center justify-center lg:flex animate-[float-slow_7s_ease-in-out_infinite]"
    >
      {/* Outer ambient halo */}
      <div
        className="absolute inset-4 rounded-full blur-2xl opacity-55"
        style={{
          background:
            "radial-gradient(circle, var(--glow-top) 0%, var(--glow-side) 55%, transparent 75%)",
        }}
      />

      {/* Outer dashed ring rotating slowly */}
      <div className="absolute inset-1 rounded-full border border-dashed border-[var(--border-strong)] animate-[orbit-spin_26s_linear_infinite]">
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]" />
        <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--accent-secondary)]" />
      </div>

      {/* Middle orbital ring rotating reverse */}
      <div className="absolute inset-8 rounded-full border border-[var(--border)] animate-[orbit-spin-reverse_18s_linear_infinite]">
        <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
        <span className="absolute top-1/2 -left-1 h-2 w-2 -translate-y-1/2 rounded-full bg-[var(--accent)] opacity-80" />
      </div>

      {/* Inner static ring */}
      <div className="absolute inset-16 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] backdrop-blur-md" />

      {/* Center core */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-xs font-semibold tracking-widest text-[var(--accent)]">
          AI · DEV
        </span>
        <span className="mt-0.5 font-mono text-[10px] text-[var(--fg-subtle)]">
          v1.0
        </span>
      </div>

      {/* Floating micro labels */}
      <span className="absolute -top-1 right-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)] backdrop-blur-md">
        Next.js
      </span>
      <span className="absolute bottom-2 -left-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)] backdrop-blur-md">
        Node.js
      </span>
      <span className="absolute right-0 bottom-6 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent)] backdrop-blur-md">
        LLMs
      </span>
    </div>
  );
}
