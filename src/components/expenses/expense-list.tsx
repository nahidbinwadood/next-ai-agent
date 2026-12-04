import type { Expense } from '@/lib/expenses';

/**
 * Renders the in-memory expense rows for the voice demo.
 * Empty state explains that Confirm is required before anything appears.
 */
export function ExpenseList({ expenses }: { expenses: Expense[] }) {
  if (expenses.length === 0) {
    return (
      <p className="rounded-xl border border-dashed px-4 py-8 text-center text-sm text-muted-foreground">
        No expenses yet. Speak a command, then Confirm the proposal.
      </p>
    );
  }

  return (
    <ul className="divide-y rounded-xl border">
      {expenses.map((expense) => (
        <li
          key={expense.id}
          className="flex items-start justify-between gap-3 px-4 py-3 text-sm"
        >
          <div className="min-w-0">
            <p className="font-medium">{expense.category}</p>
            {expense.note ? (
              <p className="text-muted-foreground">{expense.note}</p>
            ) : null}
            <p className="mt-0.5 text-xs text-muted-foreground">{expense.date}</p>
          </div>
          <p className="shrink-0 font-mono tabular-nums">
            {expense.amount.toLocaleString()} {expense.currency}
          </p>
        </li>
      ))}
    </ul>
  );
}
