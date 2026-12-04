'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Wallet } from 'lucide-react';

import { ExpenseList } from '@/components/expenses/expense-list';
import {
  VoiceCommander,
  proposalToExpense,
} from '@/components/expenses/voice-commander';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { buttonVariants } from '@/components/ui/button';
import type { AddExpenseProposal, Expense } from '@/lib/expenses';
import { cn } from '@/lib/utils';

/**
 * Expense tracker demo shell: voice commander + confirmed list.
 * List state lives here so Confirm is the only write path.
 */
export function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  function handleConfirm(proposal: AddExpenseProposal) {
    setExpenses((prev) => [proposalToExpense(proposal), ...prev]);
  }

  return (
    <div className="flex h-dvh flex-col bg-background">
      <header className="flex h-14 shrink-0 items-center justify-between border-b px-4">
        <div className="flex min-w-0 items-center gap-2">
          <Link
            href="/"
            aria-label="Back to chat"
            className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }))}
          >
            <ArrowLeft />
          </Link>
          <p className="truncate text-sm font-medium">Voice expenses</p>
        </div>
        <ThemeToggle />
      </header>

      <main className="mx-auto flex w-full max-w-2xl min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-4 py-6">
        <section className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Wallet className="size-4" aria-hidden />
            </span>
            <h1 className="text-xl font-semibold tracking-tight">
              Add by voice
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Speak an expense. Review the proposal. Confirm only if it looks
            right.
          </p>
        </section>

        <section aria-label="Voice command">
          <VoiceCommander onConfirmExpense={handleConfirm} />
        </section>

        <section className="space-y-3" aria-label="Expenses">
          <h2 className="text-sm font-medium">Your expenses</h2>
          <ExpenseList expenses={expenses} />
        </section>
      </main>
    </div>
  );
}
