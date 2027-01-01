// Send one short test request to the Freebuff Developer API and print the reply.
// Run locally with: npm run freebuff:test  (loads .env)
// Run in GitHub Actions with: FREEBUFF_API_KEY from the repository secret.

import {
  describeFreebuffError,
  freebuffChatCompletion,
  getFreebuffConfig,
} from '../lib/freebuff.mjs';

async function main() {
  let model;
  try {
    ({ model } = getFreebuffConfig());
  } catch (error) {
    console.error(error.message);
    process.exit(2);
  }

  try {
    const response = await freebuffChatCompletion({
      model,
      messages: [
        { role: 'system', content: 'You are a short and clear assistant.' },
        { role: 'user', content: 'Reply with exactly this and nothing else: Freebuff API works' },
      ],
      max_tokens: 16,
      temperature: 0,
    });

    const reply = response.choices?.[0]?.message?.content ?? '';
    console.log('Model:', model);
    console.log('Reply:', reply.trim());
    if (response.usage) {
      console.log('Usage:', JSON.stringify(response.usage));
    }
  } catch (error) {
    console.error('Freebuff API error:', describeFreebuffError(error));
    process.exit(1);
  }
}

main();
