import type {
  AnalyzeRequest,
  AnalyzeResponse,
  AnalyzeResult,
  AnalyzeSourceMode,
} from "@/types/analysis";
import { buildCustomMockResponse, SAMPLE_PRESETS } from "@/lib/samples";

export const MAX_REQUEST_LENGTH = 5000;
export const MIN_REQUEST_LENGTH = 10;

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

export function getApiMode(): AnalyzeSourceMode {
  return API_BASE_URL.length > 0 ? "live" : "mock";
}

export function getApiEndpointLabel(): string {
  return API_BASE_URL.length > 0
    ? `${API_BASE_URL}/api/analyze`
    : "Local Demo Mock Mode";
}

function isValidAnalyzeResponse(payload: unknown): payload is AnalyzeResponse {
  if (!payload || typeof payload !== "object") return false;
  const candidate = payload as Record<string, unknown>;
  return (
    typeof candidate.original_text === "string" &&
    Array.isArray(candidate.items) &&
    Array.isArray(candidate.vague_terms) &&
    Array.isArray(candidate.questions) &&
    Boolean(candidate.brief) &&
    typeof candidate.brief === "object"
  );
}

/**
 * Ensures Phase 1 strictly upholds the Core Rule even if an upstream response
 * ever mislabels an unquoted item as Confirmed.
 */
function enforceQuoteVerification(
  data: AnalyzeResponse,
  originalInput: string
): AnalyzeResponse {
  const sourceText = (data.original_text || originalInput).toLowerCase();

  const items = data.items.map((item) => {
    if (item.status === "Missing") {
      return {
        ...item,
        quote: null,
        quote_verified: false,
      };
    }

    const trimmedQuote = item.quote?.trim() ?? "";
    const quoteExists =
      trimmedQuote.length > 0 && sourceText.includes(trimmedQuote.toLowerCase());

    return {
      ...item,
      quote: trimmedQuote.length > 0 ? trimmedQuote : null,
      quote_verified: quoteExists,
    };
  });

  return {
    ...data,
    original_text: data.original_text || originalInput,
    items,
  };
}

export class AnalyzeError extends Error {
  readonly canFallbackToMock: boolean;

  constructor(message: string, canFallbackToMock = true) {
    super(message);
    this.name = "AnalyzeError";
    this.canFallbackToMock = canFallbackToMock;
  }
}

export function analyzeWithMock(requestText: string): AnalyzeResult {
  const cleaned = requestText.trim();
  const preset = SAMPLE_PRESETS.find(
    (s) => s.text.trim().toLowerCase() === cleaned.toLowerCase()
  );

  const raw = preset
    ? { ...preset.mockResponse, original_text: cleaned }
    : buildCustomMockResponse(cleaned);

  return {
    data: enforceQuoteVerification(raw, cleaned),
    source: "mock",
    matchedSampleLabel: preset?.title,
  };
}

export async function analyzeProjectRequest(
  requestText: string,
  options?: { signal?: AbortSignal; forceMock?: boolean }
): Promise<AnalyzeResult> {
  const cleaned = requestText.trim();

  if (options?.forceMock || !API_BASE_URL) {
    // Brief delay so loading skeleton is clearly testable and feels smooth
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(resolve, 420);
      options?.signal?.addEventListener(
        "abort",
        () => {
          clearTimeout(timer);
          reject(new DOMException("Analysis cancelled.", "AbortError"));
        },
        { once: true }
      );
    });
    return analyzeWithMock(cleaned);
  }

  const body: AnalyzeRequest = { request_text: cleaned };

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/api/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: options?.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw err;
    }
    throw new AnalyzeError(
      `Could not reach the SpecBridge API at ${API_BASE_URL}. Make sure the Phase 2 FastAPI server is running and CORS is enabled.`
    );
  }

  if (!response.ok) {
    let detail = "";
    try {
      const errorJson = (await response.json()) as { detail?: string; error?: string };
      detail = errorJson.detail || errorJson.error || "";
    } catch {
      // Ignore non-JSON error bodies
    }
    throw new AnalyzeError(
      detail
        ? `Analysis failed (${response.status}): ${detail}`
        : `Analysis failed with status ${response.status}. Please try again.`
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new AnalyzeError(
      "The API returned an unreadable response instead of JSON."
    );
  }

  if (!isValidAnalyzeResponse(payload)) {
    throw new AnalyzeError(
      "The API response did not match the shared SpecBridge schema."
    );
  }

  return {
    data: enforceQuoteVerification(payload, cleaned),
    source: "live",
  };
}
