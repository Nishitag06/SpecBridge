import { ClipboardList, MessageSquareMore, SearchCode } from "lucide-react";
import type { AnalyzeResponse } from "@/types/analysis";

interface IntegrationSlotsStripProps {
  data: AnalyzeResponse;
}

/**
 * Lightweight preview strip confirming the shared API contract payload is ready
 * for Phase 3 (Questions & Editable Brief) and Phase 4 (Vague-Term Rules & QA).
 */
export function IntegrationSlotsStrip({ data }: IntegrationSlotsStripProps) {
  return (
    <section
      aria-label="Next round 2 module hooks"
      className="grid gap-3 sm:grid-cols-3"
    >
      <div className="rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)]/75 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-ink)]">
          <MessageSquareMore className="h-4 w-4 text-[var(--color-ink-muted)]" aria-hidden="true" />
          <span>Questions ready for Phase 3</span>
        </div>
        <p className="mt-1.5 text-xs text-[var(--color-ink-muted)]">
          <span className="font-semibold tabular-nums text-[var(--color-ink-secondary)]">
            {data.questions.length}
          </span>{" "}
          prioritised client questions in contract payload (
          <code className="rounded bg-[var(--color-canvas)] px-1 font-mono text-[11px] text-[var(--color-ink-secondary)]">
            questions[]
          </code>
          ).
        </p>
      </div>

      <div className="rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)]/75 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-ink)]">
          <ClipboardList className="h-4 w-4 text-[var(--color-ink-muted)]" aria-hidden="true" />
          <span>Draft brief ready for Phase 3</span>
        </div>
        <p className="mt-1.5 text-xs text-[var(--color-ink-muted)]">
          <span className="font-semibold tabular-nums text-[var(--color-ink-secondary)]">
            {data.brief.confirmed_deliverables.length}
          </span>{" "}
          confirmed deliverables &amp;{" "}
          <span className="font-semibold tabular-nums text-[var(--color-ink-secondary)]">
            {data.brief.open_decisions.length}
          </span>{" "}
          open decisions (
          <code className="rounded bg-[var(--color-canvas)] px-1 font-mono text-[11px] text-[var(--color-ink-secondary)]">
            brief
          </code>
          ).
        </p>
      </div>

      <div className="rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)]/75 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-ink)]">
          <SearchCode className="h-4 w-4 text-[var(--color-ink-muted)]" aria-hidden="true" />
          <span>Vague terms ready for Phase 4</span>
        </div>
        <p className="mt-1.5 text-xs text-[var(--color-ink-muted)]">
          <span className="font-semibold tabular-nums text-[var(--color-ink-secondary)]">
            {data.vague_terms.length}
          </span>{" "}
          flagged terms in payload (
          <code className="rounded bg-[var(--color-canvas)] px-1 font-mono text-[11px] text-[var(--color-ink-secondary)]">
            vague_terms[]
          </code>
          ) for rule-based highlighting.
        </p>
      </div>
    </section>
  );
}
