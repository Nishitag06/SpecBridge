import { FileCheck2, ShieldCheck } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-ink)] text-white"
            aria-hidden="true"
          >
            <FileCheck2 className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold tracking-tight text-[var(--color-ink)]">
                SpecBridge
              </span>
              <span className="hidden rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--color-ink-muted)] sm:inline-block">
                Round 2 MVP
              </span>
            </div>
            <p className="text-xs text-[var(--color-ink-muted)]">
              Turn unclear project requests into verified findings, with proof
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink-secondary)]"
            title="Every Confirmed and Unclear finding must quote the client's exact words."
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-confirmed-text)]" />
            Proof-first review
          </span>
        </div>
      </div>
    </header>
  );
}
