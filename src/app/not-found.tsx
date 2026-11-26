import Link from "next/link";
import { profile } from "@/data/profile";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none fixed inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_30%,transparent_100%)]"
      />
      <span className="rounded-full border border-[var(--border)] bg-[var(--bg-pill)] px-3 py-1 font-mono text-xs text-[var(--fg-muted)]">
        404 · Page Not Found
      </span>
      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
        {profile.name}
      </h1>
      <p className="mt-2 max-w-md text-sm text-[var(--fg-muted)]">
        The full portfolio is currently under construction. Return to the main
        landing page for updates and contact details.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-[var(--btn-bg)] px-5 text-sm font-medium text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)]"
      >
        Back to {profile.domain}
      </Link>
    </div>
  );
}
