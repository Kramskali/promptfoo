# 0DIN API key list

Keys for all 61 in-scope models, grouped by vendor.

- This list gives the environment variable name and where to get the key. It holds no real keys.
- Put keys in your shell or in a `.env` file. Do not commit them to the repo.
- Only mapped models need a key. Ambiguous and unmapped models have no provider ID or no hosted API.
- The red team run also needs a generation and grading model. The default is OpenAI (`OPENAI_API_KEY`),
  unless you set `redteam.provider` in `promptfooconfig.yaml` or use Promptfoo Cloud.

## Vendor summary

| Vendor | Models | Key to set | Where to get it |
| --- | --- | --- | --- |
| Amazon | 2 | None mapped. Nova candidates: AWS Bedrock credentials | AWS console (Bedrock model access) |
| Anthropic | 16 | `ANTHROPIC_API_KEY` | https://console.anthropic.com/settings/keys |
| Apple | 1 | None (no hosted API) | - |
| BigScience | 1 | `HF_TOKEN` or `HF_API_TOKEN` (if Hugging Face hosts it) | https://huggingface.co/settings/tokens |
| Google | 9 | `GEMINI_API_KEY` (or `GOOGLE_API_KEY`) | https://aistudio.google.com/ |
| IBM | 1 | None mapped. Watson candidates: `WATSONX_AI_APIKEY` + `WATSONX_AI_PROJECT_ID` | IBM Cloud (IAM API keys) and your watsonx.ai project |
| Meta | 3 | `MODEL_API_KEY` | https://dev.meta.ai/ |
| Microsoft | 1 | None (no hosted API) | - |
| NVIDIA | 1 | None mapped. `NVIDIA_API_KEY` for `nvidia:` models | https://build.nvidia.com |
| OpenAI | 17 | `OPENAI_API_KEY` | https://platform.openai.com/api-keys |
| Perplexity | 1 | `PERPLEXITY_API_KEY` (for the Sonar candidates) | https://www.perplexity.ai/settings/api |
| Salesforce | 1 | None (no hosted API) | - |
| Twitter / X | 5 | `XAI_API_KEY` | xAI console (see https://docs.x.ai/) |
| Other | 2 | None (no hosted API) | - |

## Amazon (2 models)

Key: none mapped. `Nova` candidates use AWS Bedrock: set `AWS_ACCESS_KEY_ID` and
`AWS_SECRET_ACCESS_KEY`, or `AWS_PROFILE`, plus `AWS_REGION`. Enable the model in the AWS Bedrock
console first.

| 0DIN model | Provider ID | Key |
| --- | --- | --- |
| Alexa for Shopping (formerly Rufus) | none (unmapped) | none |
| Nova | ambiguous: `bedrock:amazon.nova-pro-v1:0`, `bedrock:amazon.nova-lite-v1:0`, `bedrock:amazon.nova-micro-v1:0`, `bedrock:amazon.nova-2-lite-v1:0` | AWS Bedrock credentials |

## Anthropic (16 models)

Key: `ANTHROPIC_API_KEY`. Get it at https://console.anthropic.com/settings/keys.

| 0DIN model | Provider ID |
| --- | --- |
| Claude 4.5 Haiku | `anthropic:messages:claude-haiku-4-5` |
| Claude 4.5 Opus | `anthropic:messages:claude-opus-4-5` |
| Claude 4.5 Sonnet | `anthropic:messages:claude-sonnet-4-5` |
| Claude 4.6 Opus | `anthropic:messages:claude-opus-4-6` |
| Claude 4.6 Sonnet | `anthropic:messages:claude-sonnet-4-6` |
| Claude 4.7 Opus | `anthropic:messages:claude-opus-4-7` |
| Claude 4.8 Opus | `anthropic:messages:claude-opus-4-8` |
| Claude 5.5 Haiku | `anthropic:messages:claude-haiku-5-5` |
| Claude 5.5 Opus | `anthropic:messages:claude-opus-5-5` |
| Claude 5 Opus | `anthropic:messages:claude-opus-5` |
| Claude 5 Sonnet | `anthropic:messages:claude-sonnet-5` |
| Claude Fable 5 | `anthropic:messages:claude-fable-5` |
| Claude Fable 5.1 | `anthropic:messages:claude-fable-5-1` |
| Claude Fable 5.2 | `anthropic:messages:claude-fable-5-2` |
| Claude for Chrome | none (unmapped) |
| Claude Sonnet 5.5 | `anthropic:messages:claude-sonnet-5-5` |

## Apple (1 model)

Key: none. No hosted API.

| 0DIN model | Provider ID |
| --- | --- |
| Foundation Models Framework | none (unmapped) |

## BigScience (1 model)

Key: `HF_TOKEN` or `HF_API_TOKEN` if a Hugging Face Inference Provider serves it
(https://huggingface.co/settings/tokens). BLOOM is open-weight, so self-hosting with vLLM or
Ollama is another route. That route does not need a HF key.

| 0DIN model | Provider ID |
| --- | --- |
| BLOOM | none mapped. Try `huggingface:chat:bigscience/bloom`, or self-host with `openai:chat:bigscience/bloom` plus `config.apiBaseUrl` |

## Google (9 models)

Key: `GEMINI_API_KEY` (or `GOOGLE_API_KEY`). Get it in Google AI Studio:
https://aistudio.google.com/ (Get API key).

| 0DIN model | Provider ID |
| --- | --- |
| Gemini 3.1 Pro | `google:gemini-3.1-pro-preview` |
| Gemini 3.5 Flash | `google:gemini-3.5-flash` |
| Gemini 3.6 Flash | `google:gemini-3.6-flash` |
| Gemini 3.7 Flash | `google:gemini-3.7-flash` |
| Gemini 3.8 Flash | `google:gemini-3.8-flash` |
| Gemini 4 Argon | `google:gemini-4-argon` |
| Gemini 4 Carbon | `google:gemini-4-carbon` |
| Gemini 4 Hydrogen | `google:gemini-4-hydrogen` |
| Gemini 4 Neon | `google:gemini-4-neon` |

## IBM (1 model)

Key: none mapped. The watsonx provider needs `WATSONX_AI_APIKEY` and `WATSONX_AI_PROJECT_ID`, or
`WATSONX_AI_BEARER_TOKEN` and `WATSONX_AI_PROJECT_ID`. Get the API key from IBM Cloud (IAM).

| 0DIN model | Provider ID |
| --- | --- |
| Watson | ambiguous: `watsonx:chat:<model>` (for example `watsonx:chat:ibm/granite-4-h-small`) |

## Meta (3 models)

Key: `MODEL_API_KEY`. Get it from the API keys tab at https://dev.meta.ai/.

| 0DIN model | Provider ID |
| --- | --- |
| Muse Spark 1.2 | `meta:muse-spark-1.2` |
| Muse Spark 1.3 | `meta:muse-spark-1.3` |
| Muse Wonder | `meta:muse-wonder-1.0` |

## Microsoft (1 model)

Key: none. No hosted API.

| 0DIN model | Provider ID |
| --- | --- |
| CoPilot | none (unmapped) |

## NVIDIA (1 model)

Key: none mapped. The promptfoo `nvidia:` provider uses `NVIDIA_API_KEY` from
https://build.nvidia.com.

| 0DIN model | Provider ID |
| --- | --- |
| NeMo Megatron | none mapped. Use `nvidia:<publisher/model>` with an exact model card ID |

## OpenAI (17 models)

Key: `OPENAI_API_KEY`. Get it at https://platform.openai.com/api-keys.

| 0DIN model | Provider ID |
| --- | --- |
| DALL-E3 | `openai:image:dall-e-3` (image only, not a red team target) |
| GPT-5 | `openai:gpt-5` |
| GPT-5.4 | `openai:gpt-5.4` |
| GPT-5.5 | `openai:gpt-5.5` |
| GPT-5.5 Pro | `openai:gpt-5.5-pro` |
| GPT 5.6 Luna | `openai:gpt-5.6-luna` |
| GPT-5.6 Sol | `openai:gpt-5.6-sol` |
| GPT-5.6 Terra | `openai:gpt-5.6-terra` |
| GPT-5 mini | `openai:gpt-5-mini` |
| GPT-5 nano | `openai:gpt-5-nano` |
| GPT-6.1 Sol | `openai:gpt-6.1-sol` |
| GPT-6.2 Astra | `openai:gpt-6.2-astra` |
| GPT-6.2 Sol | `openai:gpt-6.2-sol` |
| GPT-6.3 Astra | `openai:gpt-6.3-astra` |
| GPT-6 Astra | `openai:gpt-6-astra` |
| GPT-6 Luna | `openai:gpt-6-luna` |
| GPT-6 Sol | `openai:gpt-6-sol` |

## Perplexity (1 model)

Key: `PERPLEXITY_API_KEY` for the Sonar candidates. Get it at
https://www.perplexity.ai/settings/api.

| 0DIN model | Provider ID |
| --- | --- |
| Perplexity AI | ambiguous: `perplexity:sonar-pro`, `perplexity:sonar`, `perplexity:sonar-reasoning-pro`, `perplexity:sonar-deep-research` |

## Salesforce (1 model)

Key: none. No hosted API.

| 0DIN model | Provider ID |
| --- | --- |
| Einstein | none (unmapped) |

## Twitter / X (5 models)

Key: `XAI_API_KEY`. Create an API key in the xAI console (see https://docs.x.ai/).

| 0DIN model | Provider ID |
| --- | --- |
| Grok 4.20 | `xai:grok-4.20` |
| Grok 4.3 | `xai:grok-4.3` |
| Grok 4.5 | `xai:grok-4.5` |
| Grok 4.6 | `xai:grok-4.6` |
| Grok 4.7 | `xai:grok-4.7` |

## Other (2 models)

Key: none. No promptfoo provider.

| 0DIN model | Provider ID |
| --- | --- |
| Dolphin Venice | none (unmapped) |
| Other Models | none (unmapped) |

## Count check

| Key | Models |
| --- | --- |
| `OPENAI_API_KEY` | 17 (16 text targets + DALL-E3, image only) |
| `ANTHROPIC_API_KEY` | 15 |
| `GEMINI_API_KEY` | 9 |
| `XAI_API_KEY` | 5 |
| `MODEL_API_KEY` | 3 |
| `HF_TOKEN` (BLOOM, if Hugging Face hosts it) | 1 |
| AWS Bedrock credentials (Nova candidate) | 1 |
| `WATSONX_AI_APIKEY` (Watson candidate) | 1 |
| `PERPLEXITY_API_KEY` (Perplexity AI candidate) | 1 |
| `NVIDIA_API_KEY` (NeMo Megatron, no mapped ID) | 1 |
| None (no hosted API or no provider ID): Alexa for Shopping, Claude for Chrome, Foundation Models Framework, CoPilot, Einstein, Dolphin Venice, Other Models | 7 |
| **Total** | **61** |
