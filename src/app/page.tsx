import { AmbientField } from "@/components/AmbientField";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { NeuralOrbitGraphic } from "@/components/NeuralOrbitGraphic";
import { RotatingFocus } from "@/components/RotatingFocus";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.url,
    email: `mailto:${profile.email}`,
    jobTitle: `${profile.currentRole} & ${profile.role}`,
    description: profile.bio,
    worksFor: {
      "@type": "Organization",
      name: profile.company,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location.city,
      addressRegion: profile.location.region,
      addressCountry: profile.location.countryCode,
    },
    knowsAbout: [
      "Full Stack Development",
      "Artificial Intelligence",
      "Node.js",
      "React",
      "Next.js",
      "TypeScript",
      "Software Development",
    ],
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Interactive neural constellation canvas */}
      <AmbientField />

      {/* Subtle architectural background + drifting aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20"
      >
        <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_40%,transparent_100%)]" />
        <div
          className="absolute -top-40 left-1/2 h-[440px] w-[780px] rounded-full blur-3xl animate-[aurora-drift_14s_ease-in-out_infinite]"
          style={{
            background:
              "radial-gradient(circle, var(--glow-top) 0%, var(--glow-side) 45%, transparent 72%)",
          }}
        />
      </div>

      {/* Minimal Header */}
      <header className="animate-enter mx-auto flex w-full max-w-4xl items-center justify-between px-6 pt-7 sm:px-8 sm:pt-9">
        <a
          href={profile.url}
          className="group inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-[var(--fg)]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono text-xs font-semibold transition-transform duration-300 group-hover:scale-105">
            {profile.shortName}
          </span>
          <span className="font-mono text-xs sm:text-sm text-[var(--fg-muted)] transition-colors group-hover:text-[var(--fg)]">
            {profile.domain}
          </span>
        </a>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-pill)] px-3 py-1.5 font-mono text-xs text-[var(--fg-muted)] sm:inline-flex">
            <svg
              className="h-3.5 w-3.5 text-[var(--accent)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {profile.location.city}, {profile.location.countryCode}
          </span>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-12 sm:px-8 sm:py-16">
        <div className="flex items-center justify-between gap-10">
          <div className="flex-1">
            {/* Status Pills */}
            <div className="animate-enter delay-100 mb-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg)] backdrop-blur-md">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {profile.statusBadge}
              </span>
              <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-pill)] px-3 py-1.5 font-mono text-xs text-[var(--fg-muted)]">
                {profile.currentRole} @ {profile.company}
              </span>
            </div>

            {/* Hero Title & Intro */}
            <div className="animate-enter delay-200 space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-[var(--fg)] sm:text-6xl sm:leading-[1.06]">
                {profile.name}
              </h1>
              <p className="text-lg font-medium tracking-tight text-[var(--accent)] sm:text-2xl">
                {profile.role}
              </p>
              <div className="pt-0.5">
                <RotatingFocus />
              </div>
              <p className="max-w-xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
                {profile.bio}
              </p>
            </div>

            {/* Primary CTA Row */}
            <div className="animate-enter delay-300 mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}?subject=Hello%20Sambit%20%E2%80%94%20From%20sambitbinakar.site`}
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--btn-bg)] px-6 text-sm font-medium text-[var(--btn-fg)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--btn-hover)]"
              >
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                Get in touch
              </a>
              <CopyEmailButton email={profile.email} />
            </div>
          </div>

          {/* Orbital AI/Dev Motion Graphic */}
          <div className="animate-enter delay-300">
            <NeuralOrbitGraphic />
          </div>
        </div>

        {/* Minimal Focus Grid */}
        <section
          aria-label="Engineering Stack and Upcoming Portfolio"
          className="animate-enter delay-400 mt-14 grid gap-4 sm:grid-cols-2"
        >
          {/* Current Engineering Stack */}
          <div className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px w-1/2 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-70 group-hover:animate-[beam-sweep_1.8s_ease-in-out_infinite]"
            />
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--fg-subtle)]">
                Current Stack
              </h2>
              <span className="font-mono text-xs text-[var(--fg-muted)]">
                Production
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
              Building reliable full-stack applications and APIs with modern
              JavaScript &amp; TypeScript tooling.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.coreStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-pill)] px-2.5 py-1 font-mono text-xs text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* AI Career Focus */}
          <div className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px w-1/2 bg-gradient-to-r from-transparent via-[var(--accent-secondary)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-70 group-hover:animate-[beam-sweep_1.8s_ease-in-out_infinite]"
            />
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--fg-subtle)]">
                AI Career Path
              </h2>
              <span className="font-mono text-xs text-[var(--accent)]">
                Next Chapter
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
              Focused on transitioning full-stack engineering into practical AI
              products, LLM workflows, and intelligent systems.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.aiFocus.map((topic) => (
                <li
                  key={topic}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-pill)] px-2.5 py-1 font-mono text-xs text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Coming Soon Roadmap Strip */}
        <section
          aria-label="What is coming to this portfolio"
          className="animate-enter delay-500 relative overflow-hidden mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6 backdrop-blur-md"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--fg-subtle)]">
                Coming Soon on {profile.domain}
              </h2>
            </div>
            <span className="font-mono text-xs text-[var(--fg-muted)]">
              Phase 01 · Static Preview
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {profile.upcomingSections.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg-pill)] px-4 py-3 transition-all duration-200 hover:border-[var(--border-strong)] hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-[var(--accent)]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm font-medium text-[var(--fg)]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="animate-enter delay-500 mx-auto flex w-full max-w-4xl flex-col gap-2 border-t border-[var(--border)] px-6 py-6 text-xs text-[var(--fg-subtle)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.currentRole} at{" "}
          {profile.company}, {profile.location.city}
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="font-mono transition-colors hover:text-[var(--fg)]"
        >
          {profile.email}
        </a>
      </footer>
    </div>
  );
}
