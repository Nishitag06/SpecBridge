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
| Frontend | Next.js `15.5`, React 19, TypeScript, Tailwind CSS v4 | Phase 1 scaffolded in `frontend/` |
| Backend API | Python, FastAPI | Phase 2 to build in `backend/` |
| AI Extraction | Gemini API (structured JSON output) | Phase 2 |
| Schema Validation | Pydantic | Phase 2 |
| Rule Engine & Automated Tests | TypeScript + Python (`pytest` / smoke test script) | Phase 4 |
| Deployment | Vercel (frontend) + Render (backend) | Phase 4 |
| Storage | None required (stateless for Round 2) | — |

---

## Current Progress

| Phase | Owner | Technical Track | Status |
| --- | --- | --- | --- |
| **Phase 1** | Labhansh Vashisht | Frontend Core, Split-View UI & API Client | **Done** |
| **Phase 2** | Mohd. Nauman Ali | FastAPI Backend, Gemini Extraction & Proof Verification | Pending |
| **Phase 3** | Shambhavi Singh | Interactive Questions, Brief Builder & Export Engine (React/TS) | Pending |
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
- `frontend/src/components/IntegrationSlotsStrip.tsx` — Clean handoff hooks where Phases 3 and 4 mount their real components
- Verified with `npm --prefix frontend run typecheck` and `npm --prefix frontend run build`

---

### Phase 2 — FastAPI Backend, Gemini Extraction & Proof Verification
**Owner:** Mohd. Nauman Ali *(Backend & AI Verification Engineer)*

**Your folder:** `backend/` *(Python / FastAPI / Gemini / Pydantic)*

**Technical deliverables:**
- `backend/main.py` — FastAPI app with `GET /health` and `POST /api/analyze`, CORS configured for local dev + Vercel URL, and request size validation (`10–5,000` chars)
- `backend/schemas.py` — Strict Pydantic v2 models matching the Shared API Contract below (`AnalyzeRequest`, `AnalyzeResponse`, `RequirementItem`, `VagueTerm`, `ClarificationQuestion`, `DraftBrief`)
- `backend/extractor.py` — Gemini API integration (API key read from `.env` on server only) with prompt instructions to extract deliverables, features, constraints, dates, and responsibilities without inventing facts; include 1 retry + clean HTTP error fallback if AI returns malformed JSON
- `backend/verifier.py` — **Exact-quote verification algorithm** (whitespace/case normalization + substring/span match): if a `Confirmed` or `Unclear` quote does not appear in `original_text`, set `quote_verified = false` and downgrade `Confirmed` → `Unclear` (never ship an unverified fact)
- `backend/missing_checklist.py` — Deterministic checklist engine that checks for absent key decisions (deadline, budget/scope limits, content owner, target users, acceptance criteria, third-party integrations) and appends them strictly as `Missing`
- `backend/requirements.txt` & `backend/.env.example` — Reproducible dependencies and env template (`GEMINI_API_KEY`, `ALLOWED_ORIGINS`)

**Done when:** `POST /api/analyze` runs locally and returns verified, schema-valid JSON for all 3 sample requests and custom pasted text, and setting `NEXT_PUBLIC_API_URL` in `frontend/.env.local` connects end-to-end.

---

### Phase 3 — Interactive Questions, Editable Brief & Export Engine
**Owner:** Shambhavi Singh *(Interactive Brief & Export Engineer)*

**Your files:** New components in `frontend/src/components/` + helper in `frontend/src/lib/` *(React / TypeScript)*

**Technical deliverables:**
- `frontend/src/components/QuestionsPanel.tsx` — Interactive client questions module powered by `data.questions`:
  - Priority badges (`High`, `Medium`, `Low`) and sort/filter by priority
  - Inline edit, add new question, delete, and checkbox toggle to include/exclude
  - Click a question's linked `related_item_id` to highlight the matching finding in Phase 1's split view
  - One-click **Copy selected questions** button with copied confirmation state
- `frontend/src/components/BriefBuilderPanel.tsx` — Editable project brief & deliverables checklist powered by `data.items` and `data.brief`:
  - Build checklist strictly from `Confirmed` items; render every `Unclear` / `Missing` field explicitly as **`To be confirmed`**
  - Human-oversight controls: edit an item's wording, delete an item, or manually re-label status (`Confirmed` ↔ `Unclear` ↔ `Missing`) with live brief recalculation (lift editable `items` state cleanly in `SpecBridgeWorkspace.tsx`)
  - Editable brief summary & acceptance notes field
