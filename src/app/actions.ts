'use server';

import { google } from '@ai-sdk/google';
import { generateText } from 'ai';
import { z } from 'zod';

// Model and behavior are defined here so they never reach the browser.
const MODEL = google('gemini-3.5-flash-lite');
const INSTRUCTIONS =
  'You are a helpful assistant. Answer clearly and keep responses concise.';

/** One chat turn as the client sends it: plain text only. */
export type ChatTurn = { role: 'user' | 'assistant'; text: string };

/** What the client gets back. Errors are returned, not thrown, so the UI can show them. */
export type AnswerResult =
  | { ok: true; text: string }
  | { ok: false; error: string };

// Server Actions are public POST endpoints: anyone can call them directly,
// so the payload is validated here instead of trusting the client UI.
// The length limits also cap how many tokens one request can cost.
const turnsSchema = z
  .array(
    z.object({
      role: z.enum(['user', 'assistant']),
      text: z.string().trim().min(1).max(4000),
    }),
  )
  .min(1)
  .max(30)
  .refine((turns) => turns.at(-1)?.role === 'user', {
    message: 'The last message must come from the user.',
  });

/**
 * Sends the conversation so far to Gemini and returns the full reply.
 * Non-streaming: the client waits until the whole answer is ready.
 */
export async function getAnswer(turns: ChatTurn[]): Promise<AnswerResult> {
  const parsed = turnsSchema.safeParse(turns);
  if (!parsed.success) {
    return { ok: false, error: 'Invalid message. Please try again.' };
  }

  try {
    const { text } = await generateText({
      model: MODEL,
      instructions: INSTRUCTIONS,
      messages: parsed.data.map(({ role, text }) => ({ role, content: text })),
    });
    return { ok: true, text };
  } catch (error) {
    // Full provider error (for example "API key not valid") stays in the server log.
    console.error('getAnswer failed:', error);
    return {
      ok: false,
      error: 'The model request failed. Check your API key and the server logs.',
    };
  }
}
