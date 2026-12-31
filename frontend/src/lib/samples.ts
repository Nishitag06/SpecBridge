import type { AnalyzeResponse } from "@/types/analysis";

export interface SamplePreset {
  id: string;
  title: string;
  subtitle: string;
  text: string;
  mockResponse: AnalyzeResponse;
}

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: "ecommerce",
    title: "E-commerce website",
    subtitle: "Vague design & deadline, missing gateway",
    text: "Build a modern e-commerce website quickly with login, payments and an admin dashboard.",
    mockResponse: {
      original_text:
        "Build a modern e-commerce website quickly with login, payments and an admin dashboard.",
      items: [
        {
          id: "req-1",
          category: "deliverable",
          label: "Online shopping (e-commerce) website",
          status: "Confirmed",
          quote: "e-commerce website",
          quote_verified: true,
          reason: "Explicitly named as the core deliverable.",
        },
        {
          id: "req-2",
          category: "feature",
          label: "User login functionality",
          status: "Confirmed",
          quote: "with login",
          quote_verified: true,
          reason: "Explicitly requested; auth method still needs confirming later.",
        },
        {
          id: "req-3",
          category: "feature",
          label: "Payment functionality",
          status: "Confirmed",
          quote: "payments",
          quote_verified: true,
          reason: "Explicitly stated as a required capability.",
        },
        {
          id: "req-4",
          category: "feature",
          label: "Admin dashboard",
          status: "Confirmed",
          quote: "admin dashboard",
          quote_verified: true,
          reason: "Explicitly requested in the project message.",
        },
        {
          id: "req-5",
          category: "design",
          label: "Design style ('modern')",
          status: "Unclear",
          quote: "modern",
          quote_verified: true,
          reason: "Subjective term with no brand guidelines or reference websites.",
        },
        {
          id: "req-6",
          category: "timeline",
          label: "Delivery timeline ('quickly')",
          status: "Unclear",
          quote: "quickly",
          quote_verified: true,
          reason: "No target launch date, milestone, or number of weeks is given.",
        },
        {
          id: "req-7",
          category: "integration",
          label: "Payment service/provider",
          status: "Missing",
          quote: null,
          quote_verified: false,
          reason: "Payments are requested, but no provider (e.g., Stripe, Razorpay, PayPal) is named.",
        },
        {
          id: "req-8",
          category: "deliverable",
          label: "Number of pages",
          status: "Missing",
          quote: null,
          quote_verified: false,
          reason: "Page count and sitemap (e.g., Home, Catalog, Product, Cart, Checkout, Account) are not specified.",
        },
        {
          id: "req-9",
          category: "responsibility",
          label: "Content responsibilities",
          status: "Missing",
          quote: null,
          quote_verified: false,
          reason: "The request does not state who supplies product photos, pricing, and written descriptions.",
        },
        {
          id: "req-10",
          category: "feature",
          label: "Specific admin dashboard permissions",
          status: "Missing",
          quote: null,
          quote_verified: false,
          reason: "Admin capabilities (orders, inventory, refunds, user management, analytics) are not defined.",
        },
        {
          id: "req-11",
          category: "constraint",
          label: "Definition of completion",
          status: "Missing",
          quote: null,
          quote_verified: false,
          reason: "No acceptance criteria, testing sign-off, or launch checklist is mentioned.",
        },
      ],
      vague_terms: [
        {
          term: "modern",
          explanation: "Define visual style, brand colors, or 2–3 reference websites.",
        },
        {
          term: "quickly",
          explanation: "Replace with a concrete launch date or sprint timeline.",
        },
      ],
      warnings: {
        possible_assumptions: [
          "Assuming standard email/password login (social login or SSO was not requested).",
          "Assuming a single currency and standard checkout flow without subscriptions.",
          "Assuming the client will provide product catalog data and images.",
        ],
        missing_dependencies: [
          "Payment gateway account credentials and supported currencies.",
          "Domain, hosting environment, and SSL/deployment ownership.",
          "Product catalog data, tax rules, and shipping methods.",
        ],
        conflicting_requirements: [
          "'Quickly' delivery expectation vs. full e-commerce scope (login + payments + admin dashboard) — timeline may require phased MVP delivery.",
        ],
      },
      questions: [
        {
          id: "q-1",
          priority: "High",
          question: "When do you need the website delivered?",
          related_item_id: "req-6",
        },
        {
          id: "q-2",
          priority: "High",
          question: "Which payment service should we integrate?",
          related_item_id: "req-7",
        },
        {
          id: "q-3",
          priority: "Medium",
          question: "Which websites represent the design style you want?",
          related_item_id: "req-5",
        },
        {
          id: "q-4",
          priority: "Medium",
          question: "What actions should administrators be able to perform?",
          related_item_id: "req-10",
        },
        {
          id: "q-5",
          priority: "Low",
          question: "How many pages are required?",
          related_item_id: "req-8",
        },
      ],
      brief: {
        summary: "To be confirmed",
        project_overview:
          "Build an e-commerce website with user login, payment functionality, and an admin dashboard. Design direction and delivery timeline are To be confirmed.",
        confirmed_scope: [
          "E-commerce website",
          "User login functionality",
          "Payment functionality",
          "Admin dashboard",
        ],
        confirmed_deliverables: [
          "E-commerce website",
          "User login functionality",
          "Payment functionality",
          "Admin dashboard",
        ],
        functional_requirements: [
          "Customer login system (exact auth methods: To be confirmed)",
          "Payment processing integration (provider: To be confirmed)",
          "Admin dashboard (specific permissions: To be confirmed)",
        ],
        constraints: "To be confirmed",
        timeline: "To be confirmed (client requested 'quickly')",
        responsibilities: "To be confirmed (content & product data ownership undefined)",
        definition_of_done: "To be confirmed",
        open_decisions: [
          "Design style ('modern')",
          "Delivery timeline ('quickly')",
          "Payment service/provider",
          "Number of pages",
          "Content responsibilities",
          "Specific admin dashboard permissions",
          "Definition of completion",
        ],
        deliverables_checklist: [
          { id: "del-1", label: "E-commerce website storefront", checked: false, confirmed: true },
          { id: "del-2", label: "User login & authentication module", checked: false, confirmed: true },
          { id: "del-3", label: "Payment integration (provider: To be confirmed)", checked: false, confirmed: true },
          { id: "del-4", label: "Admin dashboard (permissions: To be confirmed)", checked: false, confirmed: true },
          { id: "del-5", label: "Final page list & content sign-off (To be confirmed)", checked: false, confirmed: false },
        ],
      },
    },
  },
  {
    id: "portfolio",
    title: "Studio portfolio redesign",
    subtitle: "Clear page count, vague tone & missing assets",
    text: "Need a clean 5-page portfolio site for our architecture studio with a contact form and mobile support. We want it live before next month's expo, and it should feel simple and premium.",
    mockResponse: {
      original_text:
        "Need a clean 5-page portfolio site for our architecture studio with a contact form and mobile support. We want it live before next month's expo, and it should feel simple and premium.",
      items: [
        {
          id: "req-1",
          category: "deliverable",
          label: "5-page architecture studio portfolio website",
          status: "Confirmed",
          quote: "5-page portfolio site for our architecture studio",
          quote_verified: true,
          reason: "Page count and audience/domain are explicitly stated.",
        },
        {
          id: "req-2",
          category: "feature",
          label: "Contact form",
          status: "Confirmed",
          quote: "contact form",
          quote_verified: true,
          reason: "Explicitly included as a required feature.",
        },
        {
          id: "req-3",
          category: "constraint",
          label: "Mobile responsiveness",
          status: "Confirmed",
          quote: "mobile support",
          quote_verified: true,
          reason: "Explicitly requested device support.",
        },
        {
          id: "req-4",
          category: "timeline",
          label: "Deadline relative to expo",
          status: "Unclear",
          quote: "before next month's expo",
          quote_verified: true,
          reason: "References an event without specifying the exact calendar date.",
        },
        {
          id: "req-5",
          category: "design",
          label: "Visual direction ('clean', 'simple and premium')",
          status: "Unclear",
          quote: "simple and premium",
          quote_verified: true,
          reason: "Subjective aesthetic words without references, typography, or layout examples.",
        },
        {
          id: "req-6",
          category: "deliverable",
          label: "Exact list of the 5 pages",
          status: "Missing",
          quote: null,
          quote_verified: false,
          reason: "Page count is confirmed (5), but the page names and hierarchy are not listed.",
        },
        {
          id: "req-7",
          category: "content",
          label: "Project photos, bios & copy ownership",
          status: "Missing",
          quote: null,
          quote_verified: false,
          reason: "Does not specify whether the studio supplies final copy and high-res photography.",
        },
        {
          id: "req-8",
          category: "integration",
          label: "Contact form destination & hosting",
          status: "Missing",
          quote: null,
          quote_verified: false,
          reason: "Email recipient, spam protection, and domain/hosting ownership are unspecified.",
        },
      ],
      vague_terms: [
        {
          term: "clean",
          explanation: "Clarify preferred whitespace, grid style, and visual density.",
        },
        {
          term: "simple",
          explanation: "Confirm navigation depth and whether animations should be minimal.",
        },
        {
          term: "premium",
          explanation: "Share reference portfolios that represent the intended tone.",
        },
      ],
      questions: [
        {
          id: "q-1",
          priority: "High",
          question: "Which 5 pages should be included (e.g., Home, Work, About, Services, Contact)?",
          related_item_id: "req-6",
        },
        {
          id: "q-2",
          priority: "High",
          question: "What is the exact date of next month's expo so we can work backward?",
          related_item_id: "req-4",
        },
        {
          id: "q-3",
          priority: "Medium",
          question: "Will your studio provide final project photography and written copy?",
          related_item_id: "req-7",
        },
        {
          id: "q-4",
          priority: "Low",
          question: "Where should contact form submissions be delivered?",
          related_item_id: "req-8",
        },
      ],
      brief: {
        summary: "To be confirmed",
        confirmed_deliverables: [
          "5-page architecture studio portfolio website",
          "Contact form",
          "Mobile responsiveness",
        ],
        open_decisions: [
          "Exact list of the 5 pages",
          "Deadline relative to expo",
          "Visual direction ('clean', 'simple and premium')",
          "Project photos, bios & copy ownership",
          "Contact form destination & hosting",
        ],
      },
    },
  },
  {
    id: "booking-app",
    title: "Clinic booking MVP",
    subtitle: "Concrete features, missing compliance & roles",
    text: "Create a user-friendly appointment booking web app for our dental clinic by 15 February. Patients should pick a dentist and time slot, and staff need a daily schedule view. Send SMS reminders ASAP once booked.",
    mockResponse: {
      original_text:
        "Create a user-friendly appointment booking web app for our dental clinic by 15 February. Patients should pick a dentist and time slot, and staff need a daily schedule view. Send SMS reminders ASAP once booked.",
      items: [
        {
          id: "req-1",
          category: "deliverable",
          label: "Dental clinic appointment booking web app",
          status: "Confirmed",
          quote: "appointment booking web app for our dental clinic",
          quote_verified: true,
          reason: "Deliverable type and business domain are clearly specified.",
        },
        {
          id: "req-2",
          category: "timeline",
          label: "Target deadline: 15 February",
          status: "Confirmed",
          quote: "by 15 February",
          quote_verified: true,
          reason: "Concrete calendar date is stated (year to double-check in kickoff).",
        },
        {
          id: "req-3",
          category: "feature",
          label: "Dentist and time-slot selection",
          status: "Confirmed",
          quote: "pick a dentist and time slot",
          quote_verified: true,
          reason: "Core patient booking flow is explicitly described.",
        },
        {
          id: "req-4",
          category: "feature",
          label: "Staff daily schedule view",
          status: "Confirmed",
          quote: "staff need a daily schedule view",
          quote_verified: true,
          reason: "Explicitly stated staff workflow requirement.",
        },
        {
          id: "req-5",
          category: "feature",
          label: "SMS booking reminders",
          status: "Unclear",
          quote: "Send SMS reminders ASAP once booked",
          quote_verified: true,
          reason: "'ASAP' does not define exact send timing, retry rules, or cancellation updates.",
        },
        {
          id: "req-6",
          category: "design",
          label: "Usability expectation ('user-friendly')",
          status: "Unclear",
          quote: "user-friendly",
          quote_verified: true,
          reason: "No target accessibility level, language support, or reference UX specified.",
        },
        {
          id: "req-7",
          category: "integration",
          label: "SMS provider & messaging budget",
          status: "Missing",
          quote: null,
          quote_verified: false,
          reason: "No SMS gateway (e.g., Twilio, MSG91) or sender ID is chosen.",
        },
        {
          id: "req-8",
          category: "constraint",
          label: "Patient data privacy & cancellation policy",
          status: "Missing",
          quote: null,
          quote_verified: false,
          reason: "Medical contact data handling, retention, and reschedule/cancel rules are omitted.",
        },
      ],
      vague_terms: [
        {
          term: "user-friendly",
          explanation: "Define target audience (e.g., mobile-first, older patients, accessibility goals).",
        },
        {
          term: "ASAP",
          explanation: "Specify whether reminders fire instantly after confirmation and/or 24h before visit.",
        },
      ],
      questions: [
        {
          id: "q-1",
          priority: "High",
          question: "Which SMS service should we use, and do you already have an account/sender ID?",
          related_item_id: "req-7",
        },
        {
          id: "q-2",
          priority: "High",
          question: "Should patients be able to cancel or reschedule appointments online?",
          related_item_id: "req-8",
        },
        {
          id: "q-3",
          priority: "Medium",
          question: "Does 'ASAP' mean immediately on booking, plus another reminder before the slot?",
          related_item_id: "req-5",
        },
        {
          id: "q-4",
          priority: "Medium",
          question: "Are there any privacy or data-retention rules we must follow for patient contact info?",
          related_item_id: "req-8",
        },
      ],
      brief: {
        summary: "To be confirmed",
        confirmed_deliverables: [
          "Dental clinic appointment booking web app",
          "Target deadline: 15 February",
          "Dentist and time-slot selection",
          "Staff daily schedule view",
        ],
        open_decisions: [
          "SMS booking reminders timing ('ASAP')",
          "Usability expectation ('user-friendly')",
          "SMS provider & messaging budget",
          "Patient data privacy & cancellation policy",
        ],
      },
    },
  },
];

