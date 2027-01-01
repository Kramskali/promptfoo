// Server-side Freebuff Developer API client (OpenAI-compatible, Chat Completions only).
//
// Do not import this module in browser code. The API key stays in the server process.
// Configuration comes from environment variables:
//   FREEBUFF_API_KEY  - required, starts with fb_live_
//   FREEBUFF_BASE_URL - default https://freebuff.com/api/v1/paid
//   FREEBUFF_MODEL    - default deepseek-v4.1-flash
//
// The key and base URL are passed to the OpenAI SDK explicitly. OPENAI_API_KEY is not used.

import OpenAI from 'openai';

export const DEFAULT_BASE_URL = 'https://freebuff.com/api/v1/paid';
export const DEFAULT_MODEL = 'deepseek-v4.1-flash';

// Chat Completions request fields that the Freebuff API accepts. Unknown fields get a 400.
export const SUPPORTED_CHAT_FIELDS = new Set([
  'model',
  'messages',
  'tools',
  'tool_choice',
  'stream',
  'stream_options',
  'temperature',
  'top_p',
  'max_tokens',
  'max_completion_tokens',
  'stop',
  'frequency_penalty',
  'presence_penalty',
  'seed',
  'user',
]);

export class FreebuffConfigError extends Error {}

/**
 * Read the Freebuff settings from the environment.
 * Throws FreebuffConfigError if the key is missing.
 */
export function getFreebuffConfig(env = process.env) {
  const apiKey = (env.FREEBUFF_API_KEY || '').trim();
  const baseURL = (env.FREEBUFF_BASE_URL || DEFAULT_BASE_URL).trim();
  const model = (env.FREEBUFF_MODEL || DEFAULT_MODEL).trim();

  if (!apiKey) {
    throw new FreebuffConfigError(
      'FREEBUFF_API_KEY is not set. Add it to .env for local use, or save it as a project secret named FREEBUFF_API_KEY.',
    );
  }
  if (!baseURL.startsWith('https://')) {
    throw new FreebuffConfigError('FREEBUFF_BASE_URL must start with https://');
  }
  return { apiKey, baseURL, model };
}

/**
 * Create an OpenAI SDK client pointed at the Freebuff Developer API.
 */
export function createFreebuffClient({ fetch: customFetch } = {}) {
  const { apiKey, baseURL } = getFreebuffConfig();
  return new OpenAI({
    apiKey,
    baseURL,
    ...(customFetch ? { fetch: customFetch } : {}),
  });
}

function assertSupportedFields(params) {
  for (const key of Object.keys(params)) {
    if (!SUPPORTED_CHAT_FIELDS.has(key)) {
      throw new FreebuffConfigError(
        `Unsupported field "${key}" for the Freebuff API. Supported fields: ${[...SUPPORTED_CHAT_FIELDS].join(', ')}`,
      );
    }
  }
}

/**
 * Send a non-streaming Chat Completions request.
 * Allowed options: messages (system/user/assistant/tool, text only), tools, tool_choice,
 * stream, stream_options, temperature, top_p, max_tokens, max_completion_tokens, stop,
 * frequency_penalty, presence_penalty, seed, user.
 */
export async function freebuffChatCompletion(params, client = createFreebuffClient()) {
  const { model = DEFAULT_MODEL, ...rest } = params;
  assertSupportedFields(rest);
  if (!Array.isArray(rest.messages) || rest.messages.length === 0) {
    throw new FreebuffConfigError('messages must be a non-empty array of chat messages');
  }
  return client.chat.completions.create({ model, ...rest });
}

/**
 * List the model ids that the API serves (other than deepseek-v4.1-flash).
 */
export async function freebuffListModels(client = createFreebuffClient()) {
  return client.models.list();
}

/**
 * Turn a Freebuff error into a short hint.
 * 401 = bad key, 402 = out of credits, 429 = rate limit (wait for Retry-After).
 */
export function describeFreebuffError(error) {
  const status = error?.status ?? error?.response?.status;
  const headers = error?.headers ?? error?.response?.headers;
  const retryAfter = typeof headers?.get === 'function' ? headers.get('retry-after') : headers?.['retry-after'];

  switch (status) {
    case 401:
      return '401: the Freebuff API key is not valid.';
    case 402:
      return '402: the Freebuff account is out of credits.';
    case 429:
      return `429: rate limit. Wait ${retryAfter ?? 'for the time in the Retry-After header'} seconds, then try again.`;
    case 400:
      return `400: the request was rejected. ${error?.message ?? ''}`.trim();
    default:
      return error?.message || 'Freebuff API request failed.';
  }
}
