"""Pydantic models for the shared SpecBridge API contract."""
from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

RequirementStatus = Literal["Confirmed", "Unclear", "Missing"]
QuestionPriority = Literal["High", "Medium", "Low"]


class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)


class AnalyzeRequest(StrictModel):
    request_text: str = Field(min_length=10, max_length=5000)

    @field_validator("request_text")
    @classmethod
    def request_must_not_be_blank(cls, value: str) -> str:
        if len(value.strip()) < 10:
            raise ValueError("request_text must contain at least 10 non-whitespace characters")
        return value.strip()


class RequirementItem(StrictModel):
    id: str
    category: str
    label: str
    status: RequirementStatus
    quote: str | None
    quote_verified: bool
    reason: str


class VagueTerm(StrictModel):
    term: str
    explanation: str


class ClarificationQuestion(StrictModel):
    id: str
    priority: QuestionPriority
    question: str
    related_item_id: str | None


class DraftBrief(StrictModel):
    summary: str
    confirmed_deliverables: list[str]
    open_decisions: list[str]


class AnalyzeResponse(StrictModel):
    original_text: str
    items: list[RequirementItem]
    vague_terms: list[VagueTerm]
    questions: list[ClarificationQuestion]
    brief: DraftBrief
