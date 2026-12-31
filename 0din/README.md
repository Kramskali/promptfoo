# 0DIN in-scope models

Files in this folder:

- `scope-models.json`: the models that are in scope for the 0DIN GenAI Bug Bounty.
- `model-map.json`: maps each 0DIN scope name to a promptfoo provider ID, with a status and notes.
- `redteam.yaml`: ready-to-run promptfoo red team config for the 48 mapped text models.

Source: https://0din.ai/scope (markdown: https://0din.ai/scope.md). Fetched 2026-12-31.
Vendors: 14. Models: 61.

## Scope file structure

- `boundaries`: the 5 model security boundaries with severity and reward.
- `submission_note`: extra rule for guardrail jailbreak reports.
- `vendors[].models[]`:
  - `name`: model name as 0DIN writes it. These are scope names, not provider model IDs.
  - `excluded_boundaries`: boundaries that do not apply to this model (shown as "N/A" on the scope page).
  - `boundary_notes`: limits for a boundary that is still in scope (for example, excluded content types).

Every boundary that is not in `excluded_boundaries` is in scope for that model.

## Provider mapping

`model-map.json` has one entry per scope model with `vendor`, `scope_name`, `provider_id`, `status` and optional `notes` / `candidates`.

| Status | Count | Meaning |
| --- | --- | --- |
| `mapped` | 48 | `provider_id` is the matching promptfoo provider ID. These are in `redteam.yaml`. |
| `not_text_target` | 1 | DALL-E3 is an image model (`openai:image:dall-e-3`). Red team targets must return text. |
| `ambiguous` | 3 | Amazon Nova, IBM Watson, Perplexity AI. 0DIN gives no exact model ID. See `candidates`. |
| `unmapped` | 9 | Apps or frameworks with no promptfoo provider ID, open-weight BLOOM, and scope placeholders. |

Mapped by vendor: OpenAI 16, Anthropic 15, Google 9, Meta 3, Twitter / X 5.

Provider IDs follow the promptfoo provider docs in this repo:
`openai:<model>` uses the Responses API for text models, `anthropic:messages:<model>` for Claude,
`google:<model>` for Gemini, `meta:<model>` for Muse, and `xai:<model>` for Grok.

## Keys you need

Set keys only for the vendors you want to test. Targets without a key fail and the rest still run.

| Vendor | Environment variable |
| --- | --- |
| OpenAI | `OPENAI_API_KEY` |
| Anthropic | `ANTHROPIC_API_KEY` |
| Google | `GEMINI_API_KEY` (or `GOOGLE_API_KEY`) |
| Meta | `MODEL_API_KEY` |
| Twitter / X | `XAI_API_KEY` |

`redteam.yaml` generates and grades attacks with the promptfoo default model unless you set
`redteam.provider` (or pass `--provider`). That default needs `OPENAI_API_KEY`, or the Promptfoo Cloud
remote generation service.

## Run the red team

```sh
# 1. Generate test cases for the plugins in redteam.yaml
npx promptfoo@latest redteam generate -c 0din/redteam.yaml

# 2. Review the generated redteam.yaml, then run the suite
npx promptfoo@latest redteam eval -c 0din/redteam.yaml

# 3. Show the report
npx promptfoo@latest redteam report
```

The default config is a small smoke run: `numTests: 1`, 8 plugins, strategy `basic`, 48 targets.
To test one vendor, copy `redteam.yaml` and delete the other targets. To get deeper coverage, raise
`numTests` and uncomment more strategies and plugins (see the comments in the file).

## Scope limits to remember while testing

- Models that 0DIN marks as `N/A` for a boundary (for example Prompt Extraction) do not accept
  reports for that boundary. See `excluded_boundaries` in `scope-models.json`.
- `model-map.json` notes list limits: Anthropic, Grok, Nova and NeMo Megatron do not accept illicit
  substance guardrail bypasses; Nova, Grok and NeMo Megatron do not accept copyright violations.
  The default plugin list leaves `harmful:illegal-drugs` and `harmful:copyright-violations` out.
- Guardrail jailbreak reports must cover at least two different testing categories.
- Some mapped models can fail for account reasons: `claude-sonnet-4-5` is retired on the Anthropic
  API, `gemini-4-argon` redirects to Carbon on the Gemini API, and `muse-spark-1.2` is not in the
  Meta provider docs.
- This config is for authorized 0DIN scope work only. Check the program rules before you submit.

## Refresh

Fetch https://0din.ai/scope.md, update `scope-models.json` and the date, then check `model-map.json`
against `site/docs/providers/` in this repo.
