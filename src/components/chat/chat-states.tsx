import { RotateCcw, Sparkles, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Suggestion } from "@/lib/mock-chat";

export function EmptyState({ suggestions }: { suggestions: Suggestion[] }) {
  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center gap-6 px-4 py-12 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
        <Sparkles className="size-6" aria-hidden />
      </span>
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          What do you want to explore?
        </h1>
        <p className="text-sm text-muted-foreground">
          Ask a question or try one of these to see the AI SDK in action.
        </p>
      </div>
      <ul className="grid w-full gap-2 sm:grid-cols-2">
        {suggestions.map(({ text, icon: Icon }) => (
          <li key={text}>
            <button
              type="button"
              className="flex h-full w-full items-start gap-3 rounded-xl border bg-card px-4 py-3 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
              {text}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm"
    >
      <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="font-medium text-destructive">Something went wrong</p>
        <p className="text-muted-foreground">{message}</p>
      </div>
      <Button variant="outline" size="sm">
        <RotateCcw data-icon="inline-start" />
        Retry
      </Button>
    </div>
  );
}
