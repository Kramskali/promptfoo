# 0DIN in-scope models

`scope-models.json` holds the models that are in scope for the 0DIN GenAI Bug Bounty.

- Source: https://0din.ai/scope (markdown: https://0din.ai/scope.md)
- Fetched: 2026-12-31
- Vendors: 14
- Models: 61

## File structure

- `boundaries`: the 5 model security boundaries with severity and reward.
- `submission_note`: extra rule for guardrail jailbreak reports.
- `vendors[].models[]`:
  - `name`: model name as 0DIN writes it. These are scope names, not provider model IDs.
  - `excluded_boundaries`: boundaries that do not apply to this model (shown as "N/A" on the scope page).
  - `boundary_notes`: limits for a boundary that is still in scope (for example, excluded content types).

Every boundary that is not in `excluded_boundaries` is in scope for that model.

## Refresh

Fetch https://0din.ai/scope.md and update `scope-models.json` and the date above.
