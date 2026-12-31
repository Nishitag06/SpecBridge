/**
 * Shared API contract for SpecBridge (`POST /api/analyze`).
 * Matches the JSON schema documented in the root README.md so Phases 1–4
 * can develop in parallel and plug together cleanly.
 */

export type RequirementStatus = "Confirmed" | "Unclear" | "Missing";

export type RequirementCategory =
  | "deliverable"
  | "feature"
  | "design"
  | "timeline"
  | "integration"
  | "content"
  | "constraint"
  | "responsibility"
  | "other";

export type QuestionPriority = "High" | "Medium" | "Low";

export interface AnalyzeRequest {
  request_text: string;
}

export interface RequirementItem {
  id: string;
  category: RequirementCategory | string;
  label: string;
  status: RequirementStatus;
  quote: string | null;
  quote_verified: boolean;
  reason: string;
}

export interface VagueTerm {
  term: string;
  explanation: string;
}

export interface ClarificationQuestion {
  id: string;
  priority: QuestionPriority;
  question: string;
  related_item_id: string | null;
}

export interface DraftBrief {
  summary: string;
  confirmed_deliverables: string[];
  open_decisions: string[];
}

export interface AnalyzeResponse {
  original_text: string;
  items: RequirementItem[];
  vague_terms: VagueTerm[];
  questions: ClarificationQuestion[];
  brief: DraftBrief;
}

export type AnalyzeSourceMode = "live" | "mock";

export interface AnalyzeResult {
  data: AnalyzeResponse;
  source: AnalyzeSourceMode;
  matchedSampleLabel?: string;
}
