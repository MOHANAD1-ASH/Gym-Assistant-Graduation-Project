# GymAssistant — AI Data Requirements

**Document ID:** AI-DR-001  
**Version:** 0.1 (Working Draft)  
**Phase:** Phase 1 — AI Data Requirements & Backend–AI Contract  
**Work package:** 1.1 — AI Data Requirements Discovery  
**Status:** Draft for review with Backend, AI, and project supervisor  
**Date:** 2026-12-02

> This document converts the current GymAssistant SRS and Project Documentation into an initial list of data requirements for the AI Service. It is not the final API contract, ERD, clinical protocol, or approved set of validation thresholds. Any item marked **TBD** must be agreed with the relevant team member or qualified reviewer before implementation.

---

## 1. Purpose

Define what information the AI Service needs to perform the proposed GymAssistant workflow:

1. Receive a structured user context from the Backend.
2. Validate the structure, completeness, consistency, provenance, and freshness of the supplied data.
3. Run specialized body, nutrition, and training analysis tools.
4. Validate the user's requested goal using explicit, inspectable criteria.
5. Retrieve relevant evidence from the curated knowledge base.
6. Generate bounded nutrition and training recommendations.
7. Support progress evaluation and rule-governed plan adaptation over time.

The goal is to agree on data requirements before implementing domain logic or finalizing the Backend–AI API contract.

## 2. Source Basis and Interpretation

This draft is based on:

- **GymAssistant Graduation Project Documentation**, especially §§10–20, 23–29 (scope, inputs, AI tools, validation workflow, recommendation, RAG, memory, adaptation, architecture, evaluation, and safety).
- **Software Requirements Specification (SRS), Version 0.2**, especially §§4–6 and use cases UC-01, UC-02, UC-05, and UC-06.

Where the documents differ, this draft records the conflict rather than silently choosing one interpretation. See §12.

## 3. Architecture Boundary and Data Ownership

### 3.1 Proposed responsibility split

