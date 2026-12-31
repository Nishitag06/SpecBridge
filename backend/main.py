"""SpecBridge Phase 2 API."""
from __future__ import annotations

import logging
import os
from pathlib import Path

from dotenv import load_dotenv

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from starlette.concurrency import run_in_threadpool

try:
    from .extractor import extract_request
    from .missing_checklist import append_missing_checks
    from .schemas import AnalyzeRequest, AnalyzeResponse, DraftBrief
    from .verifier import verify_items
except ImportError:  # supports `uvicorn main:app` from backend/
    from extractor import extract_request
    from missing_checklist import append_missing_checks
    from schemas import AnalyzeRequest, AnalyzeResponse, DraftBrief
    from verifier import verify_items

load_dotenv(Path(__file__).with_name(".env"), override=False)
logging.basicConfig(level=os.getenv("LOG_LEVEL", "INFO"))


def _allowed_origins() -> list[str]:
    configured = os.getenv("ALLOWED_ORIGINS", "")
    origins = [origin.strip().rstrip("/") for origin in configured.split(",") if origin.strip()]
    return list(dict.fromkeys(["http://localhost:3000", "http://127.0.0.1:3000", *origins]))


app = FastAPI(
    title="SpecBridge API",
    description="Proof-first project request analysis API.",
    version="0.1.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=_allowed_origins(),
    allow_origin_regex=r"^(?:https?://(?:localhost|127\.0\.0\.1)(?::\d+)?|https://[a-zA-Z0-9-]+\.vercel\.app)$",
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/analyze", response_model=AnalyzeResponse)
async def analyze(request: AnalyzeRequest) -> AnalyzeResponse:
    """Extract findings, prove their quotes, and append deterministic gaps."""
    try:
        extracted = await run_in_threadpool(extract_request, request.request_text)
        items = verify_items(request.request_text, extracted.items)
        items, questions = append_missing_checks(request.request_text, items, extracted.questions)
        # Keep ids deterministic and ensure every open decision appears in the brief.
        confirmed = [item.label for item in items if item.status == "Confirmed"]
        open_decisions = [item.label for item in items if item.status != "Confirmed"]
        summary = "To be confirmed"
        if confirmed:
            summary = f"Draft brief based on {len(confirmed)} explicitly confirmed requirement(s)."
        return AnalyzeResponse(
            original_text=request.request_text,
            items=items,
            vague_terms=extracted.vague_terms,
            questions=questions,
            brief=DraftBrief(
                summary=summary,
                confirmed_deliverables=confirmed,
                open_decisions=open_decisions,
            ),
        )
    except Exception as exc:
        logging.getLogger(__name__).exception("Analysis failed")
        raise HTTPException(status_code=500, detail="Analysis failed safely. Please retry the request.") from exc
