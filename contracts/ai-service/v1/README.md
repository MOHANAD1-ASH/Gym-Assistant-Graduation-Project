# AI Service Contract v1

Machine-readable contract between the Backend and the AI Service.

- `schemas/`  JSON Schema, **generated** from the Pydantic models (never edited by hand).
- `examples/` Request fixtures: normal, incomplete, stale, conflicting.

Source of truth: the Pydantic models in `services/ai-service`.
Regenerate schemas with `scripts/export_schemas.py` (added in Step 6).
