'use server';

import { google } from '@ai-sdk/google';
import { generateText, tool } from 'ai';
import { z } from 'zod';

import {
  toExpenseProposal,
  voiceExpenseToolSchema,
  type VoiceCommandResult,
} from '@/lib/expenses';

// Flash (not lite): needs solid audio understanding in one multimodal hop.
const VOICE_MODEL = google('gemini-3.5-flash');

// Cap upload size so a bad client cannot burn the model quota.
const MAX_AUDIO_BYTES = 4 * 1024 * 1024;

const audioMetaSchema = z.object({
  mediaType: z
    .string()
    .trim()
    .min(3)
    .max(100)
    .refine((value) => value.startsWith('audio/'), {
      message: 'Expected an audio MIME type.',
    }),
});

/**
 * One Gemini round-trip: audio in → transcript + optional expense proposal.
 * Faster than separate transcribe + generateText calls.
 * The tool has no `execute`, so nothing is saved until the UI Confirm step.
 */
export async function processVoiceCommand(
  formData: FormData,
): Promise<VoiceCommandResult> {
  const file = formData.get('audio');
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, error: 'No audio recorded. Try again.' };
  }
  if (file.size > MAX_AUDIO_BYTES) {
    return {
      ok: false,
      error: 'Recording is too long. Keep it under a few seconds.',
    };
  }

  const mediaType = file.type || 'audio/webm';
  const meta = audioMetaSchema.safeParse({ mediaType });
  if (!meta.success) {
    return { ok: false, error: 'Unsupported audio format.' };
  }

  try {
    const audio = new Uint8Array(await file.arrayBuffer());
    const today = new Intl.DateTimeFormat('en-CA').format(new Date());

    const result = await generateText({
      model: VOICE_MODEL,
      instructions: [
        'You handle spoken expense commands for a personal tracker.',
        'Listen to the audio. If the user wants to add a spending transaction, call addExpense.',
        'Always put their exact spoken words in transcript.',
        'If the audio is silent, empty, or not about adding an expense, do not call tools;',
        'reply in one short sentence.',
        `Default currency is BDT. Default date is today (${today}) unless they said another day.`,
        'Amounts are numbers only (no currency symbols in amount).',
      ].join(' '),
      tools: {
        // No execute: the client must Confirm before anything is applied.
        addExpense: tool({
          description:
            'Propose adding one expense the user explicitly asked to record.',
          inputSchema: voiceExpenseToolSchema,
        }),
      },
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Process this voice command.',
            },
            {
              type: 'file',
              data: audio,
              mediaType,
            },
          ],
        },
      ],
    });

    const call = result.toolCalls.find(
      (toolCall) => toolCall.toolName === 'addExpense',
    );

    if (call && 'input' in call) {
      const parsed = voiceExpenseToolSchema.safeParse(call.input);
      if (parsed.success) {
        return {
          ok: true,
          transcript: parsed.data.transcript,
          proposal: toExpenseProposal(parsed.data),
          message: null,
        };
      }
      console.error('addExpense tool input failed validation:', parsed.error);
    }

    const reply = result.text.trim();
    if (!reply) {
      return {
        ok: true,
        transcript: '',
        proposal: null,
        message: 'I could not hear anything. Please try again.',
      };
    }

    return {
      ok: true,
      transcript: reply,
      proposal: null,
      message:
        'I heard you, but that did not look like an add-expense command.',
    };
  } catch (error) {
    console.error('processVoiceCommand failed:', error);
    return {
      ok: false,
      error:
        'Voice processing failed. Check your Gemini API key and the server logs.',
    };
  }
}
