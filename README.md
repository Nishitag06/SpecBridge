# SpecBridge — Round 2 Build Plan (MVP)

**Team:** Null Pointers (Jaypee Institute of Information Technology, Noida)  
**Problem Statement:** BriefReady — Project Brief Review  
**Goal:** Turn our Round 1 idea into a **functional end-to-end MVP** that judges can open and use without assistance. We are intentionally **not** building the final Round 3 product — only the essential working workflow.

- **Round 2 Window:** 29 Dec, 10:00 AM IST – 1 Jan, 10:00 AM IST
- **Submission Link:** https://forms.gle/2hFyNPk3v1SWsS3w9
- **Advancement:** ~100 of up to 300 teams qualify for Round 3

---

## Core Rule

> A guess is never shown as something the client asked for.  
> Every `Confirmed` and `Unclear` point must quote the client's exact words from the pasted request. Unresolved items are marked **`To be confirmed`**.

---

## Tech Stack

| Layer | Choice | Status |
| --- | --- | --- |
| Frontend | Next.js `15.5`, React 19, TypeScript, Tailwind CSS v4 | **Done** (Phases 1 & 3 merged in `frontend/`) |
| Backend API | Python, FastAPI | **Done** in `backend/` |
| AI Extraction | Gemini API (structured JSON output) | **Implemented** with retry and deterministic fallback |
| Schema Validation | Pydantic v2 | **Done** |
| Rule Engine & Automated Tests | TypeScript + Python (`pytest` / smoke test script) | Phase 4 |
| Deployment | Vercel (frontend) + Render (backend) | Phase 4 |
| Storage | None required (stateless for Round 2) | — |

---

## Current Progress

