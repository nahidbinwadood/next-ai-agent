import type { Metadata } from 'next';

import { ExpensesPage } from '@/components/expenses/expenses-page';

export const metadata: Metadata = {
  title: 'Voice expenses',
  description:
    'Speak an expense command, review the proposal, and confirm before it is added.',
};

// Transcription + propose can take longer than a normal page render.
export const maxDuration = 60;

export default function Page() {
  return <ExpensesPage />;
}