- `frontend/src/lib/exportBrief.ts` — Pure TypeScript serializer generating clean Markdown (`.md`) and plain-text (`.txt`) output for **Copy brief** and **Download file** (`Blob` + object URL)
- Replace the Phase 3 cards inside `IntegrationSlotsStrip.tsx` (or mount right below the split view in `SpecBridgeWorkspace.tsx`)

**Done when:** Users can edit/re-label findings, tweak client questions, see the brief update live (with unresolved fields marked `To be confirmed`), and copy or download both `.md` and `.txt` outputs cleanly.

---

### Phase 4 — Vague-Term Rule Engine, Automated Testing & Deployment
**Owner:** Nishita Gupta *(Rule Engine, QA Automation & Release Engineer)*

**Your files:** `frontend/src/lib/vagueTerms.ts`, `frontend/src/components/VagueTermsPanel.tsx`, `tests/`, and deployment config *(TypeScript / Python / DevOps)*

**Technical deliverables:**
- `frontend/src/lib/vagueTerms.ts` — Deterministic rule-based vague-term engine (regex word-boundary matching with character offsets and duplicate handling) covering terms like `modern`, `simple`, `clean`, `user-friendly`, `fast`, `quickly`, `ASAP`, `scalable`, `flexible`, `affordable`, `premium`, and `seamless`, returning structured `{ term, explanation, count, category }[]`
- `frontend/src/components/VagueTermsPanel.tsx` — Interactive panel replacing the Phase 4 slot in `IntegrationSlotsStrip.tsx` showing detected vague terms, occurrence count, why each term is risky, and a suggested concrete replacement; merges/deduplicates backend `data.vague_terms` with local rule matches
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
| `frontend/src/components/Header.tsx`, `RequestInputPanel.tsx`, `OriginalRequestPane.tsx`, `FindingsListPane.tsx`, `WorkspaceStates.tsx` | Labhansh (Phase 1) | Already built |
| `frontend/src/lib/analyzeClient.ts`, `samples.ts`, `frontend/src/types/analysis.ts` | Labhansh (Phase 1) | Change contract only with team agreement |
| `backend/*` (except `backend/tests/` & `render.yaml`) | Mohd. Nauman Ali (Phase 2) | New folder |
| `frontend/src/components/QuestionsPanel.tsx`, `BriefBuilderPanel.tsx`, `frontend/src/lib/exportBrief.ts` | Shambhavi Singh (Phase 3) | New files |
| `frontend/src/components/VagueTermsPanel.tsx`, `frontend/src/lib/vagueTerms.ts`, `tests/*`, `backend/tests/*`, `backend/render.yaml`, `docs/*` | Nishita Gupta (Phase 4) | New files |
| `frontend/src/components/SpecBridgeWorkspace.tsx` & `IntegrationSlotsStrip.tsx` | Shared mount point | Keep PR edits small when mounting Phases 3 & 4 |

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

### Frontend (ready now — runs in local mock mode until Phase 2 connects)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:3000`.

### Connect Phase 2 Backend (once ready)
```bash
cp frontend/.env.example frontend/.env.local
# Set NEXT_PUBLIC_API_URL=http://localhost:8000 (or the deployed Render URL)
```

---

## Integration Checkpoints (Before 1 Jan, 10:00 AM IST)

1. **Parallel Build (Now):** Nauman builds `backend/`, Shambhavi builds Questions/Brief/Export in `frontend/` (using existing mock data), and Nishita builds `vagueTerms.ts` + `VagueTermsPanel.tsx` + automated test suite.
2. **Wire Everything Together:** Mount `QuestionsPanel`, `BriefBuilderPanel`, and `VagueTermsPanel` into `SpecBridgeWorkspace.tsx`; set `NEXT_PUBLIC_API_URL` to the live FastAPI server.
3. **Deploy & Verify:** Deploy backend (Render) + frontend (Vercel), run Nishita's automated tests + 3–5 quick user checks on the live link, fix any blockers.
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
| Mohd. Nauman Ali | Phase 2 | *To be filled after PR merge* (`backend/`: FastAPI, Pydantic, Gemini, verifier, missing checklist) |
| Shambhavi Singh | Phase 3 | *To be filled after PR merge* (`QuestionsPanel`, `BriefBuilderPanel`, `exportBrief.ts`) |
| Nishita Gupta | Phase 4 | *To be filled after PR merge* (`vagueTerms.ts`, `VagueTermsPanel`, automated tests, Render/Vercel deploy) |
# SpecBridge
