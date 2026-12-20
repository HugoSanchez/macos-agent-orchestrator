import { describe, expect, it } from 'vitest';
import { CODEX_CHAT_MODELS, isAllowedChatModel } from '../src/models/model-catalog.ts';

describe('Codex model catalog', () => {
  it('offers GPT-6 Astra alongside the GPT-5.6 family', () => {
    expect(CODEX_CHAT_MODELS).toEqual([
      'gpt-5.6-sol',
      'gpt-5.6-terra',
      'gpt-5.6-luna',
      'gpt-6-astra',
    ]);
  });

  it('rejects retired Codex models', () => {
    expect(isAllowedChatModel('gpt-5.4')).toBe(false);
    expect(isAllowedChatModel('gpt-5.4-mini')).toBe(false);
    // OpenAI stopped serving gpt-5.5 to ChatGPT-account Codex logins (HTTP 400).
    expect(isAllowedChatModel('gpt-5.5')).toBe(false);
  });
});
