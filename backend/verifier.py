"""Proof checks for quoted findings."""
from __future__ import annotations

import re
from typing import Iterable

try:
    from .schemas import RequirementItem
except ImportError:  # supports `uvicorn main:app` from backend/
    from schemas import RequirementItem


def normalize_for_match(value: str) -> str:
    """Normalize case and whitespace while preserving punctuation and words."""
    return re.sub(r"\s+", " ", value).strip().casefold()


def quote_is_present(original_text: str, quote: str | None) -> bool:
    if not quote or not quote.strip():
        return False
    return normalize_for_match(quote) in normalize_for_match(original_text)


def verify_items(original_text: str, items: Iterable[RequirementItem]) -> list[RequirementItem]:
    verified: list[RequirementItem] = []
    for item in items:
        if item.status == "Missing":
            verified.append(item.model_copy(update={"quote": None, "quote_verified": False}))
            continue

        valid = quote_is_present(original_text, item.quote)
        status = item.status
        reason = item.reason
        if not valid and status == "Confirmed":
            status = "Unclear"
            reason = f"Quote could not be verified against the request. {reason}".strip()
        verified.append(item.model_copy(update={"status": status, "quote_verified": valid, "reason": reason}))
    return verified