- **Backend (.NET/C# — team implementation choice):** authenticates the user, authorizes access to that user's data, checks consent/disclaimer requirements, reads and persists application data, prepares the AI request, and stores approved AI results.
- **AI Service (Python):** receives the authorized, purpose-limited context; validates and analyzes it; orchestrates AI tools; retrieves evidence; generates bounded recommendations; returns structured results and diagnostics.
- **Main database:** remains behind the Backend boundary. The AI Service should not directly query the production application database in the initial architecture.

This split follows the Project Documentation's layered architecture, in which the Backend manages authentication, user data, persistence, and AI-service integration, while the AI Service orchestrates analysis tools and generation (Project Documentation, §23, p.24).

### 3.2 Data flow

`Frontend → Backend → Main Database read → Backend builds UserContext → AI Service → structured AI result → Backend persists result → Frontend`

The Backend must enforce user ownership and authorization before sending data to the AI Service. The AI Service should receive only the information required for the requested task.

### 3.3 Important boundary

The AI Service consumes a **data contract**, not database tables or ORM entities. The final request schema must be agreed with the Backend Developer after comparing this document with the ERD.

---

## 4. Data Requirements Catalogue

The fields below are candidate requirements derived from the two source documents. Their presence in this catalogue does not automatically mean every field is mandatory for every AI operation. Requiredness is **tool-specific** and must be finalized in the contract and validation specification.

### 4.1 Personal and lifestyle information

| Data item | Meaning / use | Expected source | Unit / representation | Initial requiredness | Notes / open points |
|---|---|---|---|---|---|
| Age | Personal context and selection of applicable calculation/safety rules | User-reported or derived by Backend from date of birth | Years, or date of birth with a clearly defined conversion policy | Conditional | SRS explicitly lists age; exact representation TBD. Avoid sending both age and DOB unless needed. |
| Sex | Input to applicable predictive equations where selected | User-reported | Controlled value agreed by team | Conditional | SRS and Project Documentation both list it. Allowed values and handling of undisclosed values TBD. |
| Height | Anthropometric input; BMI calculation | User-reported or measured | Normalize to cm or m (choose one canonical unit) | Required for BMI and some body analysis | Unit must be explicit; reject unknown units. |
| Current body weight | Body analysis and progress comparison | User-reported or device-measured | kg (proposed canonical unit) | Required for core body analysis | Must be time-stamped; distinguish current measurement from historical measurements. |
| Activity level | TDEE estimation context | User-reported | Controlled activity-level code | Conditional for energy estimation | Activity-factor mapping and allowed values TBD. |
| Lifestyle / occupation pattern | Context for activity and recommendation personalization | User-reported | Structured categories plus optional description | Optional / useful | Project Documentation explicitly mentions lifestyle and occupation pattern. |
| Sleep duration and regularity | Lifestyle/recovery context | User-reported or tracked source if later integrated | Hours and regularity representation | Optional / useful | Listed in Project Documentation; not detailed in SRS. Wearable integration is Future Work. |
| Available workout days | Training-plan constraints | User-reported | Days per week and/or selected weekdays | Required for personalized schedule when available | SRS onboarding field. Exact representation TBD. |
| Available training time | Session planning constraint | User-reported | Minutes per session / availability windows | Conditional | SRS mentions available time in workout requirements. Exact representation TBD. |
| Available equipment | Exercise-selection constraint | User-reported | Controlled equipment identifiers | Conditional | SRS onboarding requirement. Equipment catalogue/ontology TBD. |

### 4.2 Body-composition measurements

| Data item | Meaning / use | Expected source | Unit / representation | Initial requiredness | Notes / open points |
|---|---|---|---|---|---|
| Body weight | Weight and longitudinal trend | User-reported or device-measured | kg | Required for body analysis | A body-composition record may repeat weight; define canonical ownership and avoid inconsistent duplicates. |
| BMI | Body-composition indicator | Derived by AI or supplied as a source value | kg/m² | Derived when valid height and weight exist | Prefer recalculating from trusted height/weight; if supplied, retain its provenance and do not treat as ground truth. |
| Body-fat percentage | Derive lean body mass and assess composition | Device-measured or user-entered from report | Percentage, with clear 0–1 vs 0–100 convention | Optional but useful | Record measurement device and date. Plausibility thresholds TBD and require review. |
| Skeletal muscle mass | Composition indicator and progress tracking | Device-measured / InBody report | kg | Optional but useful | Measurement method/device and timestamp required. |
| Body-fat mass | Composition indicator and progress tracking | Device-measured or derived | kg | Optional | Provenance must indicate whether measured or derived. |
| BMR | Energy-estimation input | Device-reported / InBody or estimated | kcal/day | Optional / conditional | Distinguish measured/device-reported BMR from equation-estimated BMR. SRS says use measured InBody BMR when available and appropriate. Precedence policy TBD. |
| Measurement device / method | Interprets measurement provenance | Device/report metadata or user-entered | Controlled identifier or text | Required when device-measured | Project Documentation asks for device and measurement date. |
| Measurement timestamp | Freshness and longitudinal ordering | Backend timestamp / device timestamp | ISO 8601 UTC recommended | Required | Define which timestamp is authoritative and how timezone is normalized. |
| InBody report values | Source data for body-composition profile | User-entered or confirmed OCR extraction | Structured measurements | Conditional | SRS allows report-image upload followed by user confirmation. OCR is not part of the AI core workflow unless separately approved. |

### 4.3 Nutrition information

| Data item | Meaning / use | Expected source | Unit / representation | Initial requiredness | Notes / open points |
|---|---|---|---|---|---|
| Current daily energy intake | Compare habitual intake with calculated targets | Meal logs / user-reported records | kcal/day | Conditional for nutrition analysis | Define aggregation window (e.g. daily value vs average over a period); the documents do not specify it. |
| Protein intake | Macronutrient gap and protein per body mass | Meal logs / verified nutrition records | g/day | Conditional for nutrition analysis | Define aggregation window and completeness indicator. |
| Carbohydrate intake | Macronutrient distribution/gap | Meal logs / verified nutrition records | g/day | Conditional for nutrition analysis | Same aggregation-window issue. |
| Fat intake | Macronutrient distribution/gap | Meal logs / verified nutrition records | g/day | Conditional for nutrition analysis | Same aggregation-window issue. |
| Current meal schedule / distribution | Evaluate meal timing and distribution | User-reported / meal history | Structured meal times or meal categories | Optional / useful | The Project Documentation explicitly lists current meal schedule and meal distribution. |
| Food preferences | Personalize meal suggestions | User-reported | Controlled tags plus optional text | Optional but relevant to recommendations | Preserve culturally relevant preferences where supplied. |
| Allergies | Hard food exclusion constraint | User-declared | Controlled allergen identifiers plus details | Required when user has declared allergies; otherwise explicit empty/unknown state | Must never be inferred as absent just because the field is missing. |
| Dietary restrictions | Filter recommendations | User-reported | Controlled tags plus details | Conditional | Keep separate from allergies; they have different safety implications. |
| Budget constraints | Bound food/recipe suggestions | User-reported | Currency + amount + period | Optional | Currency and budget period TBD. |
| Meal records / food items | Support intake analysis and chatbot logging | User logs and verified nutrition data | Food identifier, quantity, preparation method, nutrient values, source | Conditional | SRS requires nutrition values to come from a verified nutrition database, not be invented by the LLM. Nutrition lookup data is distinct from the RAG evidence corpus. |

### 4.4 Training information

| Data item | Meaning / use | Expected source | Unit / representation | Initial requiredness | Notes / open points |
|---|---|---|---|---|---|
| Training days per week | Frequency analysis and schedule constraints | User-reported / training history | Days per week | Conditional | Project Documentation input. |
| Training split | Understand current programme structure | User-reported / programme record | Structured split or programme identifier | Optional / useful | Exact taxonomy TBD. |
| Exercises | Exercise distribution and muscle-group coverage | Exercise catalogue + completed/planned sessions | Exercise identifiers | Required for detailed training analysis | Define exercise catalogue and stable identifiers. |
| Working sets | Weekly volume calculations | Training programme / logs | Count per exercise/session | Conditional | Distinguish working sets from warm-up sets if the product captures both. |
| Repetitions | Training prescription and history | Training programme / logs | Count or range | Conditional | Define how ranges are represented. |
| Load | Training volume/intensity context | Training logs | kg (canonical proposal) or explicit unit | Optional / useful | Clarify whether bodyweight exercises use a separate load representation. |
| Cardio modality and duration | Cardio-load analysis | User-reported / training logs | Modality enum + minutes | Optional / useful | Both fields are listed in Project Documentation. |
| Session duration | Schedule and workload context | User-reported / training logs | Minutes | Optional / useful | SRS also refers to available time. |
| Training experience / level | Personalize programme complexity | User-reported | Controlled level | Conditional | Allowed levels and definitions TBD. |
| Injury flags / limitations | Restrict or substitute unsuitable exercises | User-declared / authorized profile data | Structured condition/region + status | Safety-relevant; required when declared | Do not infer medical meaning. Safety criteria require professional review. |
| Medical conditions | Safety and referral context | User-declared | Controlled condition identifiers | Safety-relevant; required when declared | SRS explicitly requires declared conditions. This is sensitive data; Backend must enforce access and consent. |

### 4.5 Fitness goal

| Data item | Meaning / use | Expected source | Unit / representation | Initial requiredness | Notes / open points |
|---|---|---|---|---|---|
| Requested goal | Strategy to validate | User-selected / user-stated | `weight_loss`, `muscle_gain`, `maintenance`, `body_recomposition`, `general_fitness` (candidate enum) | Required for goal validation | Enum values follow Project Documentation; final API strings TBD. |
| Target timeframe | Assess requested rate/feasibility | User-stated | Duration with unit or target date | Optional / conditional | Project Documentation lists a timeframe. Exact semantics and validation TBD. |
| Goal-specific target value | e.g. target weight or other measurable objective | User-stated | Value + unit | TBD | Not sufficiently specified in either source; do not assume it is required. |

### 4.6 Progress and historical information

| Data item | Meaning / use | Expected source | Unit / representation | Initial requiredness | Notes / open points |
|---|---|---|---|---|---|
| Historical body weight | Trend analysis and adaptation | Historical measurements | kg + timestamp + provenance | Required for longitudinal weight adaptation | Define minimum history/window; not specified in source. |
| Historical body fat percentage | Composition trend | Historical measurements | % + timestamp + device/provenance | Optional / useful | Must account for device/method consistency. |
| Historical muscle mass | Composition trend | Historical measurements | kg + timestamp + device/provenance | Optional / useful | Same-device comparability may matter; policy TBD. |
| Daily calorie intake history | Adherence and nutrition trajectory | Meal logs | kcal/day + date | Required for related nutrition adaptation | Define history window and completeness. |
| Training frequency history | Training adherence and adaptation | Completed workout records | Sessions/week or session records | Required for related training adaptation | Define what counts as a completed session. |
| Training volume history | Training progression and adaptation | Completed workout records | Working sets with exercise/muscle mapping | Required for volume adaptation | Exercise ontology needed for muscle-group attribution. |
| Goal progress | Determine whether plan is on trajectory | Derived from goal + progress data | Structured metrics | Derived | Exact goal-specific progress metrics TBD. |
| User feedback | Context for plan review | User-reported | Structured rating/tags + optional text | Optional / useful | Listed in Project Documentation. |
| Current plan/version | Baseline for adaptation | Backend-stored plan | Plan ID/version + targets + schedule | Required for adaptation | Backend remains source of persisted plan history. |

---

## 5. Cross-Cutting Metadata Requirements

The Project Documentation explicitly requires each profile field to carry provenance metadata and a timestamp.

### 5.1 Provenance values

The source terminology is:

- `user_reported`
- `device_measured`
- `derived`
- `missing`

These values describe where a field came from. Do not collapse them into a generic `verified` flag.

### 5.2 Proposed value envelope

A candidate representation for a measurement is:

```json
{
  "value": 75.0,
  "unit": "kg",
  "provenance": "device_measured",
  "recorded_at": "2026-12-01T10:00:00Z",
  "device": "inbody_device_identifier"
}
```

This is an illustration, not the approved contract. Some fields (for example, allergies or training exercises) need structured objects rather than a numeric measurement envelope.

### 5.3 Metadata decisions still required

- Whether metadata is repeated per field, per measurement record, or represented through a shared observation model.
- Whether `recorded_at`, `measured_at`, and `received_at` need separate meanings.
- How missing values are represented: omitted, `null`, or an explicit provenance state. The contract must choose one consistent approach.
- Whether confidence is included for derived estimates and OCR-derived values. Body Analysis must return an uncertainty/confidence indication; the exact schema is TBD.
- How source/device identifiers are represented without exposing unnecessary personal or device information.

---

## 6. AI Tool Data Dependencies

| AI component | Minimum input categories | Expected output (from Project Documentation) | Data quality considerations |
|---|---|---|---|
| Body Analysis | Height, current weight, available body-composition measurements, activity level where required | BMI, lean body mass, estimated BMR / energy requirement, composition indicators, confidence or uncertainty indication | Correct units, valid measurement dates, device/method provenance, measured-vs-estimated BMR distinction |
| Nutrition Analysis | Current calories/macros/meal distribution, calculated or predefined targets, allergies/restrictions/preferences as relevant | Energy and macronutrient gaps, meal distribution, adequacy flags | Intake aggregation window, log completeness, trusted nutrient source, explicit unknown vs empty restrictions |
| Training Analysis | Current programme, exercises, sets, reps, load, frequency, cardio, training history | Weekly volume per muscle group, frequency, coverage gaps, cardio load | Stable exercise identifiers, set classification, history completeness, exercise-to-muscle ontology |
| Goal Validation | Requested goal + outputs of body, nutrition, and training analyses + relevant safety flags | Verdict, reason codes, proposed alternative where relevant | Deterministic, inspectable rules; missing/stale data; approved thresholds and reason-code vocabulary |
| Knowledge Retrieval | Structured query composed by the orchestrator from analysis outputs | Ranked passages with citations and similarity scores | Curated corpus coverage, version/date, source metadata, relevance and freshness |
| Recommendation | Approved analysis outputs + goal verdict + retrieved evidence + preferences/constraints | Nutrition targets, training plan, explanations, provenance tags | Numeric targets remain deterministic; LLM output must respect hard constraints and provenance |
| Progress / Adaptation | Current plan + longitudinal measurements, intake, training history, user feedback | Hold, adjust, or re-validate recommendation; explanation stored with each change | Measurement noise, configured tolerance and observation window, comparable measurement methods |
| Safety Layer | Declared conditions, injuries, relevant flags, missing/stale data, proposed targets and plan | Allow, veto/block, or escalate/referral | Independent veto authority; rules and thresholds require qualified review |

---

## 7. Validation Requirements — Initial Taxonomy

The following validation categories are proposed to implement the needs expressed across the documents. They are separate checks and must not be conflated.

### 7.1 Structural / schema validation

Check that:

- Required object structure and field types are valid.
- Enum values are supported.
- Dates and timestamps are parseable and consistently timezone-aware.
- Numeric fields carry the agreed units or are already normalized.
- Lists and nested objects follow the agreed schema.

### 7.2 Semantic / data-quality validation

Check that:

- Values fall within approved plausibility bounds.
- Related values do not conflict in ways that invalidate calculations.
- A measurement is not treated as current if it is stale under the approved freshness policy.
- Provenance and measurement timestamp are present where required.
- Intake and training history include sufficient records for the requested analysis.
- Derived values are distinguishable from user- or device-supplied values.

**Important:** Numeric plausibility limits, stale-data periods, and minimum history windows are TBD. They must not be invented in this draft.

### 7.3 Completeness validation

Completeness must be evaluated per operation/tool. A user may have enough information for one analysis but not another. The AI Service should identify exactly which fields are missing rather than returning a generic failure.

### 7.4 Goal validation

Goal validation is a separate domain decision performed after the relevant analyses. It is not equivalent to checking whether the request JSON is valid.

The source-defined verdicts are:

1. `Compatible`
2. `Requires Modification`
3. `Alternative Strategy Recommended`
4. `Insufficient Data`
5. `Out of Scope / Refer`

The thresholds, rule definitions, and reason-code vocabulary remain to be specified and reviewed (Project Documentation, §14.4, pp.17–18).

### 7.5 Safety validation

The Project Documentation proposes an independent safety layer able to veto generation, enforce configured floors, block generation for missing/stale information, and refer flagged cases to qualified professionals. The flag set and detailed rules are not final and require qualified review (Project Documentation, §29, p.29).

---

## 8. Candidate Backend–AI Request Shape

This is a conceptual example to make the required data groups visible. It is **not** a final API specification and should not be implemented until reviewed with the Backend Developer.

```json
{
  "schema_version": "1.0",
  "request_id": "opaque-request-id",
  "task": "generate_personalized_plan",
  "user_context": {
    "personal_information": {},
    "body_composition": {
      "measurements": []
    },
    "nutrition": {
      "current_intake": {},
      "meal_history": [],
      "preferences": [],
      "allergies": [],
      "dietary_restrictions": []
    },
    "training": {
      "current_program": {},
      "training_history": [],
      "available_days": [],
      "available_equipment": [],
      "injury_flags": []
    },
    "health_conditions": [],
    "goal": {
      "type": "muscle_gain",
      "timeframe": null
    },
    "progress_history": {},
    "consent_context": {}
  }
}
```

Design notes:

- `request_id` is for tracing and support; it is not a replacement for authorization.
- The Backend must authenticate and authorize the user before it creates this request.
- Avoid sending direct personal identifiers unless an approved use case requires them. Prefer a scoped opaque reference where correlation is needed.
- `consent_context` should contain only the minimum status/context required by the AI workflow; the Backend remains responsible for enforcing consent and access control.
- The exact fields, nesting, enum strings, and requiredness will be finalized after ERD review.

---

## 9. Candidate AI Response Requirements

For integration, the AI Service should eventually return a structured response rather than free text only. At minimum, the contract should be able to represent:

- Request and schema identifiers.
- Input-validation status and field-level issues.
- Analysis outputs, with units and provenance where applicable.
- Goal-validation verdict and reason codes.
- Safety outcome (permitted, blocked, or referred) and explanation.
- Retrieved evidence references and citations.
- Nutrition and training recommendations, when permitted.
- Provenance class for each recommendation claim or value.
- Warnings, assumptions, and uncertainty.

Exact response schema and status codes are **TBD** for work package 1.2.

---

## 10. Open Decisions and Questions

These are not implementation details to guess. They need explicit team decisions.

### 10.1 Resolve with Backend Developer / ERD

1. Which entity/table is the source of truth for each data group?
2. Are body-composition measurements stored as historical records or overwritten on the user profile?
3. How are meal logs and daily nutrient aggregates represented?
4. How are planned workouts distinguished from completed workout sessions?
5. What is the exercise catalogue/ontology and how are exercises mapped to muscle groups?
6. How are allergies, dietary restrictions, injuries, and declared medical conditions represented?
7. What information is sent to AI for a one-time plan request versus a progress/adaptation request?
8. How will Backend authenticate the internal service request and correlate results with the originating user/request?

### 10.2 Resolve with AI Team / Supervisor / Qualified Reviewers

1. Which fields are mandatory for each tool and each requested task?
2. What are the approved canonical units?
3. What are the plausibility ranges and freshness/staleness windows?
4. What history duration and minimum record completeness are needed for nutrition/training analysis and adaptation?
5. What is the policy when measured InBody BMR and equation-estimated BMR are both available?
6. Which predictive equations and activity-factor mappings are approved?
7. What are the goal-validation criteria, thresholds, and reason codes?
8. What are the safety flags and the approved veto/referral rules?
9. How should confidence/uncertainty be represented for body-composition and derived measurements?

### 10.3 Resolve project-document conflicts

1. The SRS lists food-photo analysis and camera-based movement tracking as in scope; the Project Documentation classifies food image recognition and exercise pose monitoring as Future Work outside the core deliverable. The team and supervisor must approve the MVP scope.
2. The SRS describes a mobile application; the Project Documentation allows a web or mobile frontend. Confirm the current frontend plan.
3. The SRS requires meal-chatbot nutrition values to come from a verified nutrition database. This is distinct from the curated RAG evidence corpus. Define whether and how the nutrition database is integrated.
4. The Project Documentation lists budget and sleep/lifestyle inputs; the SRS does not specify all of these at the same level. Confirm whether they are MVP fields or optional personalization inputs.

---

## 11. Work Package 1.1 — Definition of Done

Work package 1.1 is complete when:

- [ ] AI input categories and candidate fields are reviewed by the AI team.
- [ ] Each candidate field has a defined meaning and identified source/owner.
- [ ] Units and value representations are agreed or explicitly marked TBD.
- [ ] Provenance and timestamp representation is agreed.
- [ ] Per-tool data dependencies are reviewed.
- [ ] Required, conditional, and optional fields are distinguished per operation.
- [ ] Open questions are assigned to Backend, AI, or supervisor/qualified reviewer.
- [ ] The Backend Developer has compared this catalogue against the ERD.
- [ ] Conflicts between SRS and Project Documentation are escalated and recorded.

## 12. Next Work Packages in Phase 1

- **1.2 Backend–AI Contract Design:** finalize request/response schemas, versioning, error model, authentication boundary, and examples.
- **1.3 Input Validation Specification:** define structural, semantic, completeness, provenance, and freshness checks per tool.
- **1.4 Goal Validation Specification:** define verdict rules, reason codes, allowed transitions, and abstention behavior with approved criteria.
- **1.5 Safety Interface & Scenario Set:** define safety inputs/outputs and test scenarios with qualified review.
- **1.6 Phase Review:** approve all contracts and specifications before implementing the core AI workflow.

---

## 13. Source References

- **GymAssistant Graduation Project Documentation:** §10 (scope/status, p.14); §12 (system inputs, p.15); §§13–15 (agentic architecture, tools, goal validation, pp.16–18); §§16–20 (recommendation, RAG, memory, adaptation, pp.19–21); §§22–26 (future CV, application architecture, cloud, team, pp.22–25); §§28–30 (evaluation, safety, limitations/future work, pp.27–29).
- **Software Requirements Specification (SRS), v0.2:** §4 (system scope, p.2); §5 (functional requirements, pp.2–4); §6 (non-functional requirements, pp.4–5); §7–8 (constraints and use cases, pp.5–6).

---

**Document status:** Draft v0.1. This document is a requirements-discovery baseline, not an approved production contract. Update its version and decision log when the Backend ERD and project-scope decisions are reviewed.
