'use client';

import { Check, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import type { AddExpenseProposal } from '@/lib/expenses';

type ProposalCardProps = {
  value: AddExpenseProposal;
  onChange: (next: AddExpenseProposal) => void;
  onConfirm: () => void;
  onCancel: () => void;
};

/** Editable permission gate: user can fix fields before Confirm applies them. */
export function ProposalCard({
  value,
  onChange,
  onConfirm,
  onCancel,
}: ProposalCardProps) {
  function update<K extends keyof AddExpenseProposal>(
    key: K,
    next: AddExpenseProposal[K],
  ) {
    onChange({ ...value, [key]: next });
  }

  return (
    <Card size="sm" className="border-primary/30">
      <CardHeader>
        <CardTitle>Confirm expense</CardTitle>
        <CardDescription>
          Review or edit the details, then Confirm to add it. Nothing is saved
          until you approve.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-xs font-medium">
          Amount
          <Input
            type="number"
            min={0}
            step="any"
            value={Number.isFinite(value.amount) ? value.amount : ''}
            onChange={(event) =>
              update('amount', Number(event.target.value) || 0)
            }
          />
        </label>
        <label className="grid gap-1 text-xs font-medium">
          Currency
          <Input
            value={value.currency}
            onChange={(event) => update('currency', event.target.value)}
          />
        </label>
        <label className="grid gap-1 text-xs font-medium sm:col-span-2">
          Category
          <Input
            value={value.category}
            onChange={(event) => update('category', event.target.value)}
          />
        </label>
        <label className="grid gap-1 text-xs font-medium sm:col-span-2">
          Note
          <Input
            value={value.note}
            onChange={(event) => update('note', event.target.value)}
          />
        </label>
        <label className="grid gap-1 text-xs font-medium sm:col-span-2">
          Date
          <Input
            type="date"
            value={value.date}
            onChange={(event) => update('date', event.target.value)}
          />
        </label>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X data-icon="inline-start" />
          Cancel
        </Button>
        <Button type="button" onClick={onConfirm}>
          <Check data-icon="inline-start" />
          Confirm
        </Button>
      </CardFooter>
    </Card>
  );
}
