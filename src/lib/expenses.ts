import { z } from 'zod';

/** One saved expense row in the demo list (client-side only). */
export type Expense = {
  id: string;
  amount: number;
  currency: string;
  category: string;
  note: string;
  date: string;
};

/** Fields the model may propose before the user confirms. */
export const addExpenseProposalSchema = z.object({
  amount: z.number().positive().max(1_000_000_000),
  currency: z.string().trim().min(1).max(8).default('BDT'),
  category: z.string().trim().min(1).max(80),
  note: z.string().trim().max(200).default(''),
  // Use z.iso.date() — Zod .regex(/\d/) gets over-escaped in AI SDK tool schemas.
  date: z.iso.date().describe('ISO date YYYY-MM-DD'),
});

export type AddExpenseProposal = z.infer<typeof addExpenseProposalSchema>;

/**
 * Single multimodal tool payload: what was heard + the expense fields.
 * Keeps voice→proposal as one Gemini call instead of transcribe + parse.
 */
export const voiceExpenseToolSchema = addExpenseProposalSchema.extend({
  transcript: z
    .string()
    .trim()
    .min(1)
    .max(500)
    .describe('Exact words the user spoke'),
});

export type VoiceExpenseToolInput = z.infer<typeof voiceExpenseToolSchema>;

export function toExpenseProposal(
  input: VoiceExpenseToolInput,
): AddExpenseProposal {
  const { transcript: _transcript, ...proposal } = input;
  return proposal;
}

export type VoiceCommandResult =
  | {
      ok: true;
      transcript: string;
      proposal: AddExpenseProposal | null;
      message: string | null;
    }
  | { ok: false; error: string };
