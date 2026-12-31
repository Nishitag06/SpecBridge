"use client";

import type { KeyboardEvent } from "react";
import { ArrowRight, Eraser, Lock, Sparkles } from "lucide-react";
import { MAX_REQUEST_LENGTH, MIN_REQUEST_LENGTH } from "@/lib/analyzeClient";
import { SAMPLE_PRESETS, type SamplePreset } from "@/lib/samples";

interface RequestInputPanelProps {
  value: string;
  onChange: (next: string) => void;
  onSelectPreset: (preset: SamplePreset) => void;
  onSubmit: () => void;
  onClear: () => void;
  isLoading: boolean;
  validationError: string | null;
  hasResults: boolean;
}

export function RequestInputPanel({
  value,
  onChange,
  onSelectPreset,
  onSubmit,
  onClear,
  isLoading,
  validationError,
  hasResults,
}: RequestInputPanelProps) {
  const charCount = value.length;
  const trimmedLength = value.trim().length;
  const isOverLimit = charCount > MAX_REQUEST_LENGTH;
  const canSubmit = !isLoading && trimmedLength >= MIN_REQUEST_LENGTH && !isOverLimit;

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      if (canSubmit) {
        onSubmit();
      } else {
        onSubmit(); // Trigger inline validation message
      }
    }
  }

  return (
    <section
      aria-labelledby="request-input-heading"
      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[0_1px_2px_rgba(20,24,31,0.04)] sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1
            id="request-input-heading"
            className="text-lg font-semibold tracking-tight text-[var(--color-ink)] sm:text-xl"
          >
            Paste a client project request
          </h1>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
            SpecBridge separates what is{" "}
            <strong className="font-medium text-[var(--color-confirmed-text)]">Confirmed</strong>,{" "}
            <strong className="font-medium text-[var(--color-unclear-text)]">Unclear</strong>, and{" "}
            <strong className="font-medium text-[var(--color-missing-text)]">Missing</strong>{" "}
            — quoting the original wording so nothing is silently assumed.
          </p>
        </div>

        {hasResults && (
          <span className="inline-flex w-fit shrink-0 items-center rounded-md bg-[var(--color-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink-muted)]">
            Edit &amp; re-analyze anytime
          </span>
        )}
      </div>

      {/* Sample presets */}
      <div className="mt-4">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-secondary)]">
          <Sparkles className="h-3.5 w-3.5 text-[var(--color-ink-muted)]" aria-hidden="true" />
          Try a sample request:
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Sample project requests">
          {SAMPLE_PRESETS.map((preset) => {
            const isSelected = value.trim() === preset.text.trim();
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset)}
                disabled={isLoading}
                aria-pressed={isSelected}
                className={`rounded-lg border px-3 py-1.5 text-left text-xs transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] disabled:opacity-50 ${
                  isSelected
                    ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-white"
                    : "border-[var(--color-border)] bg-[var(--color-canvas)] text-[var(--color-ink-secondary)] hover:border-[var(--color-border-strong)] hover:bg-white"
                }`}
              >
                <span className="font-medium">{preset.title}</span>
                <span
                  className={`ml-1.5 hidden sm:inline ${
                    isSelected ? "text-white/75" : "text-[var(--color-ink-muted)]"
                  }`}
                >
                  — {preset.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Textarea */}
      <div className="mt-4">
        <label htmlFor="project-request-input" className="sr-only">
          Client project request message
        </label>
        <textarea
          id="project-request-input"
          rows={hasResults ? 4 : 6}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Example: Build a modern e-commerce website quickly with login, payments and an admin dashboard."
          aria-invalid={Boolean(validationError || isOverLimit)}
          aria-describedby={
            validationError ? "request-validation-error privacy-notice" : "privacy-notice"
          }
          className={`w-full resize-y rounded-xl border bg-[var(--color-canvas)]/55 px-4 py-3 text-sm leading-relaxed text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] transition focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-0 ${
            validationError || isOverLimit
              ? "border-[var(--color-missing-border)] focus-visible:outline-[var(--color-missing-text)]"
              : "border-[var(--color-border)] focus-visible:outline-[var(--color-focus)]"
          }`}
        />

        {/* Validation + Character count */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div id="request-validation-error" role="alert" aria-live="polite">
            {validationError ? (
              <span className="font-medium text-[var(--color-missing-text)]">
                {validationError}
              </span>
            ) : isOverLimit ? (
              <span className="font-medium text-[var(--color-missing-text)]">
                Request exceeds the {MAX_REQUEST_LENGTH.toLocaleString()} character limit.
              </span>
            ) : (
              <span className="text-[var(--color-ink-muted)]">
                Tip: press{" "}
                <kbd className="rounded border border-[var(--color-border)] bg-[var(--color-canvas)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--color-ink-secondary)]">
                  Ctrl/⌘ + Enter
                </kbd>{" "}
                to analyze.
              </span>
            )}
          </div>

          <span
            className={`font-mono tabular-nums ${
              isOverLimit
                ? "font-semibold text-[var(--color-missing-text)]"
                : "text-[var(--color-ink-muted)]"
            }`}
          >
            {charCount.toLocaleString()} / {MAX_REQUEST_LENGTH.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Footer actions + Privacy notice */}
      <div className="mt-4 flex flex-col-reverse gap-3 border-t border-[var(--color-border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p
          id="privacy-notice"
          className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-ink-muted)]"
        >
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-ink-subtle)]" aria-hidden="true" />
          <span>
            Privacy notice: Do not paste passwords, payment details, or private client personal
            data without permission. Requests are not permanently stored.
          </span>
        </p>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onClear}
            disabled={isLoading || value.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-white px-3.5 py-2 text-sm font-medium text-[var(--color-ink-secondary)] transition hover:border-[var(--color-border-strong)] hover:bg-[var(--color-canvas)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Eraser className="h-4 w-4" aria-hidden="true" />
            Clear
          </button>

          <button
            type="button"
            onClick={onSubmit}
            disabled={isLoading}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-ink)] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#232A36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                  aria-hidden="true"
                />
                Analyzing…
              </>
            ) : (
              <>
                Analyze request
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
