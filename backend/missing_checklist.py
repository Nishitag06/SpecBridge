"""Deterministic questions for project decisions absent from the request."""
from __future__ import annotations

import re

try:
    from .schemas import ClarificationQuestion, RequirementItem
except ImportError:  # supports `uvicorn main:app` from backend/
    from schemas import ClarificationQuestion, RequirementItem


CHECKS = [
    {
        "category": "timeline", "label": "Exact delivery deadline",
        "reason": "No specific delivery date or timeline is stated.",
        "question": "What is the target launch date or milestone schedule?", "priority": "High",
        "present": re.compile(r"\b(deadline|timeline|launch|deliver(?:y|ed)?|by\s+\w+|\d{1,2}[-/]\d{1,2}|20\d{2})\b", re.I),
    },
    {
        "category": "constraint", "label": "Budget and scope limits",
        "reason": "No budget range or scope limit is stated.",
        "question": "Do you have a target budget range or scope limit?", "priority": "High",
        "present": re.compile(r"\b(budget|cost|price|pricing|scope|out of scope|₹|\$|usd|inr)\b", re.I),
    },
    {
        "category": "content", "label": "Content and asset ownership",
        "reason": "The request does not say who will provide content and project assets.",
        "question": "Who will provide the final copy, images, and brand assets?", "priority": "Medium",
        "present": re.compile(r"\b(we (?:will|can) provide|client will provide|provided by|content owner|who provides)\b", re.I),
    },
    {
        "category": "other", "label": "Target users",
        "reason": "The intended users or audience are not identified.",
        "question": "Who are the primary users of this project?", "priority": "Medium",
        "present": re.compile(r"\b(for (?:our|the|patients?|customers?|students?|staff|team|employees?)|target (?:users?|audience)|intended users?)\b", re.I),
    },
    {
        "category": "constraint", "label": "Acceptance criteria",
        "reason": "No acceptance criteria or definition of done is stated.",
        "question": "How will you decide that the project is complete and successful?", "priority": "Medium",
        "present": re.compile(r"\b(acceptance|success criteria|definition of done|sign[- ]off|kpi|test(?:ing)? criteria)\b", re.I),
    },
    {
        "category": "integration", "label": "Third-party integrations",
        "reason": "No third-party services or integration requirements are identified.",
        "question": "Are any third-party services or integrations required?", "priority": "Low",
        "present": re.compile(r"\b(api|integrat(?:e|ion)|stripe|razorpay|paypal|sms|email|payment gateway|payments?|google maps|oauth|webhook)\b", re.I),
    },
]


def append_missing_checks(text: str, items: list[RequirementItem], questions: list[ClarificationQuestion]) -> tuple[list[RequirementItem], list[ClarificationQuestion]]:
    result_items = list(items)
    result_questions = list(questions)
    next_item = 1
    while any(item.id == f"req-m{next_item}" for item in result_items):
        next_item += 1
    next_question = 1
    while any(question.id == f"q-m{next_question}" for question in result_questions):
        next_question += 1

    for check in CHECKS:
        already_covered = any(
            item.label.casefold() == check["label"].casefold()
            or (item.category == check["category"] and item.status == "Missing" and any(word in item.label.casefold() for word in check["label"].casefold().split()[:2]))
            for item in result_items
        )
        if check["present"].search(text) or already_covered:
            continue
        item_id = f"req-m{next_item}"
        next_item += 1
        result_items.append(RequirementItem(
            id=item_id, category=check["category"], label=check["label"], status="Missing",
            quote=None, quote_verified=False, reason=check["reason"],
        ))
        result_questions.append(ClarificationQuestion(
            id=f"q-m{next_question}", priority=check["priority"], question=check["question"], related_item_id=item_id,
        ))
        next_question += 1

    # Mentioning a capability such as payments or SMS does not identify its provider.
    provider_checks = [
        {
            "trigger": re.compile(r"\b(payments?|checkout|payment gateway)\b", re.I),
            "provider": re.compile(r"\b(razorpay|stripe|paypal|adyen|square)\b", re.I),
            "category": "integration", "label": "Payment gateway provider",
            "reason": "Payments are requested, but no gateway provider is named.",
            "question": "Which payment gateway should we integrate?", "priority": "High",
        },
        {
            "trigger": re.compile(r"\b(sms|text message|text messages)\b", re.I),
            "provider": re.compile(r"\b(twilio|msg91|textlocal|vonage|sinch)\b", re.I),
            "category": "integration", "label": "SMS provider",
            "reason": "SMS messaging is requested, but no SMS provider is named.",
            "question": "Which SMS provider should we use?", "priority": "High",
        },
    ]
    for check in provider_checks:
        if not check["trigger"].search(text) or check["provider"].search(text):
            continue
        if any(item.label.casefold() == check["label"].casefold() for item in result_items):
            continue
        item_id = f"req-m{next_item}"
        next_item += 1
        result_items.append(RequirementItem(
            id=item_id, category=check["category"], label=check["label"], status="Missing",
            quote=None, quote_verified=False, reason=check["reason"],
        ))
        result_questions.append(ClarificationQuestion(
            id=f"q-m{next_question}", priority=check["priority"], question=check["question"], related_item_id=item_id,
        ))
        next_question += 1
    return result_items, result_questions
