/**
 * Shared API contract for SpecBridge (`POST /api/analyze`).
 * Extended with structured Intelligence/Warnings and 8-section Editable Brief.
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

export interface IntelligenceWarnings {
  possible_assumptions: string[];
  missing_dependencies: string[];
  conflicting_requirements: string[];
}

export interface ClarificationQuestion {
  id: string;
  priority: QuestionPriority;
  question: string;
  related_item_id: string | null;
  answer?: string;
}

export interface DeliverableChecklistItem {
  id: string;
  label: string;
  checked: boolean;
  confirmed: boolean;
}

export interface DraftBrief {
  summary: string;
  confirmed_deliverables: string[];
  open_decisions: string[];
  project_overview?: string;
  confirmed_scope?: string[];
  functional_requirements?: string[];
  constraints?: string;
  timeline?: string;
  responsibilities?: string;
  definition_of_done?: string;
  deliverables_checklist?: DeliverableChecklistItem[];
}

export interface AnalyzeResponse {
  original_text: string;
  items: RequirementItem[];
  vague_terms: VagueTerm[];
  warnings?: IntelligenceWarnings;
  questions: ClarificationQuestion[];
  brief: DraftBrief;
}

export type AnalyzeSourceMode = "live" | "mock";

export interface AnalyzeResult {
  data: AnalyzeResponse;
  source: AnalyzeSourceMode;
  matchedSampleLabel?: string;
}