/**
 * Lightweight deterministic fallback for custom pasted text when the Phase 2
 * FastAPI backend is not connected yet. Strictly obeys SpecBridge's Core Rule:
 * never invents requirements; only extracts verifiable snippets and lists
 * open baseline checklist items as Missing.
 */
export function buildCustomMockResponse(rawText: string): AnalyzeResponse {
  const cleaned = rawText.trim();
  const normalized = cleaned.toLowerCase();

  const matchingPreset = SAMPLE_PRESETS.find(
    (preset) => preset.text.trim().toLowerCase() === normalized
  );
  if (matchingPreset) {
    return {
      ...matchingPreset.mockResponse,
      original_text: cleaned,
    };
  }

  const vagueCatalog: Array<{ term: string; explanation: string }> = [
    { term: "modern", explanation: "Define visual style, brand colors, or reference websites." },
    { term: "simple", explanation: "Clarify which features stay in v1 versus later." },
    { term: "clean", explanation: "Describe layout preferences or share visual examples." },
    { term: "user-friendly", explanation: "Specify target users and accessibility expectations." },
    { term: "quickly", explanation: "Replace with a concrete delivery date or timeline." },
    { term: "fast", explanation: "Specify performance or delivery speed targets." },
    { term: "asap", explanation: "Provide an exact deadline or urgency window." },
    { term: "scalable", explanation: "Estimate expected traffic, users, or data volume." },
  ];

  const foundVague = vagueCatalog.filter(({ term }) =>
    new RegExp(`\\b${term.replace("-", "\\-")}\\b`, "i").test(cleaned)
  );

  // Split into sentence-like clauses to quote verbatim as Confirmed/Unclear previews
  const clauses = cleaned
    .split(/[.!?\n;]+/)
    .map((part) => part.trim())
    .filter((part) => part.length >= 6)
    .slice(0, 5);

  const items: AnalyzeResponse["items"] = [];

  clauses.forEach((clause, index) => {
    const matchedVague = foundVague.find(({ term }) =>
      new RegExp(`\\b${term.replace("-", "\\-")}\\b`, "i").test(clause)
    );
    items.push({
      id: `req-${index + 1}`,
      category: matchedVague ? "design" : index === 0 ? "deliverable" : "feature",
      label:
        clause.length > 68 ? `${clause.slice(0, 65).trimEnd()}…` : clause,
      status: matchedVague ? "Unclear" : "Confirmed",
      quote: clause,
      quote_verified: cleaned.includes(clause),
      reason: matchedVague
        ? `Contains vague wording ('${matchedVague.term}') — preview mode. Connect Phase 2 backend for deep AI extraction.`
        : "Quoted verbatim from your pasted request (local preview mode — connect Phase 2 backend for full AI parsing).",
    });
  });

  // Always surface standard open decisions in preview mode unless plainly present
  const baselineMissing: Array<{
    test: RegExp;
    category: string;
    label: string;
    reason: string;
    question: string;
  }> = [
    {
      test: /\b(\d{1,2}\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)|202\d-\d{2}-\d{2}|deadline|by\s+\w+\s+\d{1,2})\b/i,
      category: "timeline",
      label: "Exact delivery deadline",
      reason: "No specific calendar date was detected in the request.",
      question: "What is your target launch date or milestone schedule?",
    },
    {
      test: /\b(budget|\$|₹|usd|inr|cost|price|pricing)\b/i,
      category: "constraint",
      label: "Budget range",
      reason: "No budget expectation or cost ceiling is stated.",
      question: "Do you have a target budget range for this project?",
    },
    {
      test: /\b(content|copy|photos|images|logo|assets)\b/i,
      category: "content",
      label: "Content & asset ownership",
      reason: "The message does not state who supplies text, images, or brand assets.",
      question: "Who will provide the final copy, images, and brand assets?",
    },
    {
      test: /\b(done|acceptance|success criteria|sign[- ]off|kpi)\b/i,
      category: "constraint",
      label: "Definition of done",
      reason: "No acceptance criteria or sign-off standard is mentioned.",
      question: "How will we confirm the project is complete and ready to hand over?",
    },
  ];

  const questions: AnalyzeResponse["questions"] = [];

  baselineMissing.forEach((check, idx) => {
    if (!check.test.test(cleaned)) {
      const id = `req-m-${idx + 1}`;
      items.push({
        id,
        category: check.category,
        label: check.label,
        status: "Missing",
        quote: null,
        quote_verified: false,
        reason: check.reason,
      });
      questions.push({
        id: `q-${questions.length + 1}`,
        priority: idx < 2 ? "High" : "Medium",
        question: check.question,
        related_item_id: id,
      });
    }
  });

  foundVague.forEach((vt) => {
    questions.push({
      id: `q-${questions.length + 1}`,
      priority: "Medium",
      question: `Can you clarify what you mean by '${vt.term}'? ${vt.explanation}`,
      related_item_id: null,
    });
  });

  const confirmedItems = items.filter((i) => i.status === "Confirmed");
  const openItems = items.filter((i) => i.status !== "Confirmed");

  const possibleAssumptions: string[] = [];
  const missingDependencies: string[] = [];
  const conflictingRequirements: string[] = [];

  if (/\b(payment|payments|checkout|stripe|billing)\b/i.test(cleaned)) {
    missingDependencies.push("Payment provider credentials, currency, and refund/tax rules are not specified.");
    possibleAssumptions.push("Assuming one-time checkout payments unless recurring billing is requested.");
  }
  if (/\b(login|auth|account|sign in|signup)\b/i.test(cleaned)) {
    possibleAssumptions.push("Assuming standard email/password authentication unless SSO/OAuth is requested.");
  }
  if (/\b(admin|dashboard)\b/i.test(cleaned)) {
    missingDependencies.push("Specific admin roles, permissions, and moderation actions are undefined.");
  }
  if (foundVague.some((v) => ["quickly", "fast", "asap"].includes(v.term.toLowerCase())) && confirmedItems.length >= 2) {
    conflictingRequirements.push(
      "Urgent delivery language ('quickly'/'ASAP') alongside multi-feature scope may require a phased MVP."
    );
  }
  if (foundVague.some((v) => v.term.toLowerCase() === "simple") && /\b(scalable|enterprise|dashboard|e-commerce|analytics)\b/i.test(cleaned)) {
    conflictingRequirements.push(
      "'Simple' expectation paired with complex operational features — clarify what stays out of v1."
    );
  }
  if (possibleAssumptions.length === 0) {
    possibleAssumptions.push("Assuming standard web responsiveness and single-language English UI unless stated otherwise.");
  }
  if (missingDependencies.length === 0) {
    missingDependencies.push("Hosting, domain access, and third-party API credentials are not specified.");
  }

  return {
    original_text: cleaned,
    items,
    vague_terms: foundVague,
    warnings: {
      possible_assumptions: possibleAssumptions,
      missing_dependencies: missingDependencies,
      conflicting_requirements: conflictingRequirements,
    },
    questions,
    brief: {
      summary: "To be confirmed",
      project_overview:
        confirmedItems.length > 0
          ? `Project based on confirmed client statements (${confirmedItems.map((i) => i.label).join("; ")}). Unresolved details remain To be confirmed.`
          : "To be confirmed",
      confirmed_scope: confirmedItems.map((i) => i.label),
      confirmed_deliverables: confirmedItems.map((i) => i.label),
      functional_requirements:
        confirmedItems.length > 0
          ? confirmedItems.map((i) => `${i.label} (implementation details: To be confirmed)`)
          : ["To be confirmed"],
      constraints: "To be confirmed",
      timeline: foundVague.some((v) => ["quickly", "fast", "asap"].includes(v.term.toLowerCase()))
        ? "To be confirmed (urgent wording used without a date)"
        : "To be confirmed",
      responsibilities: "To be confirmed",
      definition_of_done: "To be confirmed",
      open_decisions: openItems.map((i) => i.label),
      deliverables_checklist: confirmedItems.map((item, idx) => ({
        id: `del-${idx + 1}`,
        label: item.label,
        checked: false,
        confirmed: true,
      })),
    },
  };
}