| Phase | Owner | Technical Track | Status |
| --- | --- | --- | --- |
| **Phase 1** | Labhansh Vashisht | Frontend Core, Split-View UI & API Client | **Done** |
| **Phase 2** | Mohd. Nauman Ali | FastAPI Backend, Gemini Extraction & Proof Verification | **Done** |
| **Phase 3** | Shambhavi Singh | Interactive Questions, Brief Builder, Warnings & Export (React/TS) | **Done** (PR #2 merged) |
| **Phase 4** | Nishita Gupta | Vague-Term Engine, Automated Test Suite & Deployment Config | Pending |

Every teammate owns **distinct technical code** (separate files, zero overlap) plus their own commits so each member can clearly demonstrate and explain their engineering work to judges.

---

## Four-Phase Technical Ownership Plan

### Phase 1 — Frontend Core, Split-View UI & API Client *(Done)*
**Owner:** Labhansh Vashisht *(Frontend Developer / Team Lead)*

**Completed deliverables:**
- `frontend/src/types/analysis.ts` — Shared TypeScript contract matching `POST /api/analyze`
- `frontend/src/lib/analyzeClient.ts` — Typed fetch client with `NEXT_PUBLIC_API_URL` switch, mock fallback, input bounds (`10–5,000` chars), abort handling, and client-side quote verification guard
- `frontend/src/lib/samples.ts` — Three sample request presets (*E-commerce website*, *Studio portfolio redesign*, *Clinic booking MVP*) and deterministic custom-text mock preview
- `frontend/src/components/Header.tsx` — Brand header and proof-first indicator
- `frontend/src/components/RequestInputPanel.tsx` — Paste textarea, sample preset selectors, live validation, char counter, privacy notice, and `Ctrl/⌘ + Enter` submit
- `frontend/src/components/OriginalRequestPane.tsx` — Sticky verbatim client request pane with interactive quote highlighting and toggle
- `frontend/src/components/FindingsListPane.tsx` — Filterable `All` / `Confirmed` / `Unclear` / `Missing` tabs, color-coded cards, quote blocks, unverified warnings, and keyboard-accessible selection
- `frontend/src/components/WorkspaceStates.tsx` — Split-view skeleton loader and error banner with **Retry** / **Preview with demo data**
- `frontend/src/components/IntegrationSlotsStrip.tsx` — Legacy handoff placeholder (no longer mounted after PR #2)
- Verified with `npm --prefix frontend run typecheck` and `npm --prefix frontend run build`

---

### Phase 2 — FastAPI Backend, Gemini Extraction & Proof Verification
**Owner:** Mohd. Nauman Ali *(Backend & AI Verification Engineer)*

**Your folder:** `backend/` *(Python / FastAPI / Gemini / Pydantic)*

**Implemented deliverables:**
- `backend/main.py` — FastAPI app with `GET /health` and `POST /api/analyze`, CORS for local frontend origins and Vercel deployments, and request bounds (`10–5,000` chars)
- `backend/schemas.py` — Strict Pydantic v2 models matching the Shared API Contract below (`AnalyzeRequest`, `AnalyzeResponse`, `RequirementItem`, `VagueTerm`, `ClarificationQuestion`, `DraftBrief`)
- `backend/extractor.py` — Gemini structured JSON extraction; reads `GEMINI_API_KEY` from the backend `.env`, retries once on provider or malformed-response errors, then uses deterministic extraction as a safe fallback. Deterministic extraction also runs when no API key is configured.
- `backend/verifier.py` — Exact-quote verification using case and whitespace normalization. Unverified `Confirmed` findings are downgraded to `Unclear`; `Missing` findings always have a null quote and `quote_verified: false`.
- `backend/missing_checklist.py` — Deterministic missing-decision checks for deadlines, budget/scope, content ownership, target users, acceptance criteria, and integrations. It also asks for a payment or SMS provider when those capabilities are requested without a named provider.
- `backend/requirements.txt` and `backend/.env.example` — Backend dependencies and environment variable template (`GEMINI_API_KEY`, `GEMINI_MODEL`, `ALLOWED_ORIGINS`)

**Status:** `GET /health` and `POST /api/analyze` run locally, and the frontend connects to the API. The fallback, quote verifier, checklist, schema, and request bounds have been smoke-checked. Gemini uses the configured API key and falls back to deterministic extraction when the key is missing or an upstream response fails.

---

### Phase 3 — Interactive Questions, Editable Brief & Warnings UI *(Done)*
**Owner:** Shambhavi Singh *(Interactive Brief & Export Engineer)*

**Completed deliverables (PR #2 — `winniexo/questions`):**
- `frontend/src/components/ClarificationQuestionsPanel.tsx` — Editable, prioritised (`High`, `Medium`, `Low`) client questions list with add/delete controls, inline client-answer drafts, and copy actions
- `frontend/src/components/ProjectBriefPanel.tsx` — Editable 8-section project brief & deliverables checklist (marks unresolved fields `To be confirmed`, lets users apply saved question answers into brief sections, toggle/add/edit/remove deliverables, and copy/download the brief)
- `frontend/src/components/IntelligenceWarningsPanel.tsx` — Displays `vague_terms` plus optional intelligence warning categories (`possible_assumptions`, `missing_dependencies`, `conflicting_requirements`) flagged for human review
- Updated `Header.tsx`, `FindingsListPane.tsx`, `RequestInputPanel.tsx`, `SpecBridgeWorkspace.tsx`, `samples.ts`, and `analysis.ts` to connect section navigation, `New Request` reset, and the extended optional contract fields

**Integration note:** The backend currently returns `vague_terms` plus base `brief` fields (`summary`, `confirmed_deliverables`, `open_decisions`). The extended `warnings` and 8-section `brief` fields are optional in TypeScript, so the live API works cleanly and defaults unpopulated sections to `0` / `To be confirmed` unless Phase 2/4 extends the backend response.

---

### Phase 4 — Vague-Term Rule Engine, Automated Testing & Deployment
**Owner:** Nishita Gupta *(Rule Engine, QA Automation & Release Engineer)*

**Your files:** `frontend/src/lib/vagueTerms.ts`, `frontend/src/components/VagueTermsPanel.tsx`, `tests/`, and deployment config *(TypeScript / Python / DevOps)*

**Technical deliverables:**
- `frontend/src/lib/vagueTerms.ts` — Deterministic rule-based vague-term engine (regex word-boundary matching with character offsets and duplicate handling) covering terms like `modern`, `simple`, `clean`, `user-friendly`, `fast`, `quickly`, `ASAP`, `scalable`, `flexible`, `affordable`, `premium`, and `seamless`, returning structured `{ term, explanation, count, category }[]`
- `frontend/src/components/VagueTermsPanel.tsx` — Interactive panel (or upgrade to the *Vague Wording Detected* card inside `IntelligenceWarningsPanel.tsx`) showing detected vague terms, occurrence count, why each term is risky, and a suggested concrete replacement; merges/deduplicates backend `data.vague_terms` with local rule matches
- `tests/sample_requests.json` & automated contract test script (`backend/tests/test_analyze.py` using `pytest` + `TestClient`, or `scripts/smoke_test.mjs`) testing **6–8 anonymised requests** plus edge cases (empty input, `<10` chars, `>5,000` chars, malformed AI response fallback, unverified-quote downgrade)
- **Deployment & release engineering:**
  - `backend/render.yaml` (or `Dockerfile` / verified start command) for Render deployment
  - Vercel project setup wired to Render via `NEXT_PUBLIC_API_URL` and CORS verification on the live URL
  - `docs/testing-and-disclosures.md` — Automated test run output, structured feedback notes from **3–5 test users**, architecture diagram/summary, and disclosure of all APIs, AI models, libraries, and AI-assisted tools used

**Done when:** `VagueTermsPanel` renders deterministic flags in the UI, the automated test suite passes against the live API, and the Vercel + Render URLs work end-to-end with zero console/CORS errors.

---

## File Ownership Map (Avoid Merge Conflicts)

| Area / File | Owner | Notes |
| --- | --- | --- |
| `frontend/src/components/Header.tsx`, `RequestInputPanel.tsx`, `OriginalRequestPane.tsx`, `FindingsListPane.tsx`, `WorkspaceStates.tsx` | Labhansh (Phase 1) & Shambhavi (Phase 3 polish) | Merged in `main` |
| `frontend/src/lib/analyzeClient.ts`, `samples.ts`, `frontend/src/types/analysis.ts` | Labhansh (Phase 1) & Shambhavi (Phase 3) | Change contract only with team agreement |
| `backend/*` (except `backend/tests/` & `render.yaml`) | Mohd. Nauman Ali (Phase 2) | Merged in PR #1 |
| `frontend/src/components/ClarificationQuestionsPanel.tsx`, `ProjectBriefPanel.tsx`, `IntelligenceWarningsPanel.tsx` | Shambhavi Singh (Phase 3) | Merged in PR #2 |
| `frontend/src/components/VagueTermsPanel.tsx`, `frontend/src/lib/vagueTerms.ts`, `tests/*`, `backend/tests/*`, `backend/render.yaml`, `docs/*` | Nishita Gupta (Phase 4) | Pending PR |
| `frontend/src/components/SpecBridgeWorkspace.tsx` | Shared mount point | Keep PR edits small |
| `frontend/src/components/IntegrationSlotsStrip.tsx` | Unused legacy slot | Safe to remove during cleanup |

---

## Shared API Contract (`POST /api/analyze`)

All four phases build against this exact schema:

```json
// Request
{
  "request_text": "Build a modern e-commerce website quickly with login, payments and an admin dashboard."
}

// Response
{
  "original_text": "Build a modern e-commerce website quickly with login, payments and an admin dashboard.",
  "items": [
    {
      "id": "req-1",
      "category": "feature",
      "label": "Login functionality",
      "status": "Confirmed",
      "quote": "with login",
      "quote_verified": true,
      "reason": "Explicitly stated in the request."
    },
    {
      "id": "req-2",
      "category": "design",
      "label": "Design style ('modern')",
      "status": "Unclear",
      "quote": "modern",
      "quote_verified": true,
      "reason": "No visual style or reference sites are provided."
    },
    {
      "id": "req-3",
      "category": "integration",
      "label": "Payment gateway provider",
      "status": "Missing",
      "quote": null,
      "quote_verified": false,
      "reason": "Payments are requested, but no provider is named."
    }
  ],
  "vague_terms": [
    { "term": "modern", "explanation": "Define style, brand guidelines, or reference websites." },
    { "term": "quickly", "explanation": "Specify a target launch date or timeline." }
  ],
  "questions": [
    {
      "id": "q-1",
      "priority": "High",
      "question": "Which payment provider should we use (e.g., Razorpay, Stripe)?",
      "related_item_id": "req-3"
    }
  ],
  "brief": {
    "summary": "To be confirmed",
    "confirmed_deliverables": ["E-commerce website", "Login functionality", "Payment functionality", "Admin dashboard"],
    "open_decisions": ["Design style ('modern')", "Target deadline ('quickly')", "Payment gateway provider"]
  }
}
```

---

## Quick Local Setup

Run the backend and frontend in separate terminals.

### Backend (Phase 2 — ready locally)
```bash
cd backend
python -m venv .venv
.venv/bin/pip install -r requirements.txt
test -f .env || cp .env.example .env
.venv/bin/uvicorn main:app --reload --port 8001
```

### Frontend
```bash
cd frontend
npm install
test -f .env.local || cp .env.example .env.local
```
Set `NEXT_PUBLIC_API_URL=http://localhost:8001` in `frontend/.env.local`, then run `npm run dev` and open the URL printed by Next.js. The backend allows local frontend origins on any port, so Next.js can use `3000`, `3001`, or another available port. Keep `backend/.env` out of version control. For deployment, set `NEXT_PUBLIC_API_URL` to the Render backend URL.

---

## Integration Checkpoints (Before 1 Jan, 10:00 AM IST)

1. **Build status:** Phases 1, 2, and 3 are merged into `main` and pass `typecheck`, `next build`, and Python syntax checks. Phase 4 (Nishita) is next.
2. **Pre-deploy checks:** Verify `GEMINI_MODEL` works with the live `GEMINI_API_KEY` (and confirm whether to populate optional `warnings` / extended `brief` fields on the backend); merge Phase 4 (`vagueTerms.ts` / automated tests / deployment config / `docs/testing-and-disclosures.md`).
3. **Deploy & Verify:** Deploy backend (Render) + frontend (Vercel) with `ALLOWED_ORIGINS` and `NEXT_PUBLIC_API_URL`, run automated tests + 3–5 quick user checks on the live link in an incognito window, fix any blockers.
4. **Submit:** Confirm every member has visible commits, verify links open without login/assistance, and submit https://forms.gle/2hFyNPk3v1SWsS3w9 before **1 Jan, 10:00 AM IST**.

---

## Out of Scope for Round 2 (Deferred to Round 3)

- User accounts, authentication, and database persistence (Supabase/PostgreSQL)
- Email/chat app integrations
- Two-agent review (client vs. developer AI critique)
- Option/scope comparison and version history
- Full interactive visual requirement map (React Flow — *Improvement 3*, planned for Round 3)

---

## Round 2 Judging Alignment (100 pts)

| Criterion | Points | Covered By |
| --- | --- | --- |
| Core workflow runs end to end | 30 | Phases 1, 2, 3 (paste → extract → label → questions → edit/export) |
| Technical depth and reliability | 25 | Phase 2 (Pydantic validation, retry, quote verifier) & Phase 4 (rule engine + automated tests) |
| Progress against the plan | 20 | All 4 phases match the Round 1 Core MVP scope |
| Three named improvements | 15 | **#1 Better proof** (Phase 2), **#2 Better questions** (Phase 3), **#3 Visual map** (Round 3 preview) |
| Usability so far | 10 | Phases 1 & 3 (split view, clear labels, interactive editing, copy/download, keyboard access) |

---

## Round 2 Submission Checklist

- [ ] Working live demo URL (judges can use it without assistance)
- [ ] Public or judge-accessible source-code repository
- [ ] Short architecture diagram / explanation of key technical decisions
- [ ] Disclosure of APIs, AI models, libraries, templates, and AI-assisted tools used
- [ ] Evidence of automated testing and user feedback (anonymised)
- [ ] Clear statement of each team member's contribution:

| Member | Phase Owned | Technical Contribution Summary |
| --- | --- | --- |
| Labhansh Vashisht | Phase 1 | Built Next.js input workspace, API contract/client, mock mode, sample presets, split-view proof highlighter, filterable findings UI, and loading/error states. |
| Mohd. Nauman Ali | Phase 2 | Built the FastAPI/Pydantic API, Gemini extraction with retry and fallback, exact-quote verifier, and deterministic missing-decision checklist in `backend/`. |
| Shambhavi Singh | Phase 3 | Built `ClarificationQuestionsPanel` (editable questions + client answer drafts), `ProjectBriefPanel` (8-section editable brief, checklist, apply-answer flow, copy/download), and `IntelligenceWarningsPanel`. |
| Nishita Gupta | Phase 4 | *To be filled after PR merge* (`vagueTerms.ts`, `VagueTermsPanel`, automated tests, Render/Vercel deploy, testing/disclosures doc) |
